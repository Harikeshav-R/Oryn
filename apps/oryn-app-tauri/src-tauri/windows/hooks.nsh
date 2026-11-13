!macro NSIS_HOOK_PREINSTALL
  ; Kill oryn processes before installation
  nsExec::ExecToLog 'taskkill /F /IM oryn.exe'
  nsExec::ExecToLog 'taskkill /F /IM oryn-app.exe'
  ; Wait a moment for processes to fully terminate and release file handles
  Sleep 1000
!macroend
