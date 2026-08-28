// components/MainContent.jsx
import './MainContent.scss';

const DashboardPage = () => <div><h3>Dashboard Overview</h3><p>Welcome back.</p></div>;
const ProjectsPage = () => <div><h3>Your Projects</h3><p>Manage tasks here.</p></div>;
const AnalyticsPage = () => <div><h3>Analytics</h3><p>View metrics.</p></div>;
const BillingPage = () => <div><h3>Billing</h3><p>Manage invoices.</p></div>;
const SettingsPage = () => <div><h3>Settings</h3><p>Configure preferences.</p></div>;

// Map the string keys directly to their components
const pages = {
  Dashboard: <DashboardPage />,
  Projects: <ProjectsPage />,
  Analytics: <AnalyticsPage />,
  Billing: <BillingPage />,
  Settings: <SettingsPage />
};

const MainContent = ({ activeMenu }) => {
  return (
    <main className="main-content">
      <header className="main-header">
        <h1>{activeMenu}</h1>
      </header>
      <div className="content-area">
        {pages[activeMenu] || <DashboardPage />}
      </div>
    </main>
  );
};

export default MainContent;