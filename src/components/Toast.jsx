export default function Toast({ toast }) {
  if (!toast) return null
  return (
    <div className="toast" role="status" aria-live="polite" key={toast.id}>
      <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#e8b45c] align-middle" />
      {toast.message}
    </div>
  )
}
