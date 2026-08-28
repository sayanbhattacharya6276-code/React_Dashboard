// components/Sidebar.jsx
import './Sidebar.scss';

const Sidebar = ({ activeMenu, setActiveMenu }) => {
  const menuItems = ['Dashboard', 'Projects', 'Analytics', 'Billing', 'Settings'];

  const handleLogout = () => {
    alert('Logging out...');
  };

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <h2>SaaS.io</h2>
      </div>
      
      <nav className="sidebar-nav">
        <ul>
          {menuItems.map((item) => (
            <li className={activeMenu === item ? 'active' : ''} onClick={() => setActiveMenu(item)}>{item}</li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;