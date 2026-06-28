export default function Segmented({ options, value, onSelect, className = '' }) {
  return (
    <div className={`flex gap-1 rounded-2xl bg-white/10 p-1 ${className}`}>
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => onSelect(o.value)}
          title={o.title}
          className={`flex-1 rounded-xl px-2 py-2 text-sm font-bold transition ${
            value === o.value
              ? 'bg-white text-indigo-700 shadow'
              : 'text-white hover:bg-white/15'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
