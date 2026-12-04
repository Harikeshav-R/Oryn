// oryn — AI that knows everything you've seen, said, or heard
// https://oryn.dev

import { expect, it, vi } from "vitest";

vi.mock("@tauri-apps/api/path", () => ({
  homeDir: async () => "C:/Users/test",
  join: async (...parts: string[]) => parts.join("/"),
}));

vi.mock("@/lib/utils/tauri", () => ({
  commands: {
    getOrynBaseDir: async () => ({ status: "ok", data: "C:/Users/test/.oryn" }),
    getActiveDataDir: async () => ({ status: "ok", data: "E:/Oryn recording" }),
  },
}));

import { piProjectDirForSession } from "../pi-project-dir";

it("continues scheduled Pipe chats beside recordings when account settings use another drive", async () => {
  expect(await piProjectDirForSession("pipe:daily-brief:continuous")).toBe(
    "E:/Oryn recording/pipes/daily-brief",
  );
});
