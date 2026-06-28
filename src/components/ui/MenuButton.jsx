export default function MenuButton({ children, danger, className = '', ...props }) {
  return (
    <button
      {...props}
      className={`flex items-center gap-3 rounded-2xl px-5 py-4 text-left text-lg font-bold text-white shadow transition hover:scale-[1.02] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100 ${
        danger ? 'bg-red-500/25 hover:bg-red-500/40' : 'bg-white/10 hover:bg-white/20'
      } ${className}`}
    >
      {children}
    </button>
  )
}
