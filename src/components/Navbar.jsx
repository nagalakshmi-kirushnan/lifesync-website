import lifeSyncLogo from '../assets/lifesync-logo.svg';

const navItems = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'goals', label: 'Goals' },
  { id: 'chat', label: 'Chat' },
  { id: 'jobs', label: 'Job Tracker' },
];

function Navbar({ activePage, onNavigate, onLogout }) {
  return (
    <header className="navbar">
      <button
        className="brand"
        type="button"
        onClick={() => onNavigate('dashboard')}
        aria-label="Open LifeSync dashboard"
      >
        <img className="brand-logo" src={lifeSyncLogo} alt="" />
        <span>LifeSync</span>
      </button>

      <nav className="nav-links" aria-label="Primary navigation">
        {navItems.map((item) => (
          <button
            className={`nav-link ${activePage === item.id ? 'active' : ''}`}
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <button className="logout-link" type="button" onClick={onLogout}>
        Log out
      </button>
    </header>
  );
}

export default Navbar;
