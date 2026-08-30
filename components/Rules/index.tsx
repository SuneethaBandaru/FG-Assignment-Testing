import { gameRules } from "@/data/rules";

export default function Rules() {
  return (
    <div
      data-testid="rules"
      className="corner-shape w-full max-w-xs border border-panel-border bg-panel-bg p-3 text-text font-orbitron sm:max-w-sm sm:p-4"
    >
      <ul className="list-disc space-y-2 pl-5 text-left text-xs sm:text-sm">
        {gameRules.map((rule) => (
          <li key={rule}>{rule}</li>
        ))}
      </ul>
    </div>
  );
}
