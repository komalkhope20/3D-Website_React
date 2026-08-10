import { ArrowUpRight } from 'lucide-react'

function LogoIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="23" stroke="white" strokeWidth="1.5" opacity="0.3" />
      <path
        d="M16 28C16 28 19 20 24 20C29 20 32 28 32 28"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M16 24C16 24 19 32 24 32C29 32 32 24 32 24"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity="0.5"
      />
      <circle cx="24" cy="16" r="2" fill="white" />
    </svg>
  )
}

export default function Navbar() {
  const links = ['Home', 'Services', 'Work', 'Process', 'Pricing']

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 px-8 lg:px-16 py-3">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <LogoIcon />
          <span className="text-white font-heading italic text-xl hidden sm:inline">Studio</span>
        </div>

        {/* Center nav links - desktop */}
        <div className="hidden md:flex items-center liquid-glass rounded-full px-1.5 py-1">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="px-3 py-2 text-sm font-medium text-foreground/90 font-body hover:text-white transition-colors"
            >
              {link}
            </a>
          ))}
          <button className="bg-white text-black rounded-full px-3.5 py-1.5 text-sm font-medium font-body flex items-center gap-1.5 hover:bg-white/90 transition-colors">
            Get Started
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button className="text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  )
}
