# Integration Notes

This page keeps framework-specific embed details out of the root README while
leaving the important paths easy to find.

## Support Telemetry Context

The SDK itself does not send first-party Oryn telemetry. If your app
launches the Oryn CLI or engine and you want Oryn support to
recognize the deployment in Sentry/PostHog, set opaque support IDs before
starting Oryn:

```bash
export ORYN_SUPPORT_ID="spcust_acme_123"
export ORYN_CUSTOMER_ID="acme"
export ORYN_DEPLOYMENT_ID="prod-laptop-fleet-01"
export ORYN_EMBEDDER="acme-agent"
export ORYN_EMBEDDER_VERSION="2026.6.4"
```

Use IDs instead of emails. See
[`docs/telemetry-support-context.md`](../../docs/telemetry-support-context.md)
for the full env contract and aliases.

## Electron

Native modules should stay in Electron's main process. The SDK ships
main/preload helpers so app code does not need to design recorder state,
permission, snapshot, reveal, or IPC channel handling from scratch.

Main process:

```js
const { app, BrowserWindow, ipcMain, shell } = require("electron");
const { registerOrynIpc } = require("@oryn/sdk/electron");

app.whenReady().then(() => {
  const oryn = registerOrynIpc({
    ipcMain,
    app,
    shell,
    sessionOptions: {
      outputDir: () => app.getPath("videos"),
      filenamePrefix: "my-app-recording",
    },
  });

  app.on("before-quit", () => {
    oryn.session.dispose().catch(() => {});
  });

  new BrowserWindow({
    webPreferences: {
      preload: require("node:path").join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
});
```

Preload:

```js
const { exposeOrynApi } = require("@oryn/sdk/electron/preload");

exposeOrynApi({ name: "oryn" });
```

Renderer:

```js
await window.oryn.permissions();
await window.oryn.start();
const live = await window.oryn.snapshot();
await window.oryn.stop();
```

`snapshot()` returns `{ jpeg, recording, output, frames, bytes, audioLevel,
focusedApp, errors }` so renderer code can build live preview, meters, status,
save, and reveal flows without touching native modules.

## Swift

The repo is a Swift package named `Oryn`. It exposes an async
`OrynClient` with the same session lifecycle as Electron.

Important files:

- [Package.swift](../Package.swift)
- [Sources/Oryn/OrynClient.swift](../Sources/Oryn/OrynClient.swift)
- [Sources/Oryn/NodeJSONLineTransport.swift](../Sources/Oryn/NodeJSONLineTransport.swift)
- [Sources/Oryn/OrynModels.swift](../Sources/Oryn/OrynModels.swift)
- [Tests/OrynTests](../Tests/OrynTests)
- [Swift example app](../examples/swift-app/Sources/OrynExample/OrynExampleApp.swift)

```swift
import Oryn

let client = try OrynClient(
  configuration: .localPackage(
    sdkRoot: URL(fileURLWithPath: "/path/to/oryn/packages/sdk"),
    commandTimeout: 30
  )
)

let permissions = try await client.permissions(timeoutMs: 7_500)
let outputDirectory = FileManager.default.urls(for: .moviesDirectory, in: .userDomainMask).first
let started = try await client.start(
  OrynStartOptions(
    outputDirectoryURL: outputDirectory ?? FileManager.default.temporaryDirectory,
    filenamePrefix: "my-app-recording"
  )
)
let preview = try await client.snapshot()
let jpegData = try preview.decodeJpegData()
let outputURL = started.outputURL
let stopped = try await client.stop()
try await client.reveal(fileAt: stopped.outputURL)
```

The Swift SDK uses a bundled Node JSON-lines bridge over the published
`@oryn/sdk` native addon. For local development, pass `sdkRoot` to this
checkout or set `ORYN_SDK_ROOT`. `nodeExecutable` may be an absolute path
or a command available on `PATH`, such as `node`.

For tests and previews, `OrynClient(transport:)` accepts any
`OrynTransport` implementation. Swift request option structs are
`Codable`, so apps can persist or test them without hand-mapping bridge keys.

## Tauri

Tauri v2 apps can use the frontend helper and Rust plugin together.

Frontend:

```js
import { createOrynTauriClient } from "@oryn/sdk/tauri";

const oryn = createOrynTauriClient();
await oryn.permissions({ timeoutMs: 7500 });
await oryn.start({ filenamePrefix: "my-tauri-app" });
const snapshot = await oryn.snapshot();
await oryn.stop();
```

Rust:

```rust
use oryn_tauri::{init, OrynConfig};

tauri::Builder::default()
    .plugin(init(
        OrynConfig::new("node_modules/@oryn/sdk/bridges/node-json-session.mjs")
            .sdk_root("node_modules/@oryn/sdk")
    ))
    .run(tauri::generate_context!())?;
```

## Native Stack

The SDK wraps the same primitives used by the main Oryn project:

- `oryn_screen::SafeMonitor::capture_image` for screen frames.
- `oryn_core::video::{start_ffmpeg_process, write_frame_to_ffmpeg, finish_ffmpeg_process}` for MP4 encoding.
- `oryn_a11y::tree` for focused-window metadata.

The SDK lives in `packages/sdk` and uses local path dependencies for the Oryn
core crates, so SDK changes can be reviewed with the public monorepo code they
wrap.
