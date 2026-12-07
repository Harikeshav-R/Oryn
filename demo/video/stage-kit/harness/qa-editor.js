/* KIT-02 editor QA (FRT-05 + FRT-04 guides). Evaluate as a function in <project>/editor.html served by that project's
   preview server (see the editor header), opened at frame 0. Returns { ok, checks: [{id, ok, detail}] }. Drives the editor through its own controls and
   keyboard handlers and waits for the composition runtime to acknowledge each frame. Pixel checks (reverse-seek
   screenshots, clean capture) are run from outside the page; see work/KIT-02-notes.md. */
async () => {
  const out = [];
  const add = (id, ok, detail) => out.push({ id, ok: !!ok, detail });
  const $ = (s) => document.querySelector(s);
  const editor = $("#editor"), slider = $("#slider"), viewport = $("#viewport");
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const state = () => ({ frame: +editor.dataset.frame, cut: editor.dataset.cut, last: +editor.dataset.lastFrame, rendered: viewport.dataset.renderedFrame, readout: $("#readout").textContent });
  const until = async (pred, ms = 8000) => { const t0 = performance.now(); while (performance.now() - t0 < ms) { if (pred()) return true; await sleep(50); } return false; };
  const acked = (f) => until(() => viewport.dataset.renderedFrame === String(f));
  const key = (k, shift = false) => slider.dispatchEvent(new KeyboardEvent("keydown", { key: k, shiftKey: shift, bubbles: true, cancelable: true }));

  await until(() => editor.dataset.lastFrame === "5399" && viewport.dataset.renderedFrame !== "", 20000);
  const text = document.body.innerText;
  const labels = ["Hackathon", "Launch", "Play", "Pause", "Frame", "Safe areas", "Capture frame", "ACTION SAFE", "TITLE SAFE"];
  add("labels.exact", labels.every((l) => text.includes(l)), labels.filter((l) => !text.includes(l)));
  slider.focus();
  key("Home");
  await acked(0);
  add("readout.start", state().readout === "00:00.00 / 03:00.00", state());
  add("range.0-5399", slider.min === "0" && slider.max === "5399" && slider.step === "1", { min: slider.min, max: slider.max });

  key("End");
  add("keys.End-last-frame", (await acked(5399)) && state().frame === 5399 && state().readout === "02:59.96 / 03:00.00", state());
  key("Home");
  add("keys.Home-first-frame", (await acked(0)) && state().frame === 0, state());
  key("ArrowRight");
  const a1 = (await acked(1)) && state().frame === 1;
  key("ArrowRight", true);
  const a31 = (await acked(31)) && state().frame === 31;
  key("ArrowLeft");
  const a30 = (await acked(30)) && state().frame === 30;
  key("ArrowLeft", true);
  const a0 = (await acked(0)) && state().frame === 0;
  key("ArrowLeft");
  const clampLow = (await sleep(200), state().frame === 0);
  add("keys.arrows-1-shift-30", a1 && a31 && a30 && a0 && clampLow, { a1, a31, a30, a0, clampLow });

  $("#last").click();
  const lastBtn = (await acked(5399)) && state().frame === 5399;
  $("#first").click();
  const firstBtn = (await acked(0)) && state().frame === 0;
  add("buttons.first-last", lastBtn && firstBtn, { lastBtn, firstBtn });

  // Exact frame entry and reverse seek: the runtime acknowledges the earlier frame after a later one.
  const input = $("#frame-input");
  input.value = "2600"; input.dispatchEvent(new Event("change"));
  const fwd = await acked(2600);
  input.value = "2541"; input.dispatchEvent(new Event("change"));
  const back = await acked(2541);
  add("seek.exact-and-reverse", fwd && back && state().frame === 2541, state());

  // Cut switch: the other cut is another project, so its button opens that project's editor at the same frame.
  // (Clicking navigates away; the click itself is exercised from outside the page.)
  const here = editor.dataset.cut, other = here === "hackathon" ? "launch" : "hackathon";
  const href = $(`#cut-${other}`).dataset.href || "";
  const target = href ? new URL(href) : null;
  const frames = [...viewport.querySelectorAll("iframe")].map((f) => new URL(f.src).pathname);
  add("cut.selector-retains-frame", $(`#cut-${here}`).getAttribute("aria-pressed") === "true" && $(`#cut-${other}`).getAttribute("aria-pressed") === "false"
    && !!target && target.pathname.endsWith("/preview/editor.html") && target.searchParams.get("cut") === other && target.searchParams.get("frame") === "2541"
    && frames.length === 1 && new URL(viewport.querySelector("iframe").src).origin === location.origin, { here, href, frames });

  // Safe-area guides: editor-only overlay, toggled by an aria-pressed button, outside the composition iframe.
  const g = $("#guides");
  const gOn = !g.hidden && $("#guides-toggle").getAttribute("aria-pressed") === "true";
  $("#guides-toggle").click();
  const gOff = g.hidden && $("#guides-toggle").getAttribute("aria-pressed") === "false";
  $("#guides-toggle").click();
  const action = $(".guide.action").getBoundingClientRect(), title = $(".guide.title").getBoundingClientRect(), vp = viewport.getBoundingClientRect();
  const rel = (r) => [r.left - vp.left, r.top - vp.top, r.width, r.height].map((n) => Math.round(n / 0.75)); // back to authored 1280x720
  add("guides.toggle-and-geometry", gOn && gOff && JSON.stringify(rel(action)) === "[64,36,1152,648]" && JSON.stringify(rel(title)) === "[128,72,1024,576]"
    && !g.closest("iframe") && [...viewport.querySelectorAll("iframe")].every((f) => !f.contains(g)), { action: rel(action), title: rel(title) });

  // Play advances from an explicit clock; Pause stops it; a paused editor does not move.
  slider.focus();
  document.activeElement.dispatchEvent(new KeyboardEvent("keydown", { key: " ", bubbles: true, cancelable: true }));
  const playing = $("#pause").disabled === false && $("#play").disabled === true;
  await sleep(700);
  document.activeElement.dispatchEvent(new KeyboardEvent("keydown", { key: " ", bubbles: true, cancelable: true }));
  const stoppedAt = state().frame;
  await sleep(500);
  add("play.space-toggles-and-pause-holds", playing && stoppedAt > 2541 && state().frame === stoppedAt && $("#play").disabled === false,
    { from: 2541, stoppedAt, after: state().frame });

  // Capture frame targets the composition's own server-side render: no editor document, no guides.
  const opened = [];
  const realOpen = window.open;
  window.open = (u) => { opened.push(u); return null; };
  $("#capture").click();
  window.open = realOpen;
  const cap = editor.dataset.lastCapture || "";
  add("capture.clean-url", opened.length === 1 && /\/api\/projects\/[^/]+\/thumbnail\/index\.html\?t=/.test(cap) && cap.includes("format=png"), cap);
  const external = performance.getEntriesByType("resource").map((r) => r.name).filter((u) => !u.startsWith(location.origin) && !/^http:\/\/(localhost|127\.0\.0\.1):\d+\/api\/projects\//.test(u));
  add("network.local-only", external.length === 0, external);
  return { ok: out.every((c) => c.ok), checks: out, state: state() };
}
