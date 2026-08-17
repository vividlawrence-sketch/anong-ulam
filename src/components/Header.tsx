import { NavLink } from 'react-router-dom';
import { BowlLogo, IconBookOpen, IconFridge, IconHeart, IconHome, IconInfo } from './icons';

const navItems = [
  { to: '/', label: 'Home', Icon: IconHome },
  { to: '/recipes', label: 'Recipes', Icon: IconBookOpen },
  { to: '/ref', label: 'Sa Ref?', Icon: IconFridge },
  { to: '/favorites', label: 'Favorites', Icon: IconHeart },
  { to: '/about', label: 'About', Icon: IconInfo },
];

export function Header() {
  return (
    <>
      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b border-mango/20 bg-cream/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
          <NavLink to="/" className="flex items-center gap-2">
            <BowlLogo size={26} className="text-mango-dark" />
            <span className="font-display text-lg font-700 text-ink">Anong Ulam?</span>
          </NavLink>
          <nav className="hidden gap-1 sm:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold transition-colors ${
                    isActive ? 'bg-mango text-white' : 'text-ink-soft hover:bg-mango/10'
                  }`
                }
              >
                <item.Icon size={16} strokeWidth={2} />
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      {/* Bottom nav for mobile */}
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-mango/20 bg-white/95 backdrop-blur-sm sm:hidden">
        <div className="mx-auto flex max-w-3xl items-stretch justify-around px-1 pb-[env(safe-area-inset-bottom)]">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-semibold transition-colors ${
                  isActive ? 'text-mango-dark' : 'text-ink-soft/70'
                }`
              }
            >
              <item.Icon size={20} strokeWidth={1.9} />
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  );
}
