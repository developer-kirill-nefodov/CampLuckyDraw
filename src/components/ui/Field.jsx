export default function Field({ label, children }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-semibold text-white/80">{label}</span>
      {children}
    </div>
  )
}
