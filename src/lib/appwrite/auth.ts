"use client";

import { ID } from "appwrite";
import { appwriteAccount } from "./client";

export type StudentRegistration = {
  fullName: string;
  email: string;
  password: string;
};

export async function registerStudent(input: StudentRegistration) {
  const fullName = input.fullName.trim();
  const email = input.email.trim().toLowerCase();

  if (fullName.length < 2 || fullName.length > 40) {
    throw new Error("Ad soyad 2–40 karakter arasında olmalı.");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Geçerli bir e-posta adresi gir.");
  }
  if (input.password.length < 8 || input.password.length > 72) {
    throw new Error("Şifre 8–72 karakter arasında olmalı.");
  }

  await appwriteAccount.create({
    userId: ID.unique(),
    email,
    password: input.password,
    name: fullName,
  });

  // NetRota kuralı: kayıt sonrasında e-posta doğrulaması beklenmez.
  await appwriteAccount.createEmailPasswordSession({
    email,
    password: input.password,
  });

  return appwriteAccount.get();
}

export async function loginStudent(email: string, password: string) {
  await appwriteAccount.createEmailPasswordSession({
    email: email.trim().toLowerCase(),
    password,
  });
  return appwriteAccount.get();
}

export async function logoutStudent() {
  await appwriteAccount.deleteSession({ sessionId: "current" });
}

export async function getCurrentStudent() {
  try {
    return await appwriteAccount.get();
  } catch {
    return null;
  }
}
