export default function ThemeScript() {
  const code = `(() => {
  try {
    const stored = localStorage.getItem('theme');
    const theme = stored || 'dark';
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme === 'dark' ? 'dark' : 'light';
  } catch (_) {}
})();`;

  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
