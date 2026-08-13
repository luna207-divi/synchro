import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Clock, 
  Calendar, 
  Building2, 
  Filter, 
  Download, 
  RefreshCw, 
  RotateCcw, 
  AlertTriangle, 
  CheckCircle2, 
  Activity, 
  UserCheck, 
  PackageCheck, 
  Percent, 
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Stethoscope,
  Package
} from 'lucide-react';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { useDemo } from '../../context/DemoContext';
import { DEMO_STATS } from '../../data/hospitalData';
import { ActionableInsights } from './ActionableInsights';
import './AnalyticsPage.css';

export const AnalyticsPage = () => {
  const { demoState } = useDemo();
  const [dateRange, setDateRange] = useState('Last 7 Days (Standard)');
  const [theatreFilter, setTheatreFilter] = useState('All Operating Theatres (4)');
  const [procedureFilter, setProcedureFilter] = useState('All Surgical Procedures');
  const [deptFilter, setDeptFilter] = useState('All Departments (Triad)');
  const [searchQuery, setSearchQuery] = useState('');

  // 1. OT Utilization Data
  const otUtilizationData = [
    { suite: 'OT-01', specialty: 'Orthopedics', utilization: 89.2, cases: 28 },
    { suite: 'OT-02', specialty: 'General & Lap', utilization: 81.4, cases: 24 },
    { suite: 'OT-03', specialty: 'Sports Medicine', utilization: 74.6, cases: 19 },
    { suite: 'OT-04', specialty: 'Cardiovascular', utilization: 92.0, cases: 22 }
  ];

  // 2. Delay Analysis Breakdown
  const delayCauses = [
    { name: 'CSSD Instrument Availability', percentage: 38, hoursLost: '42.5 hrs', color: '#0d9488' },
    { name: 'Patient Transfer & Transport', percentage: 24, hoursLost: '26.8 hrs', color: '#2563eb' },
    { name: 'Documentation & Consent', percentage: 18, hoursLost: '20.1 hrs', color: '#7c3aed' },
    { name: 'OT Sanitation & Turnover', percentage: 14, hoursLost: '15.4 hrs', color: '#d97706' },
    { name: 'Other Operational Variances', percentage: 6, hoursLost: '6.7 hrs', color: '#64748b' }
  ];

  // 3. Turnaround Time Over Time (7-Day Trend)
  const turnaroundTrend = [
    { day: 'Mon', minutes: 22 },
    { day: 'Tue', minutes: 24 },
    { day: 'Wed', minutes: 28, isHigh: true },
    { day: 'Thu', minutes: 21 },
    { day: 'Fri', minutes: 20 },
    { day: 'Sat', minutes: 19 },
    { day: 'Sun', minutes: 21 }
  ];

  // 4. Procedure Duration: Scheduled vs Actual
  const procedureDurations = [
    { procedure: 'Total Hip Arthroplasty', scheduled: 120, actual: 105, variance: -15, varianceType: 'faster' },
    { procedure: 'Total Knee Replacement', scheduled: 110, actual: 125, variance: +15, varianceType: 'slower' },
    { procedure: 'ACL Reconstruction', scheduled: 90, actual: 112, variance: +22, varianceType: 'slower' },
    { procedure: 'Laparoscopic Cholecystectomy', scheduled: 75, actual: 78, variance: +3, varianceType: 'slower' },
    { procedure: 'Coronary Artery Bypass', scheduled: 240, actual: 232, variance: -8, varianceType: 'faster' }
  ];

  // 5. Workflow Bottlenecks (Ranked Delay Causes)
  const rankedBottlenecks = [
    { rank: 1, name: 'CSSD Instrument Tray Cooldown Delay', impact: 'Critical' },
    { rank: 2, name: 'OT-03 Turnover Delay', impact: 'High' },
    { rank: 3, name: 'Patient Transport Availability', impact: 'High' },
    { rank: 4, name: 'Documentation & Consent Lag', impact: 'Medium' }
  ];

  // 6. Department Performance
  const departmentMetrics = [
    {
      name: 'ADMISSIONS & PRE-OP',
      pillar: 'blue',
      metrics: [
        { label: 'Pre-op Clearance Rate', value: '96.4%' },
        { label: 'Avg Check-in to Ready', value: '28 mins' },
        { label: 'Transport Punctuality', value: '94.6%' }
      ]
    },
    {
      name: 'OPERATING THEATRES',
      pillar: 'indigo',
      metrics: [
        { label: 'OT Start Punctuality', value: '91.3%' },
        { label: 'Avg Turnover Time', value: '21.4 mins' },
        { label: 'First Case On-Time', value: '88.7%' }
      ]
    },
    {
      name: 'CSSD SERVICES',
      pillar: 'teal',
      metrics: [
        { label: 'Pack Sterilization Rate', value: '98.2%' },
        { label: 'Bio burden Compliance', value: '100%' },
        { label: 'Tray Availability', value: '92.8%' }
      ]
    }
  ];

  return (
    <div className="ot-analytics-page">
      {/* 1. Page Header */}
      <div className="analytics-page-header">
        <div className="analytics-title-group">
          <div className="analytics-title-row">
            <h1 className="analytics-heading font-display">Operational Analytics</h1>
            <Badge variant="blue" size="sm" dot>Live Telemetry</Badge>
          </div>
          <p className="analytics-subtitle">
            Understand where hospital workflow time is being lost.
          </p>
        </div>

        <div className="analytics-header-actions">
          <div className="search-input-wrapper">
            <input 
              type="text" 
              placeholder="Search analytics..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="analytics-search-input font-mono"
            />
          </div>
          <Button size="sm" variant="secondary" icon={RefreshCw} onClick={() => alert('Telemetry refreshed')}>
            Refresh Data
          </Button>
          <Button size="sm" variant="secondary" icon={Download} onClick={() => alert('Exporting analytics CSV report...')}>
            Export Report
          </Button>
          <Button size="sm" variant="secondary" icon={Download} onClick={() => alert('Exporting analytics PDF executive summary...')}>
            Export PDF
          </Button>
        </div>
      </div>

      {/* Demo Scenario Resolved Metric Banner */}
      {demoState.delaysAvoidedCount > 0 && (
        <div className="live-signal-toast toast-cyan toast-inline">
          <Sparkles size={20} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--text-navy-head)' }}>
              ✓ SCENARIO DELAY RESOLVED — OT-02 Lap Cholecystectomy
            </span>
            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--status-cyan-text)', fontWeight: 600 }}>
              Pack Re-assignment CSSD-00428 saved 28 minutes of potential surgical delay
            </span>
          </div>
        </div>
      )}

      {/* 2. Filter Controls Bar */}
      <div className="analytics-filter-bar ot-card">
        <div className="filter-item-col">
          <span className="filter-item-label font-mono">Date Range</span>
          <select 
            value={dateRange} 
            onChange={(e) => setDateRange(e.target.value)}
            className="filter-select-input font-mono"
          >
            <option value="Last 7 Days (Standard)">Last 7 Days (Standard)</option>
            <option value="Today (Live)">Today (Live)</option>
            <option value="Last 30 Days">Last 30 Days</option>
            <option value="Month to Date (Q3)">Month to Date (Q3)</option>
          </select>
        </div>

        <div className="filter-item-col">
          <span className="filter-item-label font-mono">Operating Theatre</span>
          <select 
            value={theatreFilter} 
            onChange={(e) => setTheatreFilter(e.target.value)}
            className="filter-select-input font-mono"
          >
            <option value="All Operating Theatres (4)">All Operating Theatres (4)</option>
            <option value="OT-01">OT-01 (Orthopedics)</option>
            <option value="OT-02">OT-02 (General & Lap)</option>
            <option value="OT-03">OT-03 (Sports Med)</option>
            <option value="OT-04">OT-04 (Cardiovascular)</option>
          </select>
        </div>

        <div className="filter-item-col">
          <span className="filter-item-label font-mono">Procedure Type</span>
          <select 
            value={procedureFilter} 
            onChange={(e) => setProcedureFilter(e.target.value)}
            className="filter-select-input font-mono"
          >
            <option value="All Surgical Procedures">All Surgical Procedures</option>
            <option value="Orthopedics">Orthopedics & Joint</option>
            <option value="General">General & Laparoscopic</option>
            <option value="Sports Med">Sports Medicine & Arthroscopy</option>
            <option value="Cardiovascular">Cardiovascular & Thoracic</option>
          </select>
        </div>

        <div className="filter-item-col">
          <span className="filter-item-label font-mono">Department</span>
          <select 
            value={deptFilter} 
            onChange={(e) => setDeptFilter(e.target.value)}
            className="filter-select-input font-mono"
          >
            <option value="All Departments (Triad)">All Departments (Triad)</option>
            <option value="Admissions">Admissions & Pre-Op</option>
            <option value="Operating Theatres">Operating Theatres</option>
            <option value="CSSD">CSSD Sterilization</option>
          </select>
        </div>
      </div>

      {/* 3. Operational Metrics Highlights Row (4 KPI Cards) */}
      <div className="analytics-kpi-summary-grid font-mono">
        <div className="analytics-kpi-box ot-card border-pillar-indigo">
          <div className="kpi-box-top">
            <span className="kpi-box-label">SURGERIES TODAY</span>
            <Stethoscope size={16} className="text-indigo" />
          </div>
          <div className="kpi-box-val font-display">12 <span className="val-unit">cases</span></div>
          <div className="kpi-box-sub text-muted">
            <span className="text-teal font-bold">8 done</span> · 2 active · <span className="text-red font-bold">2 delayed</span>
          </div>
        </div>

        <div className="analytics-kpi-box ot-card border-pillar-blue">
          <div className="kpi-box-top">
            <span className="kpi-box-label">OT UTILIZATION RATE</span>
            <Percent size={16} className="text-blue" />
          </div>
          <div className="kpi-box-val font-display">75%</div>
          <div className="kpi-progress-bar-wrapper">
            <div className="kpi-progress-fill" style={{ width: '75%' }} />
          </div>
          <div className="kpi-box-sub text-muted">
            6 of 8 suites active · Benchmark 80.0%
          </div>
        </div>

        <div className="analytics-kpi-box ot-card border-pillar-teal">
          <div className="kpi-box-top">
            <span className="kpi-box-label">CSSD PACKS PROCESSED</span>
            <Package size={16} className="text-teal" />
          </div>
          <div className="kpi-box-val font-display">126 <span className="val-unit">trays</span></div>
          <div className="kpi-box-sub text-muted">
            <span className="text-teal font-bold">84 ready</span> · 18 sterilizing · <span className="text-red font-bold">7 exp / 5 quar</span>
          </div>
        </div>

        <div className="analytics-kpi-box ot-card border-pillar-purple">
          <div className="kpi-box-top">
            <span className="kpi-box-label">TURNOVER & WAITING</span>
            <Clock size={16} className="text-purple" />
          </div>
          <div className="kpi-box-val font-display">21.4m</div>
          <div className="kpi-box-sub text-muted">
            Avg wait: <strong>14.2m</strong> · Doc completion: <strong className="text-teal">96.2%</strong>
          </div>
        </div>
      </div>

      {/* 4. Actionable Insights Section */}
      <ActionableInsights />

      {/* 5. Primary Analytics Grid (3 Columns) */}
      <div className="analytics-primary-grid">
        {/* Section 1: OT Utilization */}
        <div className="analytics-card ot-card">
          <div className="analytics-card-header">
            <div className="card-header-left">
              <Percent size={16} className="text-blue" />
              <h3 className="card-heading font-display">OT Utilization</h3>
            </div>
            <span className="card-benchmark-tag font-mono">Benchmark: 80.0% Target</span>
          </div>

          <p className="card-intro-text">Utilization percentage by operating theatre across elective and add-on blocks.</p>

          <div className="utilization-bars-list">
            {otUtilizationData.map((ot) => (
              <div key={ot.suite} className="utilization-item">
                <div className="util-meta-row font-mono">
                  <span className="util-suite font-bold text-primary">{ot.suite} {ot.specialty}</span>
                  <div className="util-val-group">
                    <span className="util-val font-bold">{ot.utilization}%</span>
                    <span className="util-cases text-muted">· {ot.cases} cases</span>
                  </div>
                </div>

                <div className="util-track">
                  <div 
                    className={`util-fill ${ot.utilization >= 85 ? 'fill-teal' : ot.utilization >= 78 ? 'fill-blue' : 'fill-amber'}`}
                    style={{ width: `${ot.utilization}%` }}
                  />
                  <div className="util-benchmark-line" style={{ left: '80%' }} title="Target 80%" />
                </div>
              </div>
            ))}
          </div>

          <div className="util-summary-footer font-mono">
            <div>Hospital Average OT Utilization: <strong>84.3%</strong></div>
            <div className="text-muted">Benchmark: <strong>80.0%</strong></div>
          </div>
        </div>

        {/* Section 2: Delay Analysis */}
        <div className="analytics-card ot-card">
          <div className="analytics-card-header">
            <div className="card-header-left">
              <Clock size={16} className="text-red" />
              <h3 className="card-heading font-display">Delay Analysis</h3>
            </div>
            <span className="card-benchmark-tag font-mono">Total Lost: 111.7 hrs</span>
          </div>

          <p className="card-intro-text">Root-cause distribution of surgical start delays and room turnover latency.</p>

          <div className="composite-delay-bar">
            {delayCauses.map((dc) => (
              <div
                key={dc.name}
                className="composite-segment"
                style={{ width: `${dc.percentage}%`, backgroundColor: dc.color }}
                title={`${dc.name}: ${dc.percentage}% (${dc.hoursLost})`}
              />
            ))}
          </div>

          <div className="delay-causes-legend-list font-mono">
            {delayCauses.map((dc) => (
              <div key={dc.name} className="delay-cause-row">
                <div className="dc-left">
                  <span className="dc-color-dot" style={{ backgroundColor: dc.color }} />
                  <span className="dc-name">{dc.name}</span>
                </div>
                <div className="dc-right">
                  <span className="dc-hours text-muted">{dc.hoursLost}</span>
                  <span className="dc-pct font-bold text-primary">{dc.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Turnaround Time */}
        <div className="analytics-card ot-card">
          <div className="analytics-card-header">
            <div className="card-header-left">
              <RotateCcw size={16} className="text-teal" />
              <h3 className="card-heading font-display">Turnaround Time</h3>
            </div>
            <span className="card-benchmark-tag font-mono">Target: 25.0 mins</span>
          </div>

          <p className="card-intro-text">Average OT turnover duration over time (patient out to next patient in room).</p>

          <div className="turnaround-trend-container">
            <div className="turnaround-chart-svg-wrapper">
              <svg viewBox="0 0 360 140" className="turnaround-svg" preserveAspectRatio="none">
                <line x1="0" y1="55" x2="360" y2="55" stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1" />
                <polyline
                  fill="none"
                  stroke="#0d9488"
                  strokeWidth="2.5"
                  points="20,75 73,65 126,35 180,80 233,88 286,92 340,80"
                />
                {[
                  { cx: 20, cy: 75, val: '22m' },
                  { cx: 73, cy: 65, val: '24m' },
                  { cx: 126, cy: 35, val: '28m', isHigh: true },
                  { cx: 180, cy: 80, val: '21m' },
                  { cx: 233, cy: 88, val: '20m' },
                  { cx: 286, cy: 92, val: '19m' },
                  { cx: 340, cy: 80, val: '21m' }
                ].map((pt, i) => (
                  <g key={i}>
                    <circle cx={pt.cx} cy={pt.cy} r={pt.isHigh ? 5 : 3.5} fill={pt.isHigh ? '#dc2626' : '#0d9488'} />
                    <text x={pt.cx} y={pt.cy - 8} fontSize="10" fontWeight="700" textAnchor="middle" fill={pt.isHigh ? '#dc2626' : '#0f172a'} fontFamily="monospace">{pt.val}</text>
                  </g>
                ))}
              </svg>
            </div>

            <div className="turnaround-days-row font-mono">
              {turnaroundTrend.map((t) => (
                <span key={t.day} className={`day-label ${t.isHigh ? 'text-red font-bold' : ''}`}>{t.day}</span>
              ))}
            </div>
          </div>

          <div className="turnaround-summary font-mono">
            <div>7-Day Average Turnover: <strong>21.4 mins</strong></div>
            <div className="text-muted">Target: <strong>25.0 mins</strong></div>
          </div>
        </div>
      </div>

      {/* 6. Secondary Analytics Grid (3 Columns) */}
      <div className="analytics-secondary-grid">
        {/* Card 1: Procedure Duration */}
        <div className="analytics-card ot-card">
          <div className="analytics-card-header">
            <div className="card-header-left">
              <Activity size={16} className="text-indigo" />
              <h3 className="card-heading font-display">Procedure Duration</h3>
            </div>
            <span className="card-benchmark-tag font-mono">Variance Analysis</span>
          </div>

          <div className="procedure-duration-table-wrapper font-mono">
            <table className="duration-table">
              <thead>
                <tr>
                  <th>Procedure</th>
                  <th style={{ width: '60px' }}>Sched</th>
                  <th style={{ width: '60px' }}>Actual</th>
                  <th style={{ width: '70px', textAlign: 'right' }}>Variance</th>
                </tr>
              </thead>
              <tbody>
                {procedureDurations.map((proc) => (
                  <tr key={proc.procedure}>
                    <td><span className="proc-name">{proc.procedure}</span></td>
                    <td><span className="text-muted">{proc.scheduled}m</span></td>
                    <td><span className="text-primary font-bold">{proc.actual}m</span></td>
                    <td style={{ textAlign: 'right' }}>
                      <span className={`variance-pill pill-${proc.varianceType}`}>
                        {proc.variance > 0 ? `+${proc.variance}m` : `${proc.variance}m`}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Card 2: Workflow Bottlenecks */}
        <div className="analytics-card ot-card">
          <div className="analytics-card-header">
            <div className="card-header-left">
              <AlertTriangle size={16} className="text-amber" />
              <h3 className="card-heading font-display">Workflow Bottlenecks</h3>
            </div>
            <span className="card-benchmark-tag font-mono">Ranked Delay Drivers</span>
          </div>

          <div className="bottlenecks-ranked-list">
            {rankedBottlenecks.map((rb) => (
              <div key={rb.rank} className="ranked-item-row font-mono">
                <div className="rank-num-box font-display">{rb.rank}</div>
                <span className="ranked-name text-primary font-bold">{rb.name}</span>
                <Badge variant={rb.impact === 'Critical' ? 'red' : rb.impact === 'High' ? 'amber' : 'slate'} size="xs">
                  {rb.impact}
                </Badge>
              </div>
            ))}
          </div>
        </div>

        {/* Card 3: Department Performance */}
        <div className="analytics-card ot-card">
          <div className="analytics-card-header">
            <div className="card-header-left">
              <Building2 size={16} className="text-teal" />
              <h3 className="card-heading font-display">Department Performance</h3>
            </div>
            <span className="card-benchmark-tag font-mono">Triad Punctuality</span>
          </div>

          <div className="dept-perf-cards-list">
            {departmentMetrics.map((dm) => (
              <div key={dm.name} className={`dept-scorecard border-pillar-${dm.pillar}`}>
                <div className="dept-scorecard-header">
                  <span className="dept-name font-display">{dm.name}</span>
                </div>

                <div className="dept-kpis-row font-mono">
                  {dm.metrics.map((m, idx) => (
                    <div key={idx} className="dept-kpi-cell">
                      <span className="kpi-cell-label">{m.label}</span>
                      <span className="kpi-cell-val font-bold text-primary">{m.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
