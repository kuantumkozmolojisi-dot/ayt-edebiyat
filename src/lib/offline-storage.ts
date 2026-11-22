import type { FlashcardPeriod } from "@/components/flash-cards";

export type OfflineNote = {
  id: string;
  title: string;
  body: string;
  updatedAt: string;
};

export type OfflineFlashcardSnapshot = {
  periods: FlashcardPeriod[];
  savedAt: string;
};

type StoredRecord<T> = { key: string; value: T };

const DATABASE_NAME = "ayt-edebiyat-device-data";
const DATABASE_VERSION = 1;
const RECORDS_STORE = "records";
const FLASHCARDS_KEY = "ayt-edebiyat-offline-flashcards-v1";
const NOTES_KEY = "ayt-edebiyat-offline-notes-v1";

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("Bu tarayıcı çevrimdışı depolamayı desteklemiyor."));
      return;
    }

    const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(RECORDS_STORE)) {
        database.createObjectStore(RECORDS_STORE, { keyPath: "key" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("Cihaz depolaması açılamadı."));
    request.onblocked = () => reject(new Error("Cihaz depolaması başka bir sekmede güncelleniyor."));
  });
}

async function readRecord<T>(key: string): Promise<T | null> {
  const database = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(RECORDS_STORE, "readonly");
    const request = transaction.objectStore(RECORDS_STORE).get(key);
    let value: T | null = null;

    request.onsuccess = () => {
      value = (request.result?.value as T | undefined) ?? null;
    };
    request.onerror = () => reject(request.error ?? new Error("Kayıt okunamadı."));
    transaction.oncomplete = () => {
      database.close();
      resolve(value);
    };
    transaction.onerror = () => {
      database.close();
      reject(transaction.error ?? new Error("Kayıt okunamadı."));
    };
    transaction.onabort = () => {
      database.close();
      reject(transaction.error ?? new Error("Kayıt işlemi iptal edildi."));
    };
  });
}

async function writeRecord<T>(key: string, value: T): Promise<void> {
  const database = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(RECORDS_STORE, "readwrite");
    transaction.objectStore(RECORDS_STORE).put({ key, value } satisfies StoredRecord<T>);
    transaction.oncomplete = () => {
      database.close();
      resolve();
    };
    transaction.onerror = () => {
      database.close();
      reject(transaction.error ?? new Error("Kayıt yazılamadı."));
    };
    transaction.onabort = () => {
      database.close();
      reject(transaction.error ?? new Error("Kayıt işlemi iptal edildi."));
    };
  });
}

function readFallback<T>(key: string): T | null {
  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : null;
  } catch {
    return null;
  }
}

function writeFallback<T>(key: string, value: T): void {
  window.localStorage.setItem(key, JSON.stringify(value));
}

export async function saveOfflineFlashcards(periods: FlashcardPeriod[]): Promise<OfflineFlashcardSnapshot> {
  const snapshot = { periods, savedAt: new Date().toISOString() };
  try {
    await writeRecord("flashcards", snapshot);
  } catch {
    writeFallback(FLASHCARDS_KEY, snapshot);
  }
  return snapshot;
}

export async function getOfflineFlashcardSnapshot(): Promise<OfflineFlashcardSnapshot | null> {
  try {
    const saved = await readRecord<OfflineFlashcardSnapshot>("flashcards");
    return saved ?? readFallback<OfflineFlashcardSnapshot>(FLASHCARDS_KEY);
  } catch {
    return readFallback<OfflineFlashcardSnapshot>(FLASHCARDS_KEY);
  }
}

export async function listOfflineNotes(): Promise<OfflineNote[]> {
  try {
    const saved = await readRecord<OfflineNote[]>("notes");
    return saved ?? readFallback<OfflineNote[]>(NOTES_KEY) ?? [];
  } catch {
    return readFallback<OfflineNote[]>(NOTES_KEY) ?? [];
  }
}

async function persistNotes(notes: OfflineNote[]): Promise<void> {
  try {
    await writeRecord("notes", notes);
  } catch {
    writeFallback(NOTES_KEY, notes);
  }
}

export async function saveOfflineNote(note: OfflineNote): Promise<OfflineNote[]> {
  const notes = await listOfflineNotes();
  const index = notes.findIndex((item) => item.id === note.id);
  const updated = index >= 0
    ? notes.map((item) => item.id === note.id ? note : item)
    : [note, ...notes];

  updated.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  await persistNotes(updated);
  return updated;
}

export async function deleteOfflineNote(noteId: string): Promise<OfflineNote[]> {
  const updated = (await listOfflineNotes()).filter((note) => note.id !== noteId);
  await persistNotes(updated);
  return updated;
}
