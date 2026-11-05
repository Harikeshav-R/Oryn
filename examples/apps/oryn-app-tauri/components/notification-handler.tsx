import React, { useEffect, useState } from "react";
import {
  isPermissionGranted,
  requestPermission,
  ScheduleEvery,
  sendNotification,
} from "@tauri-apps/plugin-notification";

const NotificationHandler: React.FC = () => {
  useEffect(() => {
    const checkAndRequestPermission = async () => {
      let permission = await isPermissionGranted();
      console.log("notifcation permission", permission);

      if (!permission) {
        const result = await requestPermission();
        permission = result === "granted";
      }

      if (permission) {
        const lastNotificationTime = localStorage.getItem(
          "lastNotificationTime"
        );
        const currentTime = Date.now();

        if (
          !lastNotificationTime ||
          currentTime - parseInt(lastNotificationTime) > 3600000
        ) {
          sendNotification({
            title: "Welcome to Oryn",
            body: "Thank you for using Oryn! We're dedicated to help you get the most out of oryn.",
          });
          localStorage.setItem("lastNotificationTime", currentTime.toString());
        }
      }
    };

    checkAndRequestPermission();
  }, []);

  return null; // This component doesn't render anything
};

export default NotificationHandler;
