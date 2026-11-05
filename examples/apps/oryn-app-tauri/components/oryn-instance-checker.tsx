import React, { useEffect } from "react";
import {
  isPermissionGranted,
  onAction,
  registerActionTypes,
  requestPermission,
  sendNotification,
} from "@tauri-apps/plugin-notification";
import { invoke } from "@tauri-apps/api/core";

const OrynInstanceChecker: React.FC = () => {
  useEffect(() => {
    const checkInstances = async () => {
      try {
        // Check notification permission
        let permissionGranted = await isPermissionGranted();
        if (!permissionGranted) {
          const permission = await requestPermission();
          permissionGranted = permission === "granted";
        }

        onAction(async (event) => {
          console.log("Action received:", event);
          if (event.actionTypeId === "is_running_multiple_instances") {
            console.log("Action received:", event);

            await invoke("kill_all_oryns");
            // sleep 2s
            await new Promise((resolve) => setTimeout(resolve, 2000));
            await invoke("spawn_oryn");
            sendNotification({
              title: "Oryn Restarted",
              body: "All instances have been stopped and Oryn has been restarted.",
            });
          }
        });

        registerActionTypes([
          {
            id: "is_running_multiple_instances",
            actions: [
              {
                id: "stop_all_and_restart",
                title: "Stop All and Restart",
              },
            ],
          },
        ]);

        if (!permissionGranted) {
          console.log("Notification permission not granted");
          return;
        }

        const multipleInstances = await invoke<boolean>(
          "is_running_multiple_instances"
        );

        if (multipleInstances) {
          sendNotification({
            title: "Multiple Oryn Instances Detected",
            body: "Stop all and restart?",
            actionTypeId: "is_running_multiple_instances",
          });
        }
      } catch (error) {
        console.error("Error checking instances:", error);
      }
    };

    checkInstances();
  }, []);

  return null;
};

export default OrynInstanceChecker;
