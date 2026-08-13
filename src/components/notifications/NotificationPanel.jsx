import React, { useState } from 'react';
import { 
  Bell, 
  CheckCheck, 
  Check, 
  AlertOctagon, 
  AlertTriangle, 
  Info, 
  X, 
  Clock, 
  ChevronRight
} from 'lucide-react';
import { Badge } from '../common/Badge';
import './NotificationPanel.css';

export const NotificationPanel = ({
  isOpen,
  onClose,
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  onViewAllAlerts,
  onNotificationClick
}) => {
  const [activeFilter, setActiveFilter] = useState('All'); // 'All' | 'Critical' | 'OT' | 'CSSD' | 'Admissions'

  if (!isOpen) return null;

  const unreadCount = notifications.filter(n => !n.isRead).length;

  // Calculate unread counts for filter badges
  const filterCounts = {
    All: notifications.filter(n => !n.isRead).length,
    Critical: notifications.filter(n => n.group === 'Critical' && !n.isRead).length,
    OT: notifications.filter(n => n.department === 'OT' && !n.isRead).length,
    CSSD: notifications.filter(n => n.department === 'CSSD' && !n.isRead).length,
    Admissions: notifications.filter(n => n.department === 'Admissions' && !n.isRead).length,
  };

  // Filter notifications based on active tab
  const filteredNotifications = notifications.filter((item) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Critical') return item.group === 'Critical';
    return item.department === activeFilter;
  });

  // Group filtered notifications by severity
  const criticalList = filteredNotifications.filter(n => n.group === 'Critical');
  const warningList = filteredNotifications.filter(n => n.group === 'Warning' || n.group === 'Attention');
  const infoList = filteredNotifications.filter(n => n.group === 'Info' || n.group === 'Information');

  const filterTabs = [
    { id: 'All', label: 'All', count: filterCounts.All },
    { id: 'Critical', label: 'Critical', count: filterCounts.Critical },
    { id: 'OT', label: 'OT', count: filterCounts.OT },
    { id: 'CSSD', label: 'CSSD', count: filterCounts.CSSD },
    { id: 'Admissions', label: 'Admissions', count: filterCounts.Admissions },
  ];

  return (
    <div className="synchro-notif-panel-popover" onClick={(e) => e.stopPropagation()}>
      {/* 1. STICKY TOP CONTAINER (Header + Filters) */}
      <div className="notif-panel-sticky-top">
        {/* Header */}
        <div className="notif-header">
          <div className="notif-header-left">
            <div className="notif-title-row">
              <h3 className="notif-heading font-display">Notifications</h3>
              {unreadCount > 0 ? (
                <span className="notif-unread-badge font-mono">{unreadCount} Unread</span>
              ) : (
                <span className="notif-allread-badge font-mono">All Caught Up</span>
              )}
            </div>
            <p className="notif-subtext font-mono">Real-time hospital alerts</p>
          </div>

          <div className="notif-header-actions">
            {unreadCount > 0 && (
              <button
                className="btn-mark-all-read font-mono"
                onClick={onMarkAllAsRead}
                type="button"
                title="Mark all notifications as read"
              >
                <CheckCheck size={13} />
                <span>Mark all as read</span>
              </button>
            )}
            <button className="btn-close-notif" onClick={onClose} aria-label="Close notifications">
              <X size={15} />
            </button>
          </div>
        </div>

        {/* Filter Navigation Row */}
        <div className="notif-filter-bar font-mono">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              className={`filter-tab ${activeFilter === tab.id ? 'is-active' : ''}`}
              onClick={() => setActiveFilter(tab.id)}
              type="button"
            >
              <span>{tab.label}</span>
              {tab.count > 0 && <span className="tab-count-badge">{tab.count}</span>}
            </button>
          ))}
        </div>
      </div>

      {/* 2. SCROLLABLE NOTIFICATION LIST */}
      <div className="notif-panel-scroll-body">
        {filteredNotifications.length === 0 ? (
          <div className="notif-empty-state font-mono">
            <Check size={20} className="text-muted" />
            <span>No notifications in this filter</span>
          </div>
        ) : (
          <>
            {/* CRITICAL GROUP */}
            {criticalList.length > 0 && (
              <div className="notif-severity-group">
                <div className="group-label-row font-mono">
                  <span className="group-title critical-text">
                    <AlertOctagon size={12} />
                    <span>CRITICAL</span>
                  </span>
                  <span className="group-hint">Immediate action required</span>
                </div>

                <div className="group-cards-list">
                  {criticalList.map((item) => (
                    <div
                      key={item.id}
                      className={`notif-card card-critical ${!item.isRead ? 'is-unread' : 'is-read'}`}
                      onClick={() => {
                        onNotificationClick(item);
                        if (!item.isRead) onMarkAsRead(item.id);
                      }}
                    >
                      <div className="card-top-bar font-mono">
                        <div className="card-badge-group">
                          {!item.isRead && <span className="unread-dot dot-coral" />}
                          <Badge variant={item.deptPillar || 'red'} size="xs">{item.department}</Badge>
                        </div>
                        <span className="card-time">{item.time}</span>
                      </div>

                      <h4 className="card-title font-display">{item.title}</h4>
                      <p className="card-desc">{item.desc}</p>

                      {!item.isRead && (
                        <div className="card-action-footer">
                          <button
                            className="btn-mark-read font-mono"
                            onClick={(e) => {
                              e.stopPropagation();
                              onMarkAsRead(item.id);
                            }}
                            type="button"
                          >
                            <span>Mark read</span>
                            <Check size={11} />
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* WARNING GROUP */}
            {warningList.length > 0 && (
              <div className="notif-severity-group">
                <div className="group-label-row font-mono">
                  <span className="group-title warning-text">
                    <AlertTriangle size={12} />
                    <span>WARNING</span>
                  </span>
                  <span className="group-hint">Attention required</span>
                </div>

                <div className="group-cards-list">
                  {warningList.map((item) => (
                    <div
                      key={item.id}
                      className={`notif-card card-warning ${!item.isRead ? 'is-unread' : 'is-read'}`}
                      onClick={() => {
                        onNotificationClick(item);
                        if (!item.isRead) onMarkAsRead(item.id);
                      }}
                    >
                      <div className="card-top-bar font-mono">
                        <div className="card-badge-group">
                          {!item.isRead && <span className="unread-dot dot-amber" />}
                          <Badge variant={item.deptPillar || 'amber'} size="xs">{item.department}</Badge>
                        </div>
                        <span className="card-time">{item.time}</span>
                      </div>

                      <h4 className="card-title font-display">{item.title}</h4>
                      <p className="card-desc">{item.desc}</p>

                      {!item.isRead && (
                        <div className="card-action-footer">
                          <button
                            className="btn-mark-read font-mono"
                            onClick={(e) => {
                              e.stopPropagation();
                              onMarkAsRead(item.id);
                            }}
                            type="button"
                          >
                            <span>Mark read</span>
                            <Check size={11} />
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* INFO GROUP */}
            {infoList.length > 0 && (
              <div className="notif-severity-group">
                <div className="group-label-row font-mono">
                  <span className="group-title info-text">
                    <Info size={12} />
                    <span>INFO</span>
                  </span>
                  <span className="group-hint">Recent activity</span>
                </div>

                <div className="group-cards-list">
                  {infoList.map((item) => (
                    <div
                      key={item.id}
                      className={`notif-card card-info ${!item.isRead ? 'is-unread' : 'is-read'}`}
                      onClick={() => {
                        onNotificationClick(item);
                        if (!item.isRead) onMarkAsRead(item.id);
                      }}
                    >
                      <div className="card-top-bar font-mono">
                        <div className="card-badge-group">
                          {!item.isRead && <span className="unread-dot dot-blue" />}
                          <Badge variant={item.deptPillar || 'blue'} size="xs">{item.department}</Badge>
                        </div>
                        <span className="card-time">{item.time}</span>
                      </div>

                      <h4 className="card-title font-display">{item.title}</h4>
                      <p className="card-desc">{item.desc}</p>

                      {!item.isRead && (
                        <div className="card-action-footer">
                          <button
                            className="btn-mark-read font-mono"
                            onClick={(e) => {
                              e.stopPropagation();
                              onMarkAsRead(item.id);
                            }}
                            type="button"
                          >
                            <span>Mark read</span>
                            <Check size={11} />
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* 3. STICKY FOOTER */}
      <div className="notif-panel-sticky-footer">
        <button
          className="btn-view-all-notifs font-mono"
          onClick={() => {
            onViewAllAlerts();
            onClose();
          }}
          type="button"
        >
          <span>View all notifications &rarr;</span>
        </button>
      </div>
    </div>
  );
};
