#!/bin/bash
export XDG_RUNTIME_DIR=/run/user/$(id -u)
export PULSE_SERVER=unix:${XDG_RUNTIME_DIR}/pulse/native
./target/release/oryn --debug > oryn_output.log 2>&1 &
ORYN_PID=$!
echo $ORYN_PID > oryn.pid
sleep 60
