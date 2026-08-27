export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="flex justify-center px-4 py-3 text-center text-s text-text font-orbitron sm:py-4 sm:text-s">
      <p>&copy; {year} sgncycles &mdash; Catch Rob! Built for the TDD assignment.</p>
    </footer>
  );
}
