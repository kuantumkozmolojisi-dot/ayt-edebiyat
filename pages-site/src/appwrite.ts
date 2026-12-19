import { Account, Client, ID, Query, TablesDB } from "appwrite";

const endpoint = import.meta.env.VITE_APPWRITE_ENDPOINT || "https://fra.cloud.appwrite.io/v1";
const projectId = import.meta.env.VITE_APPWRITE_PROJECT_ID || "6b26554600320944d90a";

export const DATABASE_ID = "netrota-main";
export const TABLES = {
  profiles: "profiles",
  topics: "topics",
  authors: "authors",
  works: "works",
  periods: "literary_periods",
  movements: "literary_movements",
  glossary: "glossary",
  tests: "tests",
} as const;

const client = new Client().setEndpoint(endpoint).setProject(projectId);
export const account = new Account(client);
export const tables = new TablesDB(client);
export { ID, Query };

export async function getCurrentUser() {
  try {
    return await account.get();
  } catch {
    return null;
  }
}

export async function listPublishedTopics() {
  const result = await tables.listRows({
    databaseId: DATABASE_ID,
    tableId: TABLES.topics,
    queries: [Query.equal("published", true), Query.limit(100)],
  });
  return result.rows;
}
