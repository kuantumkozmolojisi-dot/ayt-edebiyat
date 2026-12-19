"use client";

import { Account, Client, Storage, TablesDB } from "appwrite";

const endpoint = process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT ?? "https://fra.cloud.appwrite.io/v1";
const projectId = process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID ?? "6b26554600320944d90a";

export const appwriteClient = new Client()
  .setEndpoint(endpoint)
  .setProject(projectId);

export const appwriteAccount = new Account(appwriteClient);
export const appwriteTables = new TablesDB(appwriteClient);
export const appwriteStorage = new Storage(appwriteClient);
