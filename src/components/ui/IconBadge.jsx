export default function IconBadge({ icon: Icon }) {
  return (
    <span className="grid size-14 place-items-center rounded-2xl border border-electric/40 bg-gradient-to-br from-electric/20 to-violet/20 text-electric">
      <Icon className="size-7" strokeWidth={1.6} aria-hidden="true" />
    </span>
  )
}
