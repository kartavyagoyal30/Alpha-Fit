 import React, { useState } from 'react'
import { Link } from 'react-router-dom'

/* Accent palette (via Tailwind utilities)
   - Primary: neon coral (#ff6b6b via rose/red-400 to red-500)
   - Secondary: electric cyan (sky/cyan-400/500)
   - Background: rich neutral black/charcoal with subtle gradient
*/

/* Icons */
const DumbbellIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
       viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
       className={className}>
    <path d="m6.5 6.5 11 11" /><path d="m21 21-1-1" /><path d="m3 3 1 1" />
    <path d="m18 22 4-4" /><path d="m6 8-4 4" />
    <path d="m19 11 2.5-2.5" /><path d="m5 13-2.5 2.5" />
    <path d="m15 6 3.5-3.5" /><path d="m9 18-3.5 3.5" />
  </svg>
)

const ActivityIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
       viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
       className={className}>
    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
  </svg>
)

const TrophyIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
       viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
       className={className}>
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
  </svg>
)

const BotIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
       viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
       className={className}>
    <path d="M12 8V4H8" />
    <rect width="16" height="12" x="4" y="8" rx="2" />
    <path d="M2 14h2" /><path d="M20 14h2" />
    <path d="M15 13v2" /><path d="M9 13v2" />
  </svg>
)

const MenuIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
       viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
       className={className}>
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </svg>
)

const XIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
       viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
       className={className}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
)

const CheckIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
       viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
       className={className}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

/* Header with glass nav and neon accents */
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navLinks = [
    { title: 'Features', href: '#features' },
    { title: 'Testimonials', href: '#testimonials' },
    { title: 'Pricing', href: '#pricing' },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 backdrop-blur-xl bg-black/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center gap-2 text-xl font-semibold text-white" aria-label="AlphaFit home">
              <span className="inline-grid place-items-center h-9 w-9 rounded-lg bg-gradient-to-br from-rose-500 to-cyan-400 shadow-[0_0_40px_-10px_rgba(56,189,248,0.6)]">
                <DumbbellIcon className="w-5 h-5 text-white/90" />
              </span>
              AlphaFit
            </Link>
          </div>

          <nav className="hidden md:flex md:items-center md:gap-8">
            {navLinks.map((link) => (
              <a key={link.title} href={link.href}
                 className="text-sm text-white/70 hover:text-white transition-colors">
                {link.title}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <Link to="/login"
                  className="px-4 py-2 text-sm font-medium rounded-full text-cyan-300 hover:text-white hover:bg-white/10 transition">
              Log In
            </Link>
            <Link to="/signup"
                  className="px-4 py-2 text-sm font-semibold rounded-full text-black bg-gradient-to-r from-rose-500 to-cyan-400 hover:from-rose-400 hover:to-cyan-300 transition shadow-[0_8px_30px_rgba(255,107,107,0.25)]">
              Sign Up
            </Link>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white/80 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 rounded"
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <XIcon className="w-7 h-7" /> : <MenuIcon className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-black/60 backdrop-blur-xl">
          <div className="px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <a key={link.title} href={link.href}
                 onClick={() => setIsMenuOpen(false)}
                 className="block rounded-lg px-3 py-2 text-white/80 hover:text-white hover:bg-white/10">
                {link.title}
              </a>
            ))}
            <div className="pt-2 grid grid-cols-2 gap-3">
              <Link to="/login" onClick={() => setIsMenuOpen(false)}
                    className="text-center rounded-full px-4 py-2 text-cyan-300 border border-cyan-400/30 hover:bg-cyan-400/10">
                Log In
              </Link>
              <Link to="/signup" onClick={() => setIsMenuOpen(false)}
                    className="text-center rounded-full px-4 py-2 text-black bg-gradient-to-r from-rose-500 to-cyan-400">
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

/* Hero: layered gradients + glass card overlay */
const Hero = () => (
  <section className="relative overflow-hidden">
    {/* Background gradients */}
    <div className="absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-neutral-950 to-black" />
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full blur-3xl opacity-30 bg-rose-500" />
      <div className="absolute -bottom-40 -right-40 h-[28rem] w-[28rem] rounded-full blur-3xl opacity-30 bg-cyan-400" />
      {/* Subtle noise overlay */}
      <div className="absolute inset-0 opacity-[0.08] pointer-events-none"
           style={{ backgroundImage: 'url("data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 width=%27120%27 height=%27120%27 viewBox=%270 0 120 120%27><defs><filter id=%27n%27 x=%270%27 y=%270%27 width=%27100%25%27 height=%27100%25%27><feTurbulence type=%27fractalNoise%27 baseFrequency=%270.9%27 numOctaves=%272%27 stitchTiles=%27stitch%27/></filter></defs><rect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23n)%27 opacity=%270.04%27/></svg>")' }} />
    </div>

    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 gap-10 items-center py-16 md:py-24">
        <div className="text-center md:text-left">
          <span className="inline-block text-xs tracking-widest uppercase text-white/60">
            Train smarter. Recover better.
          </span>
          <h1 className="mt-3 text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-white">
            Transform your <span className="bg-gradient-to-r from-rose-400 to-cyan-300 bg-clip-text text-transparent">fitness</span> journey.
          </h1>
          <p className="mt-5 text-base md:text-lg text-white/70 max-w-xl mx-auto md:mx-0">
            Personalized plans, AI form guidance, and progress tracking built to keep momentum high and results visible.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link
              to="/signup"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full text-black font-semibold bg-gradient-to-r from-rose-500 to-cyan-400 hover:from-rose-400 hover:to-cyan-300 transition shadow-[0_10px_40px_rgba(56,189,248,0.25)]"
            >
              Get Started Free
            </Link>
            <a
              href="#features"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full text-white/90 border border-white/15 hover:bg-white/10 transition"
            >
              Learn More
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop"
              alt="Fitness training session"
              className="object-cover w-full h-full"
              onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src='https://placehold.co/600x400/0f172a/ffffff?text=Fitness' }}
            />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/70 to-transparent" />
          </div>
          {/* Floating stat pill */}
          <div className="absolute -bottom-4 left-4 md:left-8">
            <div className="rounded-full px-4 py-2 text-xs font-medium text-white/90 bg-white/10 border border-white/15 backdrop-blur-md">
              +1.2M workouts tracked
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
)

/* Features: glass tiles with neon icon accents */
const Features = () => {
  const featureList = [
    {
      icon: <ActivityIcon className="w-8 h-8 text-cyan-300" />,
      title: "Track Progress",
      description: "Visualize workouts, PRs, and body metrics in one place with trend insights."
    },
    {
      icon: <TrophyIcon className="w-8 h-8 text-rose-300" />,
      title: "Gamified Motivation",
      description: "Earn badges, build streaks, and unlock challenges designed to keep you moving."
    },
    {
      icon: <BotIcon className="w-8 h-8 text-violet-300" />,
      title: "AI Guidance",
      description: "Form cues and smart plans adapt as you improve for safer, faster results."
    }
  ]

  return (
    <section id="features" className="py-16 md:py-20 bg-gradient-to-b from-black to-neutral-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">Everything to win</h2>
          <p className="mt-3 text-white/70 max-w-2xl mx-auto">
            Tools, coaching, and clarity—crafted for consistency and progress.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {featureList.map((f, i) => (
            <div key={i}
                 className="group rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 hover:bg-white/[0.07] transition shadow-[0_10px_40px_rgba(0,0,0,0.35)]">
              <div className="flex items-center justify-center h-14 w-14 rounded-xl bg-white/10 border border-white/10 mb-4">
                {f.icon}
              </div>
              <h3 className="text-lg font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-white/70">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* Testimonials: dark glass cards */
const Testimonials = () => {
  const testimonials = [
    {
      quote: "AI form tips feel like a coach in-session. I’m lifting smarter and staying injury-free.",
      name: "Sarah J.",
      role: "Marathon Runner",
      avatar: "https://i.pravatar.cc/150?img=1"
    },
    {
      quote: "Badges and streaks keep me coming back. Best habit-builder I’ve used.",
      name: "Michael B.",
      role: "Fitness Enthusiast",
      avatar: "https://i.pravatar.cc/150?img=3"
    },
    {
      quote: "Progress charts finally made my effort visible. Huge motivation boost.",
      name: "Emily C.",
      role: "Yoga Practitioner",
      avatar: "https://i.pravatar.cc/150?img=5"
    }
  ]

  return (
    <section id="testimonials" className="py-16 md:py-20 bg-neutral-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">What athletes say</h2>
          <p className="mt-3 text-white/70 max-w-2xl mx-auto">Real results. Real momentum.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 flex flex-col">
              <p className="text-white/80 italic mb-6 flex-grow">"{t.quote}"</p>
              <div className="flex items-center mt-auto">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-12 h-12 rounded-full"
                  onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src='https://placehold.co/60x60/111827/ffffff?text=User' }}
                />
                <div className="ml-3">
                  <p className="font-semibold text-white">{t.name}</p>
                  <p className="text-sm text-white/60">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* Pricing: highlight “Pro” with neon gradient */
const Pricing = () => {
  const plans = [
    {
      name: 'Starter',
      price: 'Free',
      features: ['Basic tracking', 'Community access', 'Limited library'],
      buttonText: 'Get Started',
      featured: false,
    },
    {
      name: 'Pro',
      price: '$9.99',
      priceTerm: '/ month',
      features: ['AI guidance', 'Unlimited library', 'Advanced analytics', 'Rewards'],
      buttonText: 'Start 14-Day Free Trial',
      featured: true,
    },
    {
      name: 'Team',
      price: 'Contact',
      features: ['Team dashboards', 'Corporate wellness', 'Priority support'],
      buttonText: 'Contact Sales',
      featured: false,
    },
  ]

  return (
    <section id="pricing" className="py-16 md:py-20 bg-gradient-to-b from-neutral-950 to-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">Choose your edge</h2>
          <p className="mt-3 text-white/70 max-w-2xl mx-auto">
            Start free. Upgrade when ready—no commitment needed.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan) => (
            <div key={plan.name}
                 className={[
                   'rounded-2xl p-8 flex flex-col transition',
                   plan.featured
                     ? 'bg-gradient-to-br from-rose-500/20 via-white/5 to-cyan-400/20 border border-white/20 shadow-[0_20px_70px_rgba(56,189,248,0.25)]'
                     : 'bg-white/5 border border-white/10'
                 ].join(' ')}>
              <h3 className={`text-2xl font-bold ${plan.featured ? 'text-white' : 'text-white'}`}>{plan.name}</h3>
              <div className="mt-4 mb-6">
                <span className={`text-4xl font-extrabold text-white`}>{plan.price}</span>
                {plan.priceTerm && <span className="text-base font-medium text-white/60">{plan.priceTerm}</span>}
              </div>
              <ul className="space-y-3 mb-8 flex-grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start text-white/80">
                    <CheckIcon className={`flex-shrink-0 w-5 h-5 mt-0.5 mr-2 ${plan.featured ? 'text-cyan-300' : 'text-rose-300'}`} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/signup"
                className={[
                  'w-full text-center block px-5 py-3 rounded-full font-semibold transition-transform duration-300',
                  plan.featured
                    ? 'text-black bg-gradient-to-r from-rose-500 to-cyan-400 hover:scale-[1.02]'
                    : 'text-white/90 border border-white/20 hover:bg-white/10'
                ].join(' ')}
              >
                {plan.buttonText}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* CTA */
const CallToAction = () => (
  <section className="bg-black">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-2xl my-16 p-10 text-center text-white border border-white/10 bg-gradient-to-r from-rose-500/20 via-white/5 to-cyan-400/20 backdrop-blur-md">
        <div className="absolute -inset-x-20 -bottom-24 h-64 bg-[radial-gradient(ellipse_at_bottom,rgba(255,107,107,0.3),transparent_60%)] pointer-events-none" />
        <h2 className="text-3xl md:text-4xl font-extrabold mb-3">Ready to Start Your Journey?</h2>
        <p className="text-white/80 mb-6 max-w-2xl mx-auto">
          Thousands are training with AlphaFit. Join now and level up.
        </p>
        <Link
          to="/signup"
          className="inline-block px-8 py-3 rounded-full text-black font-semibold bg-gradient-to-r from-rose-500 to-cyan-400 hover:from-rose-400 hover:to-cyan-300 transition shadow-[0_10px_40px_rgba(255,107,107,0.25)]"
        >
          Sign Up for Free
        </Link>
      </div>
    </div>
  </section>
)

/* Footer: minimal dark */
const Footer = () => (
  <footer className="bg-black border-t border-white/10">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-center gap-2 text-white">
        <span className="inline-grid place-items-center h-8 w-8 rounded-lg bg-gradient-to-br from-rose-500 to-cyan-400">
          <DumbbellIcon className="w-4 h-4 text-white/90" />
        </span>
        <span className="font-semibold">AlphaFit</span>
      </div>
      <p className="text-center text-white/50 text-sm mt-4">
        © {new Date().getFullYear()} AlphaFit. All rights reserved.
      </p>
    </div>
  </footer>
)

export default function App() {
  return (
    <div className="bg-black text-white antialiased">
      <Header />
      <main>
        <Hero />
        <Features />
        <Testimonials />
        <Pricing />
        <CallToAction />
      </main>
      <Footer />
    </div>
  )
}



