import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import '../styles/layout.css';

/**
 * Layout: The master wrapper for all protected routes.
 * It keeps the Sidebar fixed on the left and renders pages on the right.
 */
const Layout = () => {
  return (
    <div className="app-container">
      {/* Fixed Sidebar on the left */}
      <aside className="sidebar-wrapper">
        <Sidebar />
      </aside>

      {/* Main Content Area on the right */}
      <main className="main-content">
        <div className="content-container">
          <Outlet /> {/* This renders Dashboard, Profile, etc. */}
        </div>
      </main>
    </div>
  );
};

export default Layout;