import { invoke } from "@tauri-apps/api/core";

export async function registerShortcuts({
  showOrynShortcut,
}: {
  showOrynShortcut: string;
}) {
  invoke("update_show_oryn_shortcut", {
    new_shortcut: showOrynShortcut,
  });
}
