import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  X, 
  User, 
  Building2, 
  Calendar, 
  Stethoscope, 
  FileText, 
  ShieldCheck, 
  Clock, 
  Phone, 
  CheckCircle2,
  Package,
  Activity,
  BedDouble,
  HeartPulse,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Badge } from '../common/Badge';
import './PatientDetailModal.css';

export const PatientDetailModal = ({ patient, onClose }) => {
  // Lock background page scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!patient) return null;

  const getPriorityVariant = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'critical': return 'red';
      case 'urgent': return 'amber';
      case 'high': return 'purple';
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

  const initials = patient.name ? patient.name.split(' ').map(n => n[0]).join('') : 'P';

  const modalContent = (
    <div className="patient-modal-overlay" onClick={onClose}>
      <div className="patient-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* 1. STICKY PATIENT HEADER */}
        <div className="patient-modal-header">
          <div className="modal-header-left">
            <div className="patient-avatar-box font-display">
              <span>{initials}</span>
            </div>
            
            <div className="patient-identity-block">
              <div className="patient-name-row">
                <h2 className="modal-patient-name font-display">{patient.name}</h2>
                <span className="modal-patient-id font-mono">{patient.id}</span>
              </div>
              <p className="modal-patient-demographics font-mono">
                {patient.age} yrs &bull; {patient.gender} &bull; Blood Group: <strong className="text-teal">{patient.bloodType || 'A Positive (A+)'}</strong>
              </p>
            </div>
          </div>

          <div className="modal-header-actions">
            <Badge variant={getPriorityVariant(patient.priority)} size="sm">
              {patient.priority} Priority
            </Badge>
            <Badge variant={getStatusVariant(patient.workflowStatus)} size="sm" dot>
              {patient.workflowStatus}
            </Badge>
            <button className="modal-close-btn" onClick={onClose} aria-label="Close patient record">
              <X size={18} />
            </button>
          </div>
        </div>

        {/* 2. CURRENT STAGE STATUS STRIP */}
        <div className="patient-stage-strip font-mono">
          <div className="stage-strip-left">
            <Activity size={16} className="text-cyan flex-shrink-0" />
            <div className="stage-text-group">
              <span className="stage-kicker">CURRENT STAGE</span>
              <strong className="stage-title font-display">{patient.currentStage || 'Pre-Op Holding Core'}</strong>
            </div>
          </div>
          <div className="stage-strip-right font-mono">
            <span className="stage-next-step">
              Awaiting Dispatch to <strong className="text-cyan">{patient.assignedOT || 'OT-02'}</strong>
            </span>
          </div>
        </div>

        {/* 3. SCROLLABLE CONTENT BODY (2-COLUMN LAYOUT) */}
        <div className="patient-modal-body">
          {/* LEFT COLUMN */}
          <div className="modal-column">
            {/* Card 1: Admission & Location */}
            <div className="modal-section-card">
              <div className="card-header-row">
                <BedDouble size={16} className="text-indigo flex-shrink-0" />
                <h3 className="card-section-title font-display">Admission & Location</h3>
              </div>
              <div className="info-grid-2col font-mono">
                <div className="info-field">
                  <span className="info-label">REGISTRATION NO.</span>
                  <span className="info-val">{patient.registrationNo || 'REG-882910'}</span>
                </div>
                <div className="info-field">
                  <span className="info-label">ADMISSION DATE</span>
                  <span className="info-val">{patient.admissionDate || '2026-08-11'}</span>
                </div>
                <div className="info-field">
                  <span className="info-label">DEPARTMENT</span>
                  <span className="info-val text-cyan font-bold">{patient.department || 'Surgery'}</span>
                </div>
                <div className="info-field">
                  <span className="info-label">WARD & ROOM</span>
                  <span className="info-val">{patient.room || 'Ward 4B • Room 412'}</span>
                </div>
                <div className="info-field">
                  <span className="info-label">BED LOCATION</span>
                  <span className="info-val text-teal font-bold">{patient.bed || 'Bed 02'}</span>
                </div>
                <div className="info-field">
                  <span className="info-label">ADMISSION TYPE</span>
                  <span className="info-val">{patient.admissionType || 'Elective Surgical Inpatient'}</span>
                </div>
              </div>
            </div>

            {/* Card 2: Diagnosis & Clinical Team */}
            <div className="modal-section-card">
              <div className="card-header-row">
                <Stethoscope size={16} className="text-teal flex-shrink-0" />
                <h3 className="card-section-title font-display">Diagnosis & Clinical Team</h3>
              </div>
              <div className="info-stack font-mono">
                <div className="info-field field-full">
                  <span className="info-label">PRIMARY DIAGNOSIS</span>
                  <span className="info-val text-highlight font-bold">{patient.diagnosis}</span>
                </div>
                <div className="info-field field-full">
                  <span className="info-label">ATTENDING CONSULTANT</span>
                  <span className="info-val text-cyan font-bold">{patient.consultant}</span>
                  <span className="info-subtext">{patient.consultantTitle || 'Chief of General & Laparoscopic Surgery'}</span>
                </div>
                <div className="info-field field-full">
                  <span className="info-label">ATTENDING NURSE</span>
                  <span className="info-val">{patient.attendingNurse || 'Nurse Sup. H. Jenkins, RN'}</span>
                </div>
                <div className="info-field field-full">
                  <span className="info-label">MEDICAL HISTORY & NOTES</span>
                  <p className="info-notes-text">
                    {patient.medicalHistory || 'No major drug allergies. Pre-op vitals stable (BP 120/80, HR 72, SpO2 99%). Consent verified.'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="modal-column">
            {/* Card 3: Pre-Op Clearance */}
            <div className="modal-section-card">
              <div className="card-header-row">
                <ShieldCheck size={16} className="text-teal flex-shrink-0" />
                <h3 className="card-section-title font-display">Pre-Op Clearance</h3>
              </div>
              <div className="clearance-rows-container font-mono">
                <div className="clearance-row">
                  <div className="clearance-row-left">
                    <CheckCircle2 size={16} className="text-teal flex-shrink-0" />
                    <span className="clearance-item-name">Surgical Consent Form Signed</span>
                  </div>
                  <Badge variant="teal" size="xs">VERIFIED</Badge>
                </div>

                <div className="clearance-row">
                  <div className="clearance-row-left">
                    <CheckCircle2 size={16} className="text-teal flex-shrink-0" />
                    <span className="clearance-item-name">Anesthesia Clearance Signed</span>
                  </div>
                  <Badge variant="teal" size="xs">CLEARED</Badge>
                </div>

                <div className="clearance-row">
                  <div className="clearance-row-left">
                    <CheckCircle2 size={16} className="text-teal flex-shrink-0" />
                    <span className="clearance-item-name">Pre-Op Lab & Coagulation Panel</span>
                  </div>
                  <Badge variant="teal" size="xs">PASSED</Badge>
                </div>

                <div className="clearance-row">
                  <div className="clearance-row-left">
                    <CheckCircle2 size={16} className="text-blue flex-shrink-0" />
                    <span className="clearance-item-name">EHR Pre-Flight Gate Checklist</span>
                  </div>
                  <Badge variant="blue" size="xs">READY FOR OT</Badge>
                </div>
              </div>
            </div>

            {/* Card 4: Contact & Insurance */}
            <div className="modal-section-card">
              <div className="card-header-row">
                <FileText size={16} className="text-blue flex-shrink-0" />
                <h3 className="card-section-title font-display">Contact & Insurance</h3>
              </div>
              <div className="info-grid-2col font-mono">
                <div className="info-field">
                  <span className="info-label">INSURANCE PROVIDER</span>
                  <span className="info-val font-bold">{patient.insuranceProvider || 'Apex Global Health'}</span>
                </div>
                <div className="info-field">
                  <span className="info-label">POLICY NUMBER</span>
                  <span className="info-val">{patient.insuranceDetails?.policyNumber || 'AGH-99201-X'}</span>
                </div>
                <div className="info-field">
                  <span className="info-label">COVERAGE STATUS</span>
                  <span className="info-val text-teal font-bold">{patient.insuranceDetails?.copayStatus || 'Pre-Approved ($0 Balance)'}</span>
                </div>
                <div className="info-field">
                  <span className="info-label">EMERGENCY CONTACT</span>
                  <span className="info-val">{patient.emergencyContact || 'Michael Rostova (Spouse) • +1 (555) 234-5678'}</span>
                </div>
              </div>
            </div>

            {/* Card 5: Surgical & OT Information */}
            <div className="modal-section-card">
              <div className="card-header-row">
                <Package size={16} className="text-purple flex-shrink-0" />
                <h3 className="card-section-title font-display">Surgical & OT Information</h3>
              </div>
              <div className="info-grid-2col font-mono">
                <div className="info-field">
                  <span className="info-label">OPERATING THEATRE</span>
                  <span className="info-val text-cyan font-bold">{patient.assignedOT || 'OT-02'}</span>
                </div>
                <div className="info-field">
                  <span className="info-label">PROCEDURE</span>
                  <span className="info-val font-bold">{patient.procedure}</span>
                </div>
                <div className="info-field">
                  <span className="info-label">SCHEDULED TIME</span>
                  <span className="info-val">{patient.scheduledTime || '11:30 AM'}</span>
                </div>
                <div className="info-field">
                  <span className="info-label">SURGEON</span>
                  <span className="info-val text-cyan">{patient.consultant}</span>
                </div>
                <div className="info-field">
                  <span className="info-label">SURGICAL STATUS</span>
                  <span className="info-val text-teal font-bold">{patient.workflowStatus || 'Pre-Op'}</span>
                </div>
                <div className="info-field">
                  <span className="info-label">PATIENT DESTINATION</span>
                  <span className="info-val text-cyan font-bold">{patient.assignedOT || 'OT-02'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4. STICKY SLIM FOOTER */}
        <div className="patient-modal-footer font-mono">
          <div className="footer-left">
            <span className="footer-system-id">System Synchro ID: <strong>{patient.id}</strong></span>
            <span className="footer-sep">&bull;</span>
            <span className="footer-sub">Registered in Main Pavilion EMR</span>
          </div>

          <button className="modal-done-btn font-mono" onClick={onClose}>
            Close Patient Record
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};
