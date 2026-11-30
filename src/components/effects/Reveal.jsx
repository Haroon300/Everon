import useReveal from '../../hooks/useReveal.js'

// Animates its content in on scroll. effect: up | left | right | zoom | flip
export default function Reveal({ as: Tag = 'div', effect = 'up', delay = 0, className = '', children, ...props }) {
  const [ref, visible] = useReveal()
  return (
    <Tag
      ref={ref}
      className={`reveal reveal-${effect} ${visible ? 'is-visible' : ''} ${className}`}
      style={{ '--delay': `${delay}ms` }}
      {...props}
    >
      {children}
    </Tag>
  )
}
