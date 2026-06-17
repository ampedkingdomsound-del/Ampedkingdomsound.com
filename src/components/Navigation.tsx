import { Link, NavLink } from 'react-router-dom';

const links = [
  { href: '/', label: 'Home' },
  { href: '/ministry', label: 'Ministry' },
  { href: '/services', label: 'Services' },
  { href: '/donate', label: 'Donate' },
  { href: '/contact', label: 'Contact' }
];

function Navigation() {
  return (
    <header className="border-b border-white/10 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="text-lg font-semibold tracking-wide text-primary">
          Amped Kingdom Sound
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              className={({ isActive }) =>
                `text-sm font-medium transition ${isActive ? 'text-primary' : 'text-slate-300 hover:text-white'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navigation;
