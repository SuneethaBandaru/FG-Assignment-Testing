import ActionButton from "@/components/ActionButton";

type GameEndProps = {
  goHomeClick: () => void;
  restartGameClick: () => void;
};

export default function GameEnd({ goHomeClick, restartGameClick }: GameEndProps) {
  return (
    <div
      data-testid="game-end"
      className="corner-shape flex flex-col items-center gap-4 border border-panel-border bg-panel-bg p-4 text-center sm:gap-6 sm:p-6"
    >
      <h2 className="text-xl text-heading uppercase font-audiowide sm:text-2xl">
        Time&apos;s Out!
      </h2>
      <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
        <ActionButton name="Play Again" onClickFunction={restartGameClick} />
        <ActionButton name="Go Home" onClickFunction={goHomeClick} />
      </div>
    </div>
  );
}
