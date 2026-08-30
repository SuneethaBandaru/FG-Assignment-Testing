type ActionButtonProps = {
  name: string;
  onClickFunction: () => void;
};

export default function ActionButton({ name, onClickFunction }: ActionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClickFunction}
      className="corner-shape border-2 border-btn-border bg-btn-bg px-5 py-2 text-xs text-btn-text uppercase tracking-widest font-orbitron hover:bg-btn-bg-hover hover:text-btn-text-hover sm:px-8 sm:py-3 sm:text-sm"
    >
      {name}
    </button>
  );
}
