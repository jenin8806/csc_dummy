import React, { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';

export default function RecruitmentModal({ isOpen, onClose, defaultTrack, onShowToast }) {
  const [formData, setFormData] = useState({
    name: '',
    rollNo: '',
    email: '',
    track: defaultTrack || 'web',
    experience: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/recruitment/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSuccess(true);
      } else if (res.status === 503) {
        onShowToast('Applications are temporarily unavailable. Please email csc.nu@nirmauni.ac.in.', 'error');
      } else if (res.status === 409) {
        onShowToast('An application already exists for this student ID or email.', 'error');
      } else {
        onShowToast('Could not submit your application. Please try again.', 'error');
      }
    } catch {
      onShowToast('Could not submit your application. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDone = () => {
    setSuccess(false);
    setFormData({
      name: '',
      rollNo: '',
      email: '',
      track: 'web',
      experience: ''
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="recruitment-title">
        <div className="modal-header">
          <h2 className="modal-title" id="recruitment-title">Join the team</h2>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close application">
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="modal-body">
          {!success ? (
            <>
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="application-name">Full name</label>
                    <input
                      id="application-name"
                      type="text"
                      name="name"
                      placeholder="Ada Lovelace"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="application-roll">Roll number / Student ID</label>
                    <input
                      id="application-roll"
                      type="text"
                      name="rollNo"
                      placeholder="23BCE001"
                      value={formData.rollNo}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="application-email">University email</label>
                    <input
                      id="application-email"
                      type="email"
                      name="email"
                      placeholder="23bce001@nirmauni.ac.in"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="application-track">Primary track</label>
                    <select
                      id="application-track"
                      name="track"
                      value={formData.track}
                      onChange={handleChange}
                      required
                    >
                      <option value="web">Web Application Security & Bug Hunting</option>
                      <option value="crypto">Cryptography & Blockchain Auditing</option>
                      <option value="binary">Binary Exploitation & Reverse Engineering</option>
                      <option value="dfir">Digital Forensics & Blue Team Defense</option>
                      <option value="events">Operations, Design & Community Management</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="application-experience">Experience and links (optional)</label>
                  <textarea
                    id="application-experience"
                    rows="3"
                    name="experience"
                    placeholder="Tell us about your interests, past projects, or why you want to join CSC ITNU..."
                    value={formData.experience}
                    onChange={handleChange}
                  />
                </div>

                <button
                  type="submit"
                  className="cyber-btn cyber-btn-primary full-width"
                  disabled={loading}
                >
                  {loading ? 'Submitting…' : 'Submit application'}
                </button>
              </form>
            </>
          ) : (
            <div className="form-success-state">
              <CheckCircle2 aria-hidden="true" className="success-icon" />
              <h3>Application received</h3>
              <button className="cyber-btn cyber-btn-secondary" onClick={handleDone}>
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
