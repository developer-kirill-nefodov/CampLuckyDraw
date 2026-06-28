export default function IconButton({ children, className = '', ...props }) {
  return (
    <button
      {...props}
      className={`rounded-full bg-white/15 p-2 text-white transition hover:bg-white/30 ${className}`}
    >
      {children}
    </button>
  )
}
