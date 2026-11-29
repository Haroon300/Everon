import LogoMark from '../brand/LogoMark.jsx'

export default function LoaderOne() {
  return (
    <div className="fixed inset-0 z-[90] grid place-items-center bg-void" role="status" aria-label="Loading">
      <div className="relative grid size-36 place-items-center">
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-electric border-r-violet" />
        <LogoMark className="w-20 animate-pulse" />
      </div>
    </div>
  )
}
