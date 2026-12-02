import { describe, expect, it } from "vitest";
import { parseVideoUrl } from "@/lib/video";

const videoId = "dQw4w9WgXcQ";

describe("parseVideoUrl", () => {
  it.each([
    ["YouTube watch", `https://www.youtube.com/watch?v=${videoId}&list=PL1234567890`],
    ["YouTube short", `https://youtube.com/shorts/${videoId}`],
    ["YouTube embed", `https://www.youtube.com/embed/${videoId}`],
    ["privacy-enhanced embed", `https://www.youtube-nocookie.com/embed/${videoId}`],
    ["short link", `https://youtu.be/${videoId}`],
  ])("accepts %s links", (_label, url) => {
    expect(parseVideoUrl(url)).toEqual({ kind: "youtube", videoId });
  });

  it("accepts secure direct MP4 links including query strings", () => {
    expect(parseVideoUrl("https://media.example.org/ramadan/show.MP4?download=1")).toEqual({
      kind: "mp4",
      url: "https://media.example.org/ramadan/show.MP4?download=1",
    });
  });

  it.each([
    "http://www.youtube.com/watch?v=dQw4w9WgXcQ",
    "https://youtu.be/not-a-valid-id",
    "https://youtube.com/watch?v=short",
    "https://vimeo.com/123456789",
    "https://media.example.org/clip.mov",
    "javascript:alert(1)",
  ])("rejects unsupported or unsafe links: %s", (url) => {
    expect(parseVideoUrl(url)).toBeNull();
  });
});
