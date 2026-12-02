import { useState } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  ChannelSelectionProvider,
  useChannelSelection,
} from "@/components/ramadan/ChannelSelection";

function FirstPage({ goToSecondPage }: { goToSecondPage: () => void }) {
  const { selectChannel, selectProgram } = useChannelSelection();
  return (
    <div>
      <button
        type="button"
        onClick={() => {
          selectChannel("music");
          selectProgram("music-80");
        }}
      >
        اختيار القناة والبرنامج
      </button>
      <button type="button" onClick={goToSecondPage}>
        انتقل لصفحة أخرى
      </button>
    </div>
  );
}

function SecondPage() {
  const { selectedChannelId, selectedProgramId } = useChannelSelection();
  return (
    <p>
      {selectedChannelId} / {selectedProgramId ?? "بدون برنامج"}
    </p>
  );
}

function RouteHarness() {
  const [page, setPage] = useState<"first" | "second">("first");
  return (
    <ChannelSelectionProvider>
      {page === "first" ? <FirstPage goToSecondPage={() => setPage("second")} /> : <SecondPage />}
    </ChannelSelectionProvider>
  );
}

describe("shared channel selection", () => {
  it("keeps the selected channel and program when the page changes", () => {
    render(<RouteHarness />);

    fireEvent.click(screen.getByRole("button", { name: "اختيار القناة والبرنامج" }));
    fireEvent.click(screen.getByRole("button", { name: "انتقل لصفحة أخرى" }));

    expect(screen.getByText("music / music-80")).toBeInTheDocument();
  });
});
