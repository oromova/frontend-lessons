const code = `export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Bosildi: {count}
    </button>
  );
}`;

export default function CodeWindow() {
  return (
    <div aria-hidden="true" className="relative pb-7 pl-7">
      <div className="overflow-hidden rounded-2xl bg-navy-light shadow-2xl">
        <div className="flex items-center gap-2 bg-black/15 px-4 py-3">
          <span className="size-3 rounded-full bg-red-400" />
          <span className="size-3 rounded-full bg-accent" />
          <span className="size-3 rounded-full bg-emerald-400" />
          <span className="ml-3 font-mono text-sm text-white/60">Counter.jsx</span>
        </div>
        <pre className="overflow-x-auto p-6 font-mono text-sm leading-7 text-white/90 md:text-[15px]">
          <code>{code}</code>
        </pre>
      </div>

      <span className="absolute bottom-0 left-0 grid size-18 place-items-center rounded-2xl bg-accent font-mono text-3xl text-navy shadow-xl">
        {"{ }"}
      </span>
    </div>
  );
}