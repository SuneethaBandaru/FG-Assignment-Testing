import type { GameResult } from "@/types";

type FinalScoreProps = {
  results: GameResult[];
};

function formatSeconds(ms: number) {
  return `${(ms / 1000).toFixed(3)}s`;
}

export default function FinalScore({ results }: FinalScoreProps) {
  const clicksCount = results.length;
  const fastest = clicksCount > 0 ? Math.min(...results.map((r) => r.reactionTime)) : null;
  const average =
    clicksCount > 0
      ? results.reduce((sum, r) => sum + r.reactionTime, 0) / clicksCount
      : null;

  return (
    <div
      data-testid="final-score"
      className="corner-shape flex flex-col items-center gap-3 border border-panel-border bg-panel-bg p-3 text-text font-orbitron sm:gap-4 sm:p-6"
    >
      <h2 className="text-base text-heading uppercase font-audiowide sm:text-lg">Final Score</h2>
      <div
        data-testid="stats-container"
        className="grid w-full grid-cols-3 gap-2 text-center sm:gap-4"
      >
        <div>
          <p className="text-[9px] uppercase opacity-70 sm:text-xs">Clicks</p>
          <p data-testid="clicks-count" className="text-base font-bold sm:text-xl">
            {clicksCount}
          </p>
        </div>
        <div>
          <p className="text-[9px] uppercase opacity-70 sm:text-xs">Fastest Reaction</p>
          <p data-testid="fastest-reaction" className="text-base font-bold sm:text-xl">
            {fastest !== null ? formatSeconds(fastest) : "0"}
          </p>
        </div>
        <div>
          <p className="text-[9px] uppercase opacity-70 sm:text-xs">Average Reaction</p>
          <p data-testid="average-reaction" className="text-base font-bold sm:text-xl">
            {average !== null ? formatSeconds(average) : "0"}
          </p>
        </div>
      </div>
    </div>
  );
}
