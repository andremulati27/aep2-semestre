const tones = {
  success: { frequency: 740, duration: 0.09 },
  error: { frequency: 220, duration: 0.16 },
  click: { frequency: 520, duration: 0.06 },
};

export function playSystemSound(preferences, type = 'success') {
  if (!preferences?.soundsEnabled || typeof window === 'undefined') {
    return;
  }

  const AudioContext = window.AudioContext || window.webkitAudioContext;

  if (!AudioContext) {
    return;
  }

  const tone = tones[type] ?? tones.success;
  const audioContext = new AudioContext();
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.frequency.value = tone.frequency;
  oscillator.type = 'sine';
  gain.gain.value = 0.04;

  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + tone.duration);
  oscillator.onended = () => audioContext.close();
}
