import React from 'react';
import './Navigation.css';

const navItems = [
  { key: 'products', label: 'Products', icon: '🍎', short: 'P' },
  { key: 'details', label: 'Details', icon: '🔍', short: 'D' },
  { key: 'cart', label: 'Cart', icon: '🛒', short: 'C' },
  { key: 'checkout', label: 'Checkout', icon: '💳', short: 'O' },
];



function Navigation({ page, setPage }) {
  // Only two stages: expanded or collapsed, based on window width
  const [collapsed, setCollapsed] = React.useState(window.innerWidth < 600);

  React.useEffect(() => {
    const handleResize = () => setCollapsed(window.innerWidth < 600);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <nav className={`nav-bar${collapsed ? ' collapsed' : ''}`}>
      {navItems.map(item => (
        <button
          key={item.key}
          className={page === item.key ? 'active' : ''}
          onClick={() => setPage(item.key)}
          title={item.label}
        >
          <span className={`nav-emoji${collapsed ? ' centered' : ''}`}>{item.icon}</span>
          {!collapsed && <span className="nav-label"> {item.label}</span>}
        </button>
      ))}
    </nav>
  );
}

export default Navigation;
