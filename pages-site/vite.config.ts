import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // GitHub project Pages URL: /ayt-edebiyat/
  // For a custom domain or user-site repo, change this to "/".
  base: "/ayt-edebiyat/",
});
