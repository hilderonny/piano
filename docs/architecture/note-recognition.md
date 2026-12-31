# Note recognition

`microphone.js` → samples → `pitch-detector.js` → pitch and clarity → `note-tracker.js` → played note → `use-listening.js`.

- **Microphone:** opened from a tap, with echo cancellation, noise suppression and gain control off. The analyser is connected silently to the output, because Safari may skip unconnected nodes.
- **Pitch:** McLeod Pitch Method on the newest 4096 samples (about 85 ms), 55–4500 Hz, single tones only. The first peak within 90 % of the highest one wins, which prevents octave errors.
- **Loop:** every 30 ms on animation frames; pauses when the page is hidden.
- **Note start:** the pitch must hold for 60 ms, which hides the key noise.
- **Same key again:** a jump in level within 120 ms marks a stroke; slower swelling is a held tone. It counts as a repeat only after 110 ms, because until then the window still contains the old tone and a new key would look like a repeat.
- **Ringing key:** when the pitch returns to the note before without a rise in level, a held key rings on; it is not reported.
- **Displayed frequency and certainty** come from the clearest measurement of the current note.

Thresholds are constants at the top of each module. `tests/helpers/piano-tone.mjs` makes artificial piano tones, optionally with a speech filter; they are no proof for a real phone.
