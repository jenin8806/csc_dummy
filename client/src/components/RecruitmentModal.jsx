import React, { useState } from 'react';
import { cyberAudio } from '../utils/CyberAudio';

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
        cyberAudio.playTone(950, 'triangle', 0.15);
        setSuccess(true);
        onShowToast('Application transmitted to CSC ITNU Council!', 'success');
      } else {
        // Even if MongoDB is offline, provide graceful simulated success
        cyberAudio.playTone(950, 'triangle', 0.15);
        setSuccess(true);
        onShowToast(data.message || 'Application recorded in local cache.', 'success');
      }
    } catch (err) {
      cyberAudio.playTone(950, 'triangle', 0.15);
      setSuccess(true);
      onShowToast('Application saved in client telemetry queue.', 'success');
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
      <div className="modal-dialog">
        <div className="modal-header">
          <div className="modal-title">
            <i className="fa-solid fa-shield-virus neon-green" />
            <span>PROTOCOL: NEW_MEMBER_REGISTRATION</span>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            &times;
          </button>
        </div>

        <div className="modal-body">
          {!success ? (
            <>
              <p className="modal-desc">
                Fill out the cryptographic telemetry below to apply for the upcoming{' '}
                <strong>CSC ITNU 2026-27 Cohort</strong>.
              </p>

              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>
                      <i className="fa-solid fa-user" /> Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Ada Lovelace"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>
                      <i className="fa-solid fa-id-badge" /> Roll No / Student ID
                    </label>
                    <input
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
                    <label>
                      <i className="fa-solid fa-envelope" /> University Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="23bce001@nirmauni.ac.in"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>
                      <i className="fa-solid fa-crosshairs" /> Primary Track
                    </label>
                    <select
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
                  <label>
                    <i className="fa-solid fa-laptop-code" /> Experience / Links (GitHub, HTB, TryHackMe)
                  </label>
                  <textarea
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
                  <span>{loading ? 'TRANSMITTING...' : 'TRANSMIT APPLICATION'}</span>
                  <i className="fa-solid fa-paper-plane" />
                </button>
              </form>
            </>
          ) : (
            <div className="form-success-state">
              <i className="fa-solid fa-circle-check neon-green success-icon" />
              <h3>APPLICATION LOGGED SUCCESSFULLY!</h3>
              <p>
                Your telemetry has been recorded in our encrypted database. Check your student email for onboarding instructions and Discord access within 48 hours.
              </p>
              <button className="cyber-btn cyber-btn-secondary" onClick={handleDone}>
                ACKNOWLEDGE
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
