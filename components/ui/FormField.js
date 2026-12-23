export default function FormField({ label, name, type = "text", ...props }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        className="rounded-lg border border-line bg-white px-4 py-3 outline-none focus:border-royal focus:ring-2 focus:ring-royal/20"
        {...props}
      />
    </div>
  );
}