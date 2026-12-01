import { describe, expect, it } from "vitest";
import { CHANNELS, PROGRAMS, filterPrograms } from "@/data/ramadan-tv";
import { VIDEO_URLS } from "@/data/videos";
import { getProgramVideoStatus } from "@/lib/video";

describe("Ramadan TV starter data", () => {
  it("starts with the six project-owned virtual channels", () => {
    expect(CHANNELS.map((channel) => channel.number)).toEqual(["01", "02", "03", "04", "05", "06"]);
  });

  it("keeps the initial video map empty and labels unlinked programs as demos", () => {
    expect(VIDEO_URLS).toEqual({});
    expect(PROGRAMS.length).toBeGreaterThan(0);
    expect(PROGRAMS.every((program) => getProgramVideoStatus(program.id) === "demo")).toBe(true);
  });

  it("filters archive items by historical era, channel, and Arabic search", () => {
    expect(filterPrograms(PROGRAMS, "الثمانينيات", "all", "").map((program) => program.id)).toEqual([
      "drama-80",
      "fawazeer-80",
      "ads-80",
      "music-80",
    ]);
    expect(filterPrograms(PROGRAMS, "all", "kids", "الأطفال").map((program) => program.id)).toEqual([
      "kids-90",
      "kids-2000",
    ]);
  });
});