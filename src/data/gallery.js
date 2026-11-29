// Put your artwork in src/assets/gallery/ and it appears automatically.
// File name format: category--title.jpg   e.g.  comic--night-city.png
const files = import.meta.glob('../assets/gallery/*.{png,jpg,jpeg,webp,gif,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const toWords = (s) => s.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

const real = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, src]) => {
    const name = path.split('/').pop().replace(/\.\w+$/, '')
    const [first, ...rest] = name.split('--')
    return rest.length
      ? { src, category: toWords(first), title: toWords(rest.join(' ')) }
      : { src, category: 'Artwork', title: toWords(first) }
  })

// Placeholders are shown only while the folder is empty.
const categories = ['Illustration', 'Comic', 'Web', '3D', 'Plush', 'Fursuit', 'VTuber', 'Tattoo']

function placeholder(n, category) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="750">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#07102f"/>
    <stop offset=".6" stop-color="#0a3dff"/><stop offset="1" stop-color="#6a14ff"/></linearGradient></defs>
    <rect width="600" height="750" fill="url(#g)"/>
    <g fill="white" font-family="sans-serif" text-anchor="middle">
    <text x="300" y="365" font-size="44">${category}</text>
    <text x="300" y="420" font-size="24" opacity=".7">Your artwork ${n}</text></g></svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

const placeholders = Array.from({ length: 16 }, (_, i) => {
  const category = categories[i % categories.length]
  return { src: placeholder(i + 1, category), category, title: `Artwork ${i + 1}` }
})

export const gallery = real.length ? real : placeholders
