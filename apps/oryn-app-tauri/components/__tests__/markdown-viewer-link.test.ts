// oryn — AI that knows everything you've seen, said, or heard
// https://oryn.dev

// Regression: PR #3572 centralized `oryn://view?path=...` parsing into
// `orynViewerPathFromHref` and `openOrynViewerLink` so notification
// panel, chat, viewer, and deeplink handlers all funnel through one parser.
// Before the centralization, each surface duplicated `new URL(...)` and
// `searchParams.get("path")` with subtly different error handling — the
// notification panel raised on malformed input, the deeplink handler swallowed
// it, etc. Lock in the parser contract so the next refactor can't silently
// regress one of the four call sites.

import { describe, expect, it, vi } from "vitest";

const openViewerWindowMock = vi.hoisted(() =>
  vi.fn(async (_path: string) => ({ status: "ok" as const })),
);

vi.mock("@/lib/utils/tauri", () => ({
  commands: {
    openViewerWindow: openViewerWindowMock,
  },
}));

import {
  openOrynViewerLink,
  rewriteLocalMarkdownLinksForChat,
  orynViewerPathFromHref,
} from "@/components/markdown";

describe("orynViewerPathFromHref", () => {
  it("extracts the path query param from a well-formed oryn://view URL", () => {
    expect(
      orynViewerPathFromHref(
        "oryn://view?path=/Users/me/.oryn/data/frame_123.jpg",
      ),
    ).toBe("/Users/me/.oryn/data/frame_123.jpg");
  });

  it("URL-decodes percent-encoded paths so Windows-style backslashes round-trip", () => {
    // `new URL` percent-decodes searchParams.get for us — verify so the
    // viewer doesn't open with a literal `%5C` in place of `\`.
    expect(
      orynViewerPathFromHref(
        "oryn://view?path=C%3A%5Coryn%5Cdata%5Cframe.jpg",
      ),
    ).toBe("C:\\oryn\\data\\frame.jpg");
  });

  it("returns null for non-oryn protocols", () => {
    expect(orynViewerPathFromHref("https://example.com/?path=foo")).toBeNull();
    expect(orynViewerPathFromHref("file:///tmp/foo.jpg")).toBeNull();
    expect(orynViewerPathFromHref("javascript:alert(1)")).toBeNull();
  });

  it("returns null for other oryn:// hosts (timeline, frame, etc.)", () => {
    // Only the `view` host owns the in-app file viewer route. timeline and
    // frame are handled by different surfaces — confusing them would open
    // the wrong window or pop a generic browser fallback.
    expect(
      orynViewerPathFromHref("oryn://timeline?timestamp=2026-11-18T00:00:00Z"),
    ).toBeNull();
    expect(orynViewerPathFromHref("oryn://frame/12345")).toBeNull();
  });

  it("returns null when the path query param is missing", () => {
    expect(orynViewerPathFromHref("oryn://view")).toBeNull();
    expect(orynViewerPathFromHref("oryn://view?other=foo")).toBeNull();
  });

  it("returns null for malformed URLs without throwing", () => {
    // Deeplink handler used to crash on a stray paste like `oryn:` —
    // the helper must swallow the URL parser exception and return null.
    expect(orynViewerPathFromHref("not a url")).toBeNull();
    expect(orynViewerPathFromHref("")).toBeNull();
    expect(orynViewerPathFromHref("oryn:")).toBeNull();
  });
});

describe("openOrynViewerLink", () => {
  it("invokes openViewerWindow with the extracted path and returns true", async () => {
    openViewerWindowMock.mockClear();
    openViewerWindowMock.mockResolvedValueOnce({ status: "ok" } as never);

    const ok = await openOrynViewerLink(
      "oryn://view?path=/tmp/oryn/frame.jpg",
    );

    expect(ok).toBe(true);
    expect(openViewerWindowMock).toHaveBeenCalledTimes(1);
    expect(openViewerWindowMock).toHaveBeenCalledWith("/tmp/oryn/frame.jpg");
  });

  it("returns false without invoking openViewerWindow for non-viewer URLs", async () => {
    openViewerWindowMock.mockClear();

    const ok = await openOrynViewerLink("https://example.com/frame.jpg");

    expect(ok).toBe(false);
    expect(openViewerWindowMock).not.toHaveBeenCalled();
  });

  it("propagates errors from the Tauri command so callers can fall through", async () => {
    openViewerWindowMock.mockClear();
    openViewerWindowMock.mockResolvedValueOnce({
      status: "error",
      error: "viewer window crashed",
    } as never);

    await expect(
      openOrynViewerLink("oryn://view?path=/tmp/x.jpg"),
    ).rejects.toThrow("viewer window crashed");
  });
});

describe("rewriteLocalMarkdownLinksForChat", () => {
  it("rewrites local document links to viewer deeplinks", () => {
    expect(
      rewriteLocalMarkdownLinksForChat("[doc](file:///Users/me/test%20note.md)"),
    ).toBe(
      "[doc](oryn://view?path=%2FUsers%2Fme%2Ftest%20note.md)",
    );
  });

  it("rewrites angle-bracket absolute paths emitted by pipe results", () => {
    expect(
      rewriteLocalMarkdownLinksForChat(
        "[View the complete worklog](</Users/me/.oryn/pipes/daily/output/worklog.md>)",
      ),
    ).toBe(
      "[View the complete worklog](oryn://view?path=%2FUsers%2Fme%2F.oryn%2Fpipes%2Fdaily%2Foutput%2Fworklog.md)",
    );
  });

  it("leaves image markdown untouched so paths with parentheses still render", () => {
    const input = "![img](/Users/me/test (1).png)";
    expect(rewriteLocalMarkdownLinksForChat(input)).toBe(input);
  });

  it("keeps local media links as local paths so recordings still render inline", () => {
    expect(
      rewriteLocalMarkdownLinksForChat(
        "[clip](file:///Users/me/System%20Audio%20(output)_2026-11-18_11-27-00.mp4)",
      ),
    ).toBe(
      "[clip](</Users/me/System Audio (output)_2026-11-18_11-27-00.mp4>)",
    );
  });

  it("never shortens a media link to a different file", () => {
    // Cutting at the first media extension would name `/Users/me/Music/old.mp3`.
    expect(rewriteLocalMarkdownLinksForChat("[clip](/Users/me/Music/old.mp3-files/clip.mp4)")).toBe(
      "[clip](oryn://view?path=%2FUsers%2Fme%2FMusic%2Fold.mp3-files%2Fclip.mp4)",
    );
    const image = "![clip](/Users/me/Music/old.mp3-files/clip.mp4)";
    expect(rewriteLocalMarkdownLinksForChat(image)).toBe(image);
  });

  const call = "/Users/me/System Audio (output)_2026-11-18_11-27-00.mp4";
  it.each([
    [
      "two links",
      `Saved [notes](/Users/me/notes.md) and [call](${call}).`,
      `Saved [notes](oryn://view?path=%2FUsers%2Fme%2Fnotes.md) and [call](<${call}>).`,
    ],
    [
      "a table row",
      `| [folder](/Users/me/Movies) | [play](${call}) |`,
      `| [folder](oryn://view?path=%2FUsers%2Fme%2FMovies) | [play](<${call}>) |`,
    ],
    [
      "two images",
      `![shot](/Users/me/shot.png) ![call](${call})`,
      `![shot](/Users/me/shot.png) ![call](<${call}>)`,
    ],
    [
      "a link followed by a note in parentheses",
      "See [notes](/Users/me/notes.md) (audio: /Users/me/clip.mp4).",
      "See [notes](oryn://view?path=%2FUsers%2Fme%2Fnotes.md) (audio: /Users/me/clip.mp4).",
    ],
  ])("keeps each link whole in %s", (_case, input, expected) => {
    expect(rewriteLocalMarkdownLinksForChat(input)).toBe(expected);
  });

  it("leaves a local image inside a link for the image to show", () => {
    for (const input of [
      "[![shot](/Users/me/shot.png)](https://example.com)",
      "[see ![shot](/Users/me/shot.png)](https://example.com)",
    ]) {
      expect(rewriteLocalMarkdownLinksForChat(input)).toBe(input);
    }
  });

  it("keeps a Windows recording written with doubled backslashes as a local path", () => {
    // Markdown escapes a backslash as `\\`; Windows reads `C:\\Users` as `C:\Users`.
    const recording = String.raw`C:\\Users\\me\\Mic (Realtek Audio) (input)_2026-11-18_21-42-22.mp4`;
    expect(rewriteLocalMarkdownLinksForChat(`[call](${recording})`)).toBe(`[call](<${recording}>)`);
    expect(rewriteLocalMarkdownLinksForChat(String.raw`[clip](C:\\Users\\me\\clip.mp4)`)).toBe(
      String.raw`[clip](<C:\\Users\\me\\clip.mp4>)`,
    );
  });

  it("opens a document whose name contains a media extension in the viewer, not a player", () => {
    expect(rewriteLocalMarkdownLinksForChat("[notes](/Users/me/clip.mp4.txt)")).toBe(
      "[notes](oryn://view?path=%2FUsers%2Fme%2Fclip.mp4.txt)",
    );
  });
});
