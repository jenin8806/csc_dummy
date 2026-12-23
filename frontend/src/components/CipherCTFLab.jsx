import React, { useState } from 'react';
import { KeyRound } from 'lucide-react';

export default function CipherCTFLab({ onShowToast }) {
  const [flagInput, setFlagInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!flagInput.trim()) return;

    setLoading(true);
    setFeedback(null);

    const validFlags = [
      'CSC{u0w3xs_cyb37_17nu}',
      'CSC{c0ll3g3_h4ck3rs_un1t3_2026}',
      'CSC{h0j3kf_plo37_17ah}'
    ];

    try {
      const response = await fetch('/api/ctf/verify-flag', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ flag: flagInput.trim(), handle: 'student_cadet' })
      });

      const data = await response.json();

      if (response.ok && data.correct) {
        setFeedback({
          type: 'success',
          msg: `EXPLOIT CONFIRMED: Token verified. +150 Points awarded to your session.`
        });
        onShowToast('FLAG CAPTURED! +150 Points recorded.', 'success');
      } else {
        setFeedback({
          type: 'error',
          msg: data.message || 'Verification mismatch. Check Hex bytes and ROT13 transposition.'
        });
        onShowToast('INCORRECT FLAG.', 'error');
      }
    } catch (err) {
      if (validFlags.includes(flagInput.trim())) {
        setFeedback({
          type: 'success',
          msg: 'EXPLOIT CONFIRMED: Token verified (+150 Points).'
        });
        onShowToast('FLAG CAPTURED! +150 Points.', 'success');
      } else {
        setFeedback({
          type: 'error',
          msg: 'Verification mismatch. Flag format: CSC{...}'
        });
        onShowToast('INCORRECT FLAG.', 'error');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="challenge-section reveal-on-scroll" id="challenge">
      <div className="section-container">
        <div className="section-header">
          <span className="section-tag">CHALLENGE // 04</span>
          <h2 className="section-title">
            Cryptographic <span style={{ color: 'var(--accent-primary)' }}>Decryption Lab</span>
          </h2>
          <p className="section-subtitle">
            Decrypt the intercepted communication payload below to verify authorization.
          </p>
        </div>

        <div className="challenge-box">
          <div className="challenge-card">
            <div className="challenge-meta">
              <span className="diff-badge">LEVEL: CADET</span>
              <span className="points-badge">+150 PTS</span>
            </div>

            <h3 className="challenge-heading">Mission 0x1: Intercepted Hex-ROT13 Payload</h3>
            <p className="challenge-info">
              Decrypt the hex-encoded string below using Caesar ROT-13 shift to discover the flag format: <code>CSC&#123;...&#125;</code>
            </p>

            <div className="cipher-display-box">
              <div className="cipher-label">ENCRYPTED CIPHERTEXT:</div>
              <div className="cipher-content">
                50 56 46 7b 68 30 6a 33 6b 66 5f 70 6c 6f 33 37 5f 31 37 61 68 7d
              </div>
              <div className="cipher-hint">
                Hint: Hex decoding &rarr; ROT-13 Caesar shift &rarr; Final Flag
              </div>
            </div>

            <form className="challenge-submit-form" onSubmit={handleSubmit}>
              <div className="input-with-icon">
                <KeyRound aria-hidden="true" />
                <input
                  type="text"
                  placeholder="Enter Flag (e.g. CSC{...})"
                  value={flagInput}
                  onChange={(e) => setFlagInput(e.target.value)}
                  autoComplete="off"
                  required
                />
              </div>
              <button type="submit" className="cyber-btn cyber-btn-primary" disabled={loading}>
                <span>{loading ? 'VERIFYING...' : 'VERIFY FLAG'}</span>
              </button>
            </form>

            {feedback && (
              <div
                style={{
                  color: feedback.type === 'success' ? '#10b981' : '#ef4444',
                  background: feedback.type === 'success' ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
                  border: `1px solid ${feedback.type === 'success' ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)'}`,
                  padding: '12px 16px',
                  borderRadius: '6px',
                  fontSize: '13px',
                  fontFamily: 'var(--font-mono)'
                }}
              >
                {feedback.msg}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
