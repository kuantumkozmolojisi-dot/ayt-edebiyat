"use server";

import { createHash, randomBytes } from "node:crypto";
import { ID, Operator, Permission, Query, Role, TablesDB } from "node-appwrite";
import { getCurrentUser } from "@/lib/auth";
import { createAppwriteAdminClient, APPWRITE_DATABASE_ID } from "@/lib/appwrite/server";

type Subject = "ayt_edebiyat" | "tyt_biyoloji";
type Mode = "all" | "period" | "topic";
type Difficulty = "all" | "easy" | "medium" | "hard";
type CreateInput = {
  subject: Subject;
  mode: Mode;
  periodId: string | null;
  topicId: string | null;
  difficulty: Difficulty;
  questionCount: 5 | 10 | 15;
  timeLimitSeconds: 15 | 20 | 30;
  /** 0 = no configured player cap. */
  maxPlayers: number;
};

type Row = Record<string, any> & { $id: string; $permissions?: string[] };
const ROOMS = "duel_rooms";
const PLAYERS = "duel_players";
const QUESTIONS = "duel_questions";
const ANSWERS = "duel_answers";
const ADVANCES = "duel_advances";

function tables(): any {
  return new TablesDB(createAppwriteAdminClient());
}

function stableId(...parts: Array<string | number>) {
  return createHash("sha256").update(parts.join(":")).digest("hex").slice(0, 32);
}

function errorMessage(error: unknown, fallback: string) {
  const value = error as { message?: string; code?: number };
  if (value?.code === 409) return "Bu işlem eş zamanlı olarak tamamlandı. Odayı yenileyip tekrar dene.";
  return typeof value?.message === "string" && value.message.length < 240 ? value.message : fallback;
}

function isConflict(error: unknown) {
  const value = error as { code?: number; message?: string };
  return value?.code === 409 || /already exists|duplicate|unique constraint/i.test(value?.message ?? "");
}

async function currentIdentity() {
  const current = await getCurrentUser();
  if (!current?.user?.id) throw new Error("Düello için giriş yapmalısın.");
  return {
    id: String(current.user.id),
    displayName: String(current.profile?.display_name || current.user.name || "Oyuncu").trim().slice(0, 40) || "Oyuncu",
  };
}

async function listAllRows<T extends Row = Row>(
  db: TablesDB,
  tableId: string,
  extraQueries: string[] = [],
): Promise<T[]> {
  const output: T[] = [];
  let cursor: string | null = null;
  while (true) {
    const queries = [...extraQueries, Query.limit(100), ...(cursor ? [Query.cursorAfter(cursor)] : [])];
    const response = await db.listRows({ databaseId: APPWRITE_DATABASE_ID, tableId, queries });
    const batch = response.rows as unknown as T[];
    output.push(...batch);
    if (batch.length < 100) break;
    const nextCursor = batch[batch.length - 1]?.$id;
    if (!nextCursor || nextCursor === cursor) break;
    cursor = nextCursor;
  }
  return output;
}

async function roomByCode(db: TablesDB, code: string): Promise<Row | null> {
  const response = await db.listRows({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: ROOMS,
    queries: [Query.equal("code", code.toUpperCase()), Query.limit(1)],
  });
  return (response.rows[0] as Row | undefined) ?? null;
}

async function roomPlayers(db: TablesDB, roomId: string): Promise<Row[]> {
  return listAllRows(db, PLAYERS, [Query.equal("room_id", roomId)]);
}

async function roomAnswers(db: TablesDB, roomId: string): Promise<Row[]> {
  return listAllRows(db, ANSWERS, [Query.equal("room_id", roomId)]);
}

async function myPlayer(db: TablesDB, roomId: string, userId: string): Promise<Row | null> {
  const response = await db.listRows({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: PLAYERS,
    queries: [Query.equal("room_id", roomId), Query.equal("user_id", userId), Query.limit(1)],
  });
  return (response.rows[0] as Row | undefined) ?? null;
}

async function createAnswer(
  db: TablesDB,
  room: Row,
  player: Row,
  position: number,
  selectedOption: string | null,
  correctOption: string,
  startedAt: string,
  forcedBlank = false,
) {
  const id = stableId("answer", room.$id, player.user_id, position);
  const now = new Date();
  const limitMs = Number(room.time_limit_seconds) * 1000;
  const elapsed = forcedBlank
    ? limitMs
    : Math.max(0, Math.min(limitMs, now.getTime() - new Date(startedAt).getTime()));
  const acceptedOption = forcedBlank ? null : selectedOption;
  const isCorrect = Boolean(acceptedOption && acceptedOption === correctOption);
  const data = {
    room_id: room.$id,
    user_id: player.user_id,
    position,
    selected_option: acceptedOption,
    is_correct: isCorrect,
    points_awarded: isCorrect ? 100 + Math.max(0, Math.floor((limitMs - elapsed) / 1000)) : 0,
    time_taken_ms: elapsed,
    answered_at: now.toISOString(),
  };
  try {
    return await db.createRow({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: ANSWERS,
      rowId: id,
      data,
      permissions: [],
    });
  } catch (error) {
    if (!isConflict(error)) throw error;
    return null;
  }
}

async function ensureQuestionResolved(db: TablesDB, room: Row, players?: Row[]) {
  if (room.status !== "active" || !room.current_question_started_at) return;
  const position = Number(room.current_position);
  const roundResponse = await db.listRows({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: QUESTIONS,
    queries: [Query.equal("room_id", room.$id), Query.equal("position", position), Query.limit(1)],
  });
  const round = roundResponse.rows[0] as Row | undefined;
  if (!round || round.resolved_at) return;

  const activePlayers = (players ?? await roomPlayers(db, room.$id)).filter((player) => !player.has_left);
  const answers = await listAllRows(db, ANSWERS, [
    Query.equal("room_id", room.$id),
    Query.equal("position", position),
  ]);
  const answeredUsers = new Set(answers.map((answer) => String(answer.user_id)));
  const startedAt = new Date(room.current_question_started_at).getTime();
  const deadline = startedAt + Number(room.time_limit_seconds) * 1000;
  const timedOut = Date.now() >= deadline;

  if (timedOut) {
    for (const player of activePlayers) {
      if (!answeredUsers.has(String(player.user_id))) {
        await createAnswer(db, room, player, position, null, String(round.correct_option), String(room.current_question_started_at), true);
      }
    }
  }

  const currentAnswers = timedOut
    ? await listAllRows(db, ANSWERS, [Query.equal("room_id", room.$id), Query.equal("position", position)])
    : answers;
  const currentAnsweredUsers = new Set(currentAnswers.map((answer) => String(answer.user_id)));
  if (activePlayers.length === 0 || activePlayers.some((player) => !currentAnsweredUsers.has(String(player.user_id)))) {
    return;
  }

  await db.updateRow({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: QUESTIONS,
    rowId: round.$id,
    data: { resolved_at: new Date().toISOString() },
  });
}

function rankPlayers(players: Row[], answers: Row[]): Array<Row & { score: number; correct_count: number; total_time_ms: number }> {
  const answersByUser = new Map<string, Row[]>();
  for (const answer of answers) {
    const userId = String(answer.user_id);
    const own = answersByUser.get(userId) ?? [];
    own.push(answer);
    answersByUser.set(userId, own);
  }
  const ranked: Array<Row & { score: number; correct_count: number; total_time_ms: number }> = players.map((player) => {
    const own = answersByUser.get(String(player.user_id)) ?? [];
    return {
      ...player,
      score: own.reduce((sum, answer) => sum + Number(answer.points_awarded || 0), 0),
      correct_count: own.reduce((count, answer) => count + (answer.is_correct ? 1 : 0), 0),
      total_time_ms: own.reduce((sum, answer) => sum + Number(answer.time_taken_ms || 0), 0),
    };
  });
  return ranked.sort((a, b) =>
    Number(Boolean(a.has_left)) - Number(Boolean(b.has_left)) ||
    b.score - a.score ||
    a.total_time_ms - b.total_time_ms ||
    Number(a.slot) - Number(b.slot)
  );
}

async function finishRoom(db: TablesDB, room: Row, players: Row[], answers: Row[], reason: "normal" | "forfeit") {
  const ranked = rankPlayers(players.filter((player) => !player.has_left), answers);
  const top = ranked[0];
  const tied = ranked.length > 1 && ranked[1].score === top?.score && ranked[1].total_time_ms === top?.total_time_ms;
  const winner = top && !tied ? String(top.user_id) : null;
  await db.updateRow({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: ROOMS,
    rowId: room.$id,
    data: {
      status: ranked.length === 0 ? "cancelled" : "completed",
      completed_at: new Date().toISOString(),
      winner_user_id: winner,
      completion_reason: reason,
    },
  });
  const now = new Date().toISOString();
  await Promise.all(players.map((player) => db.updateRow({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: PLAYERS,
    rowId: player.$id,
    data: { completed_at: now },
  }).catch(() => null)));
}

export async function createDuelAction(input: CreateInput) {
  try {
    const identity = await currentIdentity();
    const db = tables();
    if (!input || !["ayt_edebiyat", "tyt_biyoloji"].includes(input.subject)) {
      throw new Error("Ders seçimi geçersiz.");
    }
    if (!["all", "period", "topic"].includes(input.mode)) throw new Error("Düello kapsamı geçersiz.");
    if (!["all", "easy", "medium", "hard"].includes(input.difficulty)) throw new Error("Zorluk seçimi geçersiz.");
    if (![5, 10, 15].includes(input.questionCount)) throw new Error("Soru sayısı 5, 10 veya 15 olmalıdır.");
    if (![15, 20, 30].includes(input.timeLimitSeconds)) throw new Error("Soru süresi geçersiz.");
    if (!(input.maxPlayers === 0 || (Number.isSafeInteger(input.maxPlayers) && input.maxPlayers >= 1))) {
      throw new Error("Oyuncu sayısı pozitif ve güvenli bir tam sayı olmalı ya da sınırsız seçilmelidir.");
    }
    if (input.subject !== "ayt_edebiyat") throw new Error("Bu dersin soru havuzu henüz düelloya açılmadı.");

    let topicIds: string[] | null = null;
    if (input.mode === "topic") {
      if (!input.topicId) throw new Error("Konu seçmelisin.");
      topicIds = [input.topicId];
    } else if (input.mode === "period") {
      if (!input.periodId) throw new Error("Dönem seçmelisin.");
      const topicRows = await listAllRows(db, "topics", [
        Query.equal("parent_id", input.periodId),
        Query.equal("published", true),
      ]);
      topicIds = topicRows.map((topic) => String(topic.$id));
      if (topicIds.length === 0) throw new Error("Bu dönemde yayımlanmış konu bulunamadı.");
    }

    const queries = [
      Query.equal("subject_id", "ayt-edebiyat"),
      Query.equal("published", true),
      Query.equal("needs_review", false),
      Query.equal("source_verified", true),
      ...(input.difficulty === "all" ? [] : [Query.equal("difficulty", input.difficulty)]),
      ...(topicIds ? [Query.equal("topic_id", topicIds)] : []),
    ];
    const candidates = await listAllRows(db, "questions", queries);
    const shuffled = candidates.sort(() => Math.random() - 0.5);
    if (shuffled.length < input.questionCount) {
      throw new Error("Bu filtrede yalnızca " + shuffled.length + " doğrulanmış soru var. Farklı bir filtre seç.");
    }
    const selected = shuffled.slice(0, input.questionCount);
    const roomId = ID.unique();
    const code = randomBytes(4).toString("hex").toUpperCase();
    const now = new Date();
    const room = await db.createRow({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: ROOMS,
      rowId: roomId,
      permissions: [Permission.read(Role.user(identity.id))],
      data: {
        host_id: identity.id,
        code,
        status: "waiting",
        subject: input.subject,
        max_players: input.maxPlayers,
        mode: input.mode,
        period_id: input.periodId,
        topic_id: input.topicId,
        difficulty: input.difficulty,
        question_count: input.questionCount,
        time_limit_seconds: input.timeLimitSeconds,
        current_position: 1,
        current_question_started_at: null,
        started_at: null,
        completed_at: null,
        completion_reason: null,
        winner_user_id: null,
        share_enabled: false,
        share_token: null,
        participant_count: 1,
        next_slot: 1,
        expires_at: new Date(now.getTime() + 30 * 60 * 1000).toISOString(),
      },
    });
    await db.createRow({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: PLAYERS,
      rowId: stableId("player", roomId, 1),
      permissions: [],
      data: {
        room_id: roomId,
        user_id: identity.id,
        slot: 1,
        display_name: identity.displayName,
        score: 0,
        correct_count: 0,
        total_time_ms: 0,
        is_ready: false,
        ready_next: false,
        last_seen_at: now.toISOString(),
        has_left: false,
        left_at: null,
        completed_at: null,
      },
    });
    await Promise.all(selected.map((question, index) => db.createRow({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: QUESTIONS,
      rowId: stableId("question", roomId, index + 1),
      permissions: [],
      data: {
        room_id: roomId,
        position: index + 1,
        question_id: question.$id,
        correct_option: String(question.correct_option).toUpperCase(),
      },
    })));
    return { ok: true as const, data: { roomId: room.$id, code, status: "waiting", maxPlayers: input.maxPlayers } };
  } catch (error) {
    return { ok: false as const, error: errorMessage(error, "Düello odası oluşturulamadı.") };
  }
}

export async function joinDuelAction(code: string) {
  try {
    const identity = await currentIdentity();
    const db = tables();
    const normalized = String(code ?? "").toUpperCase().replace(/[^A-F0-9]/g, "").slice(0, 8);
    if (normalized.length !== 8) throw new Error("Davet kodu 8 karakter olmalı.");
    const room = await roomByCode(db, normalized);
    if (!room) throw new Error("Bu davet koduyla eşleşen bir düello bulunamadı.");
    const existing = await myPlayer(db, room.$id, identity.id);
    if (existing) return { ok: true as const, data: { roomId: room.$id, code: normalized, status: room.status } };
    if (room.status !== "waiting") throw new Error("Bu düello artık katılıma açık değil.");
    if (new Date(room.expires_at).getTime() <= Date.now()) throw new Error("Düello davetinin süresi dolmuş.");

    const cap = Number(room.max_players);
    let slot = 0;
    let joined: Row | null = null;

    if (cap === 0) {
      // Atomic counter allocation: unlimited rooms do not scan/reuse slots and
      // simultaneous joiners cannot collide on the same next slot.
      for (let attempt = 0; attempt < 5 && !joined; attempt += 1) {
        const allocated = await db.updateRow({
          databaseId: APPWRITE_DATABASE_ID,
          tableId: ROOMS,
          rowId: room.$id,
          data: {
            next_slot: Operator.increment(1),
            participant_count: Operator.increment(1),
          } as any,
        }) as Row;
        slot = Number(allocated.next_slot);
        try {
          joined = await db.createRow({
            databaseId: APPWRITE_DATABASE_ID,
            tableId: PLAYERS,
            rowId: stableId("player", room.$id, slot),
            permissions: [],
            data: {
              room_id: room.$id,
              user_id: identity.id,
              slot,
              display_name: identity.displayName,
              score: 0,
              correct_count: 0,
              total_time_ms: 0,
              is_ready: false,
              ready_next: false,
              last_seen_at: new Date().toISOString(),
              has_left: false,
            },
          }) as Row;
        } catch (error) {
          await db.updateRow({
            databaseId: APPWRITE_DATABASE_ID,
            tableId: ROOMS,
            rowId: room.$id,
            data: { participant_count: Operator.decrement(1) } as any,
          }).catch(() => null);
          if (!isConflict(error)) throw error;
          const duplicateUser = await myPlayer(db, room.$id, identity.id);
          if (duplicateUser) {
            return { ok: true as const, data: { roomId: room.$id, code: normalized, status: room.status } };
          }
          continue;
        }
      }
      if (!joined) throw new Error("Odaya katılım kaydedilemedi. Lütfen tekrar dene.");
    } else {
      for (let attempt = 0; attempt <= cap && !joined; attempt += 1) {
        const players = await roomPlayers(db, room.$id);
        const occupied = new Set(players.map((player) => Number(player.slot)));
        slot = 0;
        for (let candidate = 1; candidate <= cap; candidate += 1) {
          if (!occupied.has(candidate)) {
            slot = candidate;
            break;
          }
        }
        if (slot === 0) throw new Error("Bu düello odası dolu.");

        try {
          joined = await db.createRow({
            databaseId: APPWRITE_DATABASE_ID,
            tableId: PLAYERS,
            rowId: stableId("player", room.$id, slot),
            permissions: [],
            data: {
              room_id: room.$id,
              user_id: identity.id,
              slot,
              display_name: identity.displayName,
              score: 0,
              correct_count: 0,
              total_time_ms: 0,
              is_ready: false,
              ready_next: false,
              last_seen_at: new Date().toISOString(),
              has_left: false,
            },
          }) as Row;
        } catch (error) {
          if (!isConflict(error)) throw error;
          const duplicateUser = await myPlayer(db, room.$id, identity.id);
          if (duplicateUser) {
            return { ok: true as const, data: { roomId: room.$id, code: normalized, status: room.status } };
          }
          continue;
        }
      }
      if (!joined) throw new Error("Odaya katılım aynı anda yoğunlaştı. Tekrar dene.");

      await db.updateRow({
        databaseId: APPWRITE_DATABASE_ID,
        tableId: ROOMS,
        rowId: room.$id,
        data: { participant_count: Operator.increment(1) } as any,
      });
    }

    const permissions = Array.from(new Set([
      ...(room.$permissions ?? []),
      Permission.read(Role.user(identity.id)),
    ]));
    await db.updateRow({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: ROOMS,
      rowId: room.$id,
      permissions,
    });
    const latestPlayers = await roomPlayers(db, room.$id);
    return { ok: true as const, data: { roomId: room.$id, code: normalized, status: room.status, playerCount: latestPlayers.length, maxPlayers: cap } };
  } catch (error) {
    return { ok: false as const, error: errorMessage(error, "Düelloya katılınamadı.") };
  }
}

export async function setDuelReadyAction(code: string) {
  try {
    const identity = await currentIdentity();
    const db = tables();
    const room = await roomByCode(db, code);
    if (!room || room.status !== "waiting") throw new Error("Bu düello artık hazır durumu almıyor.");
    const player = await myPlayer(db, room.$id, identity.id);
    if (!player || player.has_left) throw new Error("Bu düellonun oyuncusu değilsin.");
    await db.updateRow({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: PLAYERS,
      rowId: player.$id,
      data: { is_ready: true, last_seen_at: new Date().toISOString() },
    });
    const players = await roomPlayers(db, room.$id);
    if (Number(room.max_players) > 0 && players.length >= Number(room.max_players) && players.every((item) => item.is_ready)) {
      await db.updateRow({
        databaseId: APPWRITE_DATABASE_ID,
        tableId: ROOMS,
        rowId: room.$id,
        data: { status: "active", started_at: new Date().toISOString(), current_question_started_at: new Date().toISOString(), current_position: 1 },
      });
      return { ok: true as const, data: { started: true } };
    }
    return { ok: true as const, data: { started: false } };
  } catch (error) {
    return { ok: false as const, error: errorMessage(error, "Hazır durumu kaydedilemedi.") };
  }
}

export async function startDuelAction(code: string) {
  try {
    const identity = await currentIdentity();
    const db = tables();
    const room = await roomByCode(db, code);
    if (!room) throw new Error("Düello bulunamadı.");
    if (room.host_id !== identity.id) throw new Error("Düelloyu yalnızca oda sahibi başlatabilir.");
    if (room.status === "active") return { ok: true as const, data: { started: true } };
    if (room.status !== "waiting") throw new Error("Bu düello başlatılamıyor.");
    const players = await roomPlayers(db, room.$id);
    const active = players.filter((player) => !player.has_left);
    if (active.length < 1) throw new Error("Başlatmak için en az 1 oyuncu gerekli.");
    const now = new Date().toISOString();
    await db.updateRow({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: ROOMS,
      rowId: room.$id,
      data: { status: "active", started_at: now, current_question_started_at: now, current_position: 1 },
    });
    await Promise.all(active.map((player) => db.updateRow({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: PLAYERS,
      rowId: player.$id,
      data: { is_ready: true, ready_next: false },
    }).catch(() => null)));
    return { ok: true as const, data: { started: true, playerCount: active.length } };
  } catch (error) {
    return { ok: false as const, error: errorMessage(error, "Düello başlatılamadı.") };
  }
}

export async function submitDuelAnswerAction(code: string, position: number, selectedOption: string | null) {
  try {
    const identity = await currentIdentity();
    const db = tables();
    const room = await roomByCode(db, code);
    if (!room || room.status !== "active") throw new Error("Bu düello şu anda cevap almıyor.");
    if (Number(room.current_position) !== Number(position)) throw new Error("Bu soru artık aktif değil. Güncel soru yükleniyor.");
    const player = await myPlayer(db, room.$id, identity.id);
    if (!player || player.has_left) throw new Error("Bu düellonun aktif oyuncusu değilsin.");
    const roundResponse = await db.listRows({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: QUESTIONS,
      queries: [Query.equal("room_id", room.$id), Query.equal("position", Number(position)), Query.limit(1)],
    });
    const round = roundResponse.rows[0] as Row | undefined;
    if (!round) throw new Error("Soru kaydı bulunamadı.");
    if (round.resolved_at) throw new Error("Bu sorunun cevap süresi kapandı.");
    const startedAt = String(room.current_question_started_at ?? "");
    const expired = Date.now() >= new Date(startedAt).getTime() + Number(room.time_limit_seconds) * 1000;
    if (!expired && !selectedOption) throw new Error("Süre dolmadan boş cevap gönderilemez.");
    if (selectedOption && !["A", "B", "C", "D", "E"].includes(selectedOption)) throw new Error("Cevap seçeneği geçersiz.");
    const existing = await db.listRows({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: ANSWERS,
      queries: [Query.equal("room_id", room.$id), Query.equal("user_id", identity.id), Query.equal("position", Number(position)), Query.limit(1)],
    });
    if (existing.rows.length) return { ok: true as const, data: { accepted: true, duplicate: true } };
    await createAnswer(db, room, player, Number(position), expired ? null : selectedOption, String(round.correct_option), startedAt, expired);
    const players = await roomPlayers(db, room.$id);
    await ensureQuestionResolved(db, room, players);
    return { ok: true as const, data: { accepted: true } };
  } catch (error) {
    return { ok: false as const, error: errorMessage(error, "Cevap gönderilemedi.") };
  }
}

export async function getDuelStateAction(code: string) {
  try {
    const identity = await currentIdentity();
    const db = tables();
    const room = await roomByCode(db, code);
    if (!room) throw new Error("Bu davet koduyla eşleşen bir düello bulunamadı.");
    const players = await roomPlayers(db, room.$id);
    const mine = players.find((player) => player.user_id === identity.id);
    if (!mine) throw new Error("Bu düelloya katılmadan oda bilgilerini görüntüleyemezsin.");
    await ensureQuestionResolved(db, room, players);
    const answers = await roomAnswers(db, room.$id);
    const ranked = rankPlayers(players, answers);
    const me = ranked.find((player) => player.user_id === identity.id);
    const roomNow = await db.getRow({ databaseId: APPWRITE_DATABASE_ID, tableId: ROOMS, rowId: room.$id }) as Row;
    let question: any = null;

    if (roomNow.status === "active") {
      const roundResponse = await db.listRows({
        databaseId: APPWRITE_DATABASE_ID,
        tableId: QUESTIONS,
        queries: [Query.equal("room_id", room.$id), Query.equal("position", Number(roomNow.current_position)), Query.limit(1)],
      });
      const round = roundResponse.rows[0] as Row | undefined;
      if (!round) throw new Error("Düello sorusu bulunamadı.");
      const questionRow = await db.getRow({ databaseId: APPWRITE_DATABASE_ID, tableId: "questions", rowId: String(round.question_id) }) as Row;
      const topics = questionRow.topic_id ? await db.getRow({ databaseId: APPWRITE_DATABASE_ID, tableId: "topics", rowId: String(questionRow.topic_id) }).catch(() => null) as Row | null : null;
      const period = topics?.parent_id ? await db.getRow({ databaseId: APPWRITE_DATABASE_ID, tableId: "literary_periods", rowId: String(topics.parent_id) }).catch(() => null) as Row | null : null;
      const currentAnswers = answers.filter((answer) => Number(answer.position) === Number(roomNow.current_position));
      const activePlayers = ranked.filter((player) => !player.has_left);
      const myAnswer = currentAnswers.find((answer) => answer.user_id === identity.id);
      const isResolved = Boolean(round.resolved_at);
      question = {
        position: Number(roomNow.current_position),
        body: questionRow.body,
        optionA: questionRow.option_a,
        optionB: questionRow.option_b,
        optionC: questionRow.option_c,
        optionD: questionRow.option_d,
        optionE: questionRow.option_e,
        topic: topics?.title ?? null,
        period: period?.name ?? null,
        deadlineAt: new Date(new Date(String(roomNow.current_question_started_at)).getTime() + Number(roomNow.time_limit_seconds) * 1000).toISOString(),
        hasAnswered: Boolean(myAnswer),
        yourAnswer: myAnswer?.selected_option ?? null,
        answeredCount: currentAnswers.length,
        opponentAnsweredCount: currentAnswers.filter((answer) => answer.user_id !== identity.id).length,
        opponentsTotal: Math.max(0, activePlayers.length - 1),
        isResolved,
        resolvedAt: round.resolved_at ?? null,
        correctOption: isResolved ? String(round.correct_option) : null,
        explanation: isResolved ? String(questionRow.explanation ?? "") : null,
        answers: isResolved ? currentAnswers.map((answer) => ({
          slot: Number(players.find((player) => player.user_id === answer.user_id)?.slot ?? 0),
          displayName: String(players.find((player) => player.user_id === answer.user_id)?.display_name ?? "Oyuncu"),
          selectedOption: answer.selected_option ?? null,
          isCorrect: Boolean(answer.is_correct),
          points: Number(answer.points_awarded ?? 0),
          timeTakenMs: Number(answer.time_taken_ms ?? 0),
        })) : null,
      };
    }

    const winner = roomNow.winner_user_id ? ranked.find((player) => player.user_id === roomNow.winner_user_id) : null;
    const data = {
      serverNow: new Date().toISOString(),
      room: {
        id: roomNow.$id,
        code: roomNow.code,
        status: roomNow.status,
        subject: roomNow.subject,
        maxPlayers: Number(roomNow.max_players),
        activePlayers: ranked.filter((player) => !player.has_left).length,
        isHost: roomNow.host_id === identity.id,
        mode: roomNow.mode,
        periodId: roomNow.period_id ?? null,
        topicId: roomNow.topic_id ?? null,
        difficulty: roomNow.difficulty,
        questionCount: Number(roomNow.question_count),
        timeLimitSeconds: Number(roomNow.time_limit_seconds),
        currentPosition: Number(roomNow.current_position),
        currentQuestionStartedAt: roomNow.current_question_started_at ?? null,
        startedAt: roomNow.started_at ?? null,
        completedAt: roomNow.completed_at ?? null,
        completionReason: roomNow.completion_reason ?? "normal",
        winnerSlot: winner ? Number(winner.slot) : null,
        shareEnabled: Boolean(roomNow.share_enabled),
      },
      players: ranked.map((player) => ({
        slot: Number(player.slot),
        displayName: String(player.display_name),
        score: Number(player.score),
        correctCount: Number(player.correct_count),
        totalTimeMs: Number(player.total_time_ms),
        isReady: Boolean(player.is_ready),
        readyNext: Boolean(player.ready_next),
        lastSeenAt: String(player.last_seen_at),
        isMe: player.user_id === identity.id,
        isHost: player.user_id === roomNow.host_id,
        hasLeft: Boolean(player.has_left),
      })),
      question,
    };
    return { ok: true as const, data };
  } catch (error) {
    return { ok: false as const, error: errorMessage(error, "Düello bilgileri yüklenemedi.") };
  }
}

export async function advanceDuelAction(code: string, position: number) {
  try {
    const identity = await currentIdentity();
    const db = tables();
    const room = await roomByCode(db, code);
    if (!room || room.status !== "active") return { ok: true as const, data: { advanced: false, status: room?.status ?? "missing" } };
    if (Number(room.current_position) !== Number(position)) return { ok: true as const, data: { advanced: false, status: "changed" } };
    const player = await myPlayer(db, room.$id, identity.id);
    if (!player || player.has_left) throw new Error("Bu düellonun aktif oyuncusu değilsin.");
    await ensureQuestionResolved(db, room);
    const roundResponse = await db.listRows({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: QUESTIONS,
      queries: [Query.equal("room_id", room.$id), Query.equal("position", Number(position)), Query.limit(1)],
    });
    const round = roundResponse.rows[0] as Row | undefined;
    if (!round?.resolved_at) throw new Error("Soru çözülmeden sonraki tura geçilemez.");
    await db.updateRow({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: PLAYERS,
      rowId: player.$id,
      data: { ready_next: true, last_seen_at: new Date().toISOString() },
    });
    const players = await roomPlayers(db, room.$id);
    const active = players.filter((item) => !item.has_left);
    const readyCount = active.filter((item) => item.ready_next || item.user_id === identity.id).length;
    const elapsed = Date.now() - new Date(String(round.resolved_at)).getTime();
    if (readyCount < active.length && elapsed < 8000) {
      return { ok: true as const, data: { advanced: false, readyCount, activePlayers: active.length } };
    }

    const advanceId = stableId("advance", room.$id, position);
    try {
      await db.createRow({
        databaseId: APPWRITE_DATABASE_ID,
        tableId: ADVANCES,
        rowId: advanceId,
        permissions: [],
        data: { room_id: room.$id, position: Number(position), advanced_at: new Date().toISOString() },
      });
    } catch (error) {
      if (isConflict(error)) return { ok: true as const, data: { advanced: false, status: "changed" } };
      throw error;
    }

    if (Number(position) >= Number(room.question_count)) {
      const answers = await roomAnswers(db, room.$id);
      await finishRoom(db, room, players, answers, "normal");
      return { ok: true as const, data: { advanced: true, finished: true } };
    }
    const now = new Date().toISOString();
    await db.updateRow({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: ROOMS,
      rowId: room.$id,
      data: { current_position: Number(position) + 1, current_question_started_at: now },
    });
    await Promise.all(players.map((item) => db.updateRow({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: PLAYERS,
      rowId: item.$id,
      data: { ready_next: false },
    }).catch(() => null)));
    return { ok: true as const, data: { advanced: true, finished: false } };
  } catch (error) {
    return { ok: false as const, error: errorMessage(error, "Sonraki soruya geçilemedi.") };
  }
}

export async function heartbeatDuelAction(code: string) {
  try {
    const identity = await currentIdentity();
    const db = tables();
    const room = await roomByCode(db, code);
    if (!room) return { ok: false as const, error: "Düello bulunamadı." };
    const player = await myPlayer(db, room.$id, identity.id);
    if (!player || player.has_left) return { ok: false as const, error: "Bu düellonun oyuncusu değilsin." };
    await db.updateRow({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: PLAYERS,
      rowId: player.$id,
      data: { last_seen_at: new Date().toISOString() },
    });
    return { ok: true as const };
  } catch (error) {
    return { ok: false as const, error: errorMessage(error, "Oyuncu bağlantısı güncellenemedi.") };
  }
}

export async function forfeitDuelAction(code: string) {
  try {
    const identity = await currentIdentity();
    const db = tables();
    const room = await roomByCode(db, code);
    if (!room || !["waiting", "active"].includes(String(room.status))) throw new Error("Bu düello artık bitirilemez.");
    const player = await myPlayer(db, room.$id, identity.id);
    if (!player || player.has_left) throw new Error("Bu düellonun aktif oyuncusu değilsin.");
    if (room.status === "waiting" && room.host_id === identity.id) {
      await db.updateRow({
        databaseId: APPWRITE_DATABASE_ID,
        tableId: ROOMS,
        rowId: room.$id,
        data: { status: "cancelled", completed_at: new Date().toISOString(), completion_reason: "forfeit" },
      });
    } else if (room.status === "waiting") {
      await db.deleteRow({ databaseId: APPWRITE_DATABASE_ID, tableId: PLAYERS, rowId: player.$id });
    } else {
      await db.updateRow({
        databaseId: APPWRITE_DATABASE_ID,
        tableId: PLAYERS,
        rowId: player.$id,
        data: { has_left: true, left_at: new Date().toISOString(), ready_next: false },
      });
      const players = await roomPlayers(db, room.$id);
      const active = players.filter((item) => !item.has_left);
      if (active.length <= 1) {
        const answers = await roomAnswers(db, room.$id);
        await finishRoom(db, room, players, answers, "forfeit");
      } else {
        await ensureQuestionResolved(db, room, players);
      }
    }
    return { ok: true as const };
  } catch (error) {
    return { ok: false as const, error: errorMessage(error, "Düellodan çıkılamadı.") };
  }
}

export async function enableDuelSharingAction(code: string) {
  try {
    const identity = await currentIdentity();
    const db = tables();
    const room = await roomByCode(db, code);
    if (!room || room.status !== "completed") throw new Error("Sonuç kartı yalnızca biten maçlarda oluşturulabilir.");
    const player = await myPlayer(db, room.$id, identity.id);
    if (!player) throw new Error("Bu düellonun oyuncusu değilsin.");
    const token = String(room.share_token || randomBytes(24).toString("hex"));
    await db.updateRow({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: ROOMS,
      rowId: room.$id,
      data: { share_enabled: true, share_token: token },
    });
    return { ok: true as const, data: { shareToken: token } };
  } catch (error) {
    return { ok: false as const, error: errorMessage(error, "Sonuç kartı oluşturulamadı.") };
  }
}
