function AdminSidebar({ tabs, activeTab, onTabChange }) {
  return (
    <aside className="admin-sidebar">
      <p className="admin-sidebar-label">Admin navigation</p>

      <nav className="admin-sidebar-nav">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={
              activeTab === tab.id
                ? "admin-sidebar-button admin-sidebar-button-active"
                : "admin-sidebar-button"
            }
            onClick={() => onTabChange(tab.id)}
          >
            {tab.label}
          </button>
        ))} 
      </nav>
    </aside>
  );
}

export default AdminSidebar;
