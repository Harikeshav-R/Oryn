# Oryn Enterprise Edition

This directory contains enterprise-only features for Oryn.

The code in this directory is licensed under the [Oryn Commercial License](../LICENSE.md), the same license as the rest of the repository. You may use this code for development and testing without a license, but production use requires a valid Oryn Enterprise subscription or commercial agreement.

## What's in here

- **License key authentication** - replaces user login for IT-managed deployments
- **Admin policy enforcement** - centralized lockable settings pushed by admins
- **Enterprise update management** - Intune/MDM detection and Oryn-managed update policy
- **Enterprise UI controls** - hides consumer UI (billing, login, updates) in managed environments
- **Oryn SDK** - embeddable capture SDK for Electron, Swift, Tauri, and Node apps in [`sdk`](./sdk)

## What's NOT in here (stays open source)

- Team management, encrypted pipe sync, cloud sync - these are consumer features available to everyone
- Screen recording, OCR, transcription, pipes, search - core functionality, free for personal use

## Getting a license

Contact [louis@oryn.app](mailto:louis@oryn.app) or visit [oryn.app/team](https://oryn.app/team).
