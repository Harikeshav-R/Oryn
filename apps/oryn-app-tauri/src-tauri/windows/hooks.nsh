!macro NSIS_HOOK_PREINSTALL
  ; Kill oryn processes before installation
  nsExec::ExecToLog 'taskkill /F /IM oryn.exe'
  nsExec::ExecToLog 'taskkill /F /IM oryn-app.exe'
  ; Wait a moment for processes to fully terminate and release file handles
  Sleep 1000
!macroend

!macro NSIS_HOOK_POSTUNINSTALL
  ; Clean up runtime-downloaded PortableGit (bash for AI chat)
  RMDir /r "$LOCALAPPDATA\oryn\git-portable"
  ; Remove parent dir only if empty (preserves other oryn data)
  RMDir "$LOCALAPPDATA\oryn"
!macroend
