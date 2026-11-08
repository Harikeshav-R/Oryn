import { invoke } from "@tauri-apps/api/core";
import { Shortcut } from "./hooks/use-settings";

export async function registerShortcuts({
  showOrynShortcut,
  disabledShortcuts,
}: {
  showOrynShortcut: string;
  disabledShortcuts: Shortcut[];
}) {
  invoke("update_show_oryn_shortcut", {
    new_shortcut: showOrynShortcut,
    enabled: !disabledShortcuts.includes(Shortcut.SHOW_ORYN),
  });
}
