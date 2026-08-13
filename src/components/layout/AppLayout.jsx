import React from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import './AppLayout.css';

/**
 * SYNCHRO App Layout
 * 
 * Grid layout:
 * - Left: Fixed sidebar navigation
 * - Right: Header + scrollable content area
 */
export const AppLayout = ({ 
  children, 
  activeNav, 
  onNavSelect, 
  pageTitle, 
  breadcrumb,
  onAlertClick,
  onOpenSearch,
  onNavigateToLogin
}) => {
  return (
    <div className="synchro-app-layout">
      <Sidebar 
        activeNav={activeNav} 
        onNavSelect={onNavSelect}
        onNavigateToLogin={onNavigateToLogin}
      />
      <div className="synchro-main-area">
        <Header 
          pageTitle={pageTitle}
          breadcrumb={breadcrumb}
          onAlertClick={onAlertClick}
          onOpenSearch={onOpenSearch}
          onNavigateToLogin={onNavigateToLogin}
        />
        <main className="synchro-content">
          <div key={activeNav} className="app-view-container">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
