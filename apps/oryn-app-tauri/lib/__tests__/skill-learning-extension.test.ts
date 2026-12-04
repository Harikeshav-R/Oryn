// oryn — AI that knows everything you've seen, said, or heard
// https://oryn.dev

// Keep the shared runtime's real filesystem/tool evals in the app's existing
// Bun discovery and CI. Dynamic URL import avoids making the frontend compiler
// type-check Pi's separately installed runtime SDK.
import "bun:test";
await import(new URL("../../../../crates/oryn-core/assets/extensions/skill-learning.test.ts", import.meta.url).href);
