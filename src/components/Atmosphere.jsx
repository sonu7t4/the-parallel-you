export default function Atmosphere() {
  return (
    <>
      <div className="fixed-atmosphere" aria-hidden="true">
        <div className="lab-grid" />
        <div className="aurora" />
        <div className="vignette" />
      </div>
      <div className="grain" aria-hidden="true" />
      <div className="scanlines" aria-hidden="true" />
    </>
  )
}
