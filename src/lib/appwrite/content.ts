"use client";

import { Query } from "appwrite";
import { appwriteTables } from "./client";
import { APPWRITE_DATABASE_ID } from "./schema";

export async function listPublishedContent<T = Record<string, unknown>>(
  tableId: string,
  extraQueries: string[] = [],
  limit = 100,
) {
  const response = await appwriteTables.listRows({
    databaseId: APPWRITE_DATABASE_ID,
    tableId,
    queries: [
      Query.equal("published", true),
      ...extraQueries,
      Query.limit(Math.min(Math.max(limit, 1), 100)),
    ],
  });

  return response.documents as T[];
}
