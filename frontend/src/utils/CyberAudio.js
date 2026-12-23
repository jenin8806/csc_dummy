/**
 * Web Audio API synthesizer for Cyber Security Club UI Sound Effects
 */

class CyberAudioManager {
  constructor() {
    this.enabled = false;
    this.audioContext = null;
  }

  init() {
    if (!this.audioContext) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        this.audioContext = new AudioContextClass();
      }
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.init();
      this.playTone(880, 'triangle', 0.08);
    }
    return this.enabled;
  }

  playTone(freq = 440, type = 'sine', duration = 0.05, gainValue = 0.08) {
    if (!this.enabled) return;
    try {
      this.init();
      if (this.audioContext && this.audioContext.state === 'suspended') {
        this.audioContext.resume();
      }
      if (!this.audioContext) return;

      const osc = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.audioContext.currentTime);

      gain.gain.setValueAtTime(gainValue, this.audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.audioContext.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.audioContext.destination);

      osc.start();
      osc.stop(this.audioContext.currentTime + duration);
    } catch (e) {
      // Audio autoplay policy fail-safe
    }
  }
}

export const cyberAudio = new CyberAudioManager();
