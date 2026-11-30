# Everon website (React + Vite + Tailwind CSS)

## Run
Needs a current Node.js LTS release.

    npm install
    npm run dev       # local preview at http://localhost:5173
    npm run build     # production files in dist/

## Deploy on Netlify
- Connect the Git repository (netlify.toml already has the settings), or
- run `npm run build` and drag the `dist` folder into Netlify.

## Add your gallery images
Copy files into `src/assets/gallery/`, named `category--title.jpg`, for example
`comic--night-city.jpg` or `fursuit--blue-wolf.png`. Placeholders disappear once
the folder has an image. The first 16 (by file name) appear in the 3D wheel.
Resize images to about 1600px on the long side so the site loads quickly.

## Edit content (src/data)
| File | Contents |
|---|---|
| site.js | name, tagline, email, menu |
| services.js | service list |
| pricing.js | plans and prices |
| reviews.js | reviews (set `isSample = false` once they are real) |
| posts.js | blog posts |
| faqs.js | questions and answers |

Dark mode colours are in `src/index.css` under `@theme`. Light mode colours are in the
`:root[data-theme='light']` block of the same file.

## Requested components
These are written from scratch to match the component names you listed.
They are not copies of the code on reactcomponents.com.

| Block | File (src/components) |
|---|---|
| Pricing card 1731 | sections/PricingCardOne.jsx |
| Pricing card 1732 | sections/PricingCardTwo.jsx |
| Marquee reviews | sections/MarqueeReviews.jsx |
| FlippingProductCard | ui/FlippingProductCard.jsx |
| FloatingCard | ui/FloatingCard.jsx |
| SpotlightBox | ui/SpotlightBox.jsx |
| GradientBackground | effects/GradientBackground.jsx |
| MouseFireEffect | effects/MouseFireEffect.jsx |
| MouseSmokeEffect | effects/MouseSmokeEffect.jsx |
| MouseParticleEffect | effects/MouseParticleEffect.jsx |
| Blog with testimonials | sections/BlogWithTestimonials.jsx |
| Three column blog | sections/ThreeColumnBlog.jsx |
| Animated Shiny Text | ui/AnimatedShinyText.jsx |
| Animated Loading Skeleton | ui/AnimatedLoadingSkeleton.jsx |
| Animated Underline Text | ui/AnimatedUnderlineText.jsx |
| Loader One | ui/LoaderOne.jsx |
| FAQ Section | sections/FaqSection.jsx |
| Testimonials | sections/Testimonials.jsx |
| Dot Pattern | effects/DotPattern.jsx |
| Book | ui/Book.jsx |

## Before publishing
- Replace the sample reviews.
- Check the service, FAQ and blog wording matches what you really offer.

## Icons and scroll effects
- Icons come from lucide-react (https://lucide.dev). Change a service icon in `src/data/services.js`.
- Wrap anything in `<Reveal effect="up | left | right | zoom | flip">` to animate it on scroll.
- Progress bar, parallax and back-to-top live in `components/effects/ScrollEffects.jsx`.
