import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  UserCheck, 
  BedDouble, 
  Stethoscope, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Activity,
  Plus,
  RefreshCw,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { DEMO_PATIENTS, DEMO_STATS } from '../../data/hospitalData';
import { PatientDetailModal } from './PatientDetailModal';
import './PatientsPage.css';

export const PatientsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [deptFilter, setDeptFilter] = useState('All Departments');
  const [statusFilter, setStatusFilter] = useState('All Statuses');
  const [selectedPatient, setSelectedPatient] = useState(null);

  // Filter Patients
  const filteredPatients = DEMO_PATIENTS.filter(p => {
    const matchesSearch = 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.diagnosis.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.consultant.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.procedure.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDept = deptFilter === 'All Departments' || p.department.toLowerCase().includes(deptFilter.toLowerCase());
    const matchesStatus = statusFilter === 'All Statuses' || p.workflowStatus.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesDept && matchesStatus;
  });

  const getPriorityVariant = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'critical': return 'red';
      case 'urgent': return 'amber';
      case 'high': return 'indigo';
      default: return 'teal';
    }
  };

  const getStatusVariant = (status) => {
    switch (status?.toLowerCase()) {
      case 'in surgery': return 'indigo';
      case 'ot ready': return 'teal';
      case 'pre-op': return 'amber';
      case 'critical': return 'red';
      case 'discharged today': case 'discharged': return 'blue';
      default: return 'slate';
    }
  };

  return (
    <div className="synchro-patients-page">
      {/* 1. Top Page Header */}
      <div className="patients-page-header">
        <div className="patients-title-group">
          <div className="patients-title-row">
            <h1 className="patients-heading font-display">Patient Registry & Workflow</h1>
            <Badge variant="teal" size="sm" dot>Live Patient Pipeline</Badge>
          </div>
          <p className="patients-subtitle">
            Track patient admissions, pre-flight gate clearance, OT assignment, and post-op discharge.
          </p>
        </div>

        <div className="patients-header-actions">
          <Button size="sm" variant="secondary" icon={RefreshCw} onClick={() => setSearchTerm('')}>
            Reset Filters
          </Button>
          <Button size="sm" variant="primary" icon={Users}>
            Patient Admission Intake
          </Button>
        </div>
      </div>

      {/* 2. Top KPI Row (6 Cards) */}
      <div className="patients-kpi-grid">
        {/* Card 1: Total Patients */}
        <div className="patients-kpi-card ot-card border-pillar-blue">
          <div className="kpi-top">
            <span className="kpi-label font-mono">TOTAL PATIENTS</span>
            <Users size={16} className="text-blue" />
          </div>
          <div className="kpi-val-row">
            <span className="kpi-number font-display">{DEMO_STATS.totalPatients}</span>
            <span className="kpi-subtext font-mono text-muted">Inpatient & Day Surgery</span>
          </div>
        </div>

        {/* Card 2: Admitted */}
        <div className="patients-kpi-card ot-card border-pillar-teal">
          <div className="kpi-top">
            <span className="kpi-label font-mono">ADMITTED</span>
            <UserCheck size={16} className="text-teal" />
          </div>
          <div className="kpi-val-row">
            <span className="kpi-number font-display">{DEMO_STATS.admittedCount}</span>
            <span className="kpi-subtext font-mono text-teal">Ward Allocated</span>
          </div>
        </div>

        {/* Card 3: Pre-Op */}
        <div className="patients-kpi-card ot-card border-pillar-amber">
          <div className="kpi-top">
            <span className="kpi-label font-mono">PRE-OP CLEARED</span>
            <Clock size={16} className="text-amber" />
          </div>
          <div className="kpi-val-row">
            <span className="kpi-number font-display">{DEMO_STATS.preOpCount}</span>
            <span className="kpi-subtext font-mono text-amber">Ready for OT</span>
          </div>
        </div>

        {/* Card 4: In Surgery */}
        <div className="patients-kpi-card ot-card border-pillar-indigo">
          <div className="kpi-top">
            <span className="kpi-label font-mono">IN SURGERY</span>
            <Activity size={16} className="text-indigo" />
          </div>
          <div className="kpi-val-row">
            <span className="kpi-number font-display">{DEMO_STATS.inSurgeryCount}</span>
            <span className="kpi-subtext font-mono text-indigo">Active OT Suites</span>
          </div>
        </div>

        {/* Card 5: Discharged Today */}
        <div className="patients-kpi-card ot-card border-pillar-blue">
          <div className="kpi-top">
            <span className="kpi-label font-mono">DISCHARGED TODAY</span>
            <CheckCircle2 size={16} className="text-blue" />
          </div>
          <div className="kpi-val-row">
            <span className="kpi-number font-display">{DEMO_STATS.dischargedTodayCount}</span>
            <span className="kpi-subtext font-mono text-muted">Post-Op Cleared</span>
          </div>
        </div>

        {/* Card 6: Critical / Attention */}
        <div className="patients-kpi-card ot-card border-pillar-red">
          <div className="kpi-top">
            <span className="kpi-label font-mono">CRITICAL / ATTENTION</span>
            <AlertTriangle size={16} className="text-red" />
          </div>
          <div className="kpi-val-row">
            <span className="kpi-number font-display text-red">{DEMO_STATS.criticalCount}</span>
            <span className="kpi-subtext font-mono text-red font-bold">Priority Triage</span>
          </div>
        </div>
      </div>

      {/* 3. Searchable / Filterable Controls Bar */}
      <div className="patients-filter-bar ot-card">
        <div className="search-input-box">
          <Search size={15} className="search-icon text-muted" />
          <input 
            type="text"
            className="patients-search-field font-mono"
            placeholder="Search by patient ID, name, diagnosis, consultant, procedure..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-select-group">
          <div className="filter-select-col">
            <span className="filter-lbl font-mono">DEPARTMENT</span>
            <select 
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
              className="patients-select-input font-mono"
            >
              <option value="All Departments">All Departments</option>
              <option value="General Surgery">General Surgery</option>
              <option value="Orthopedics">Orthopedics</option>
              <option value="Sports Medicine">Sports Medicine</option>
              <option value="Neurosurgery">Neurosurgery</option>
              <option value="Cardiology">Cardiology</option>
            </select>
          </div>

          <div className="filter-select-col">
            <span className="filter-lbl font-mono">WORKFLOW STATUS</span>
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="patients-select-input font-mono"
            >
              <option value="All Statuses">All Workflow Statuses</option>
              <option value="Pre-Op">Pre-Op</option>
              <option value="In Surgery">In Surgery</option>
              <option value="Admitted">Admitted</option>
              <option value="Critical">Critical</option>
              <option value="Discharged Today">Discharged Today</option>
            </select>
          </div>
        </div>
      </div>

      {/* 4. Patients Registry Table */}
      <div className="patients-table-card ot-card">
        <div className="table-header-bar font-mono">
          <span className="table-title">PATIENT REGISTRY ({filteredPatients.length} DISPLAYED)</span>
          <span className="table-hint">CLICK ANY ROW TO VIEW FULL CLINICAL DETAILS</span>
        </div>

        <div className="table-scroll-wrapper font-mono">
          <table className="patients-data-table">
            <thead>
              <tr>
                <th>PATIENT ID</th>
                <th>NAME</th>
                <th>AGE / GENDER</th>
                <th>DIAGNOSIS</th>
                <th>CONSULTANT DOCTOR</th>
                <th>DEPT</th>
                <th>ROOM & BED</th>
                <th>ADMISSION</th>
                <th>PROCEDURE</th>
                <th>STATUS</th>
                <th>PRIORITY</th>
                <th>INSURANCE PROVIDER</th>
                <th style={{ textAlign: 'right' }}>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.length === 0 ? (
                <tr>
                  <td colSpan="13" className="no-records-cell">
                    No matching patient records found. Try clearing your search query.
                  </td>
                </tr>
              ) : (
                filteredPatients.map((pt) => (
                  <tr 
                    key={pt.id} 
                    className="patient-row-item"
                    onClick={() => setSelectedPatient(pt)}
                  >
                    <td>
                      <span className="patient-id-badge font-bold text-teal">{pt.id}</span>
                    </td>
                    <td>
                      <span className="patient-name font-bold text-primary">{pt.name}</span>
                    </td>
                    <td>
                      <span className="text-secondary">{pt.age}y / {pt.gender[0]}</span>
                    </td>
                    <td>
                      <span className="diagnosis-text text-secondary" title={pt.diagnosis}>{pt.diagnosis}</span>
                    </td>
                    <td>
                      <span className="doctor-name font-bold text-primary">{pt.consultant}</span>
                    </td>
                    <td>
                      <Badge variant="blue" size="xs">{pt.department}</Badge>
                    </td>
                    <td>
                      <span className="text-muted">{pt.room} ({pt.bed})</span>
                    </td>
                    <td>
                      <span className="text-muted">{pt.admissionDate}</span>
                    </td>
                    <td>
                      <span className="procedure-text text-primary font-bold">{pt.procedure}</span>
                    </td>
                    <td>
                      <Badge variant={getStatusVariant(pt.workflowStatus)} size="xs" dot>
                        {pt.workflowStatus}
                      </Badge>
                    </td>
                    <td>
                      <Badge variant={getPriorityVariant(pt.priority)} size="xs">
                        {pt.priority}
                      </Badge>
                    </td>
                    <td>
                      <span className="insurance-text text-muted">{pt.insuranceProvider}</span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button className="row-view-btn font-mono" onClick={(e) => { e.stopPropagation(); setSelectedPatient(pt); }}>
                        View Details <ChevronRight size={12} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 5. Patient Detail Modal */}
      {selectedPatient && (
        <PatientDetailModal
          patient={selectedPatient}
          onClose={() => setSelectedPatient(null)}
        />
      )}
    </div>
  );
};
