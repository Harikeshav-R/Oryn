import { commands } from "./utils/tauri";
import { Shortcut } from "./hooks/use-settings";

export async function registerShortcuts({
  showOrynShortcut,
  disabledShortcuts,
}: {
  showOrynShortcut: string;
  disabledShortcuts: Shortcut[];
}) {
  commands.updateShowOrynShortcut(
    showOrynShortcut,
    !disabledShortcuts.includes(Shortcut.SHOW_ORYN)
  );
}
