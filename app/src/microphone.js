// Microphone access. Audio stays in memory for one analysis window; nothing is stored or sent.
import { WINDOW_SIZE } from './pitch-detector.js';

// Phones tune the microphone for speech; these filters damage piano tones.
const RAW_AUDIO = { echoCancellation: false, noiseSuppression: false, autoGainControl: false };

/**
 * Must be called from a tap, otherwise Safari keeps the AudioContext suspended.
 * @param {() => void} onEnded called when the system takes the microphone away
 */
export async function openMicrophone(onEnded) {
  const context = new AudioContext();
  let stream;
  try {
    const resumed = context.resume();
    stream = await navigator.mediaDevices.getUserMedia({ audio: RAW_AUDIO });
    await resumed;
  } catch (error) {
    stream?.getTracks().forEach((track) => track.stop());
    context.close();
    throw error;
  }
  const [track] = stream.getAudioTracks();
  // Safari has ignored these constraints in getUserMedia; applying them again is harmless.
  await track.applyConstraints(RAW_AUDIO).catch(() => {});
  track.addEventListener('ended', onEnded);

  const analyser = new AnalyserNode(context, { fftSize: WINDOW_SIZE });
  // Safari processes only nodes that reach the output, so connect silently.
  const silence = new GainNode(context, { gain: 0 });
  context.createMediaStreamSource(stream).connect(analyser).connect(silence).connect(context.destination);

  const samples = new Float32Array(WINDOW_SIZE);
  return {
    sampleRate: context.sampleRate,
    read() {
      analyser.getFloatTimeDomainData(samples);
      return samples;
    },
    resume: () => (context.state === 'running' ? undefined : context.resume().catch(() => {})),
    close() {
      track.removeEventListener('ended', onEnded);
      track.stop();
      context.close();
    },
  };
}

/** Safari 26 also reports a crashed audio system as NotAllowedError (WebKit bug 319706). */
export const isBlocked = (error) => error?.name === 'NotAllowedError' && !/AVAudioSession/.test(error.message);
