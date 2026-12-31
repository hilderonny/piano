# 0019 – Details of the microphone test

- **Status:** assumption
- **Date:** 2026-12-31

## Context
Plan M1 and its mockups leave some behaviour open.

## Decision
- The keys always show two octaves from middle C. Tones outside are shown moved by octaves, with the hint „Klingt 1 Oktave tiefer“.
- The last note stays visible until the next one; „Zuletzt gehört“ keeps five notes.
- The same key counts again when the level jumps to twice its value within 120 ms.
- „sicher erkannt“ means a clarity of at least 0.95; below 0.85 nothing is shown.
- If the microphone fails without being blocked, a page „Das Mikrofon startet nicht“ advises closing Safari (WebKit bug 319706).
- The screen stays on while the app listens.
- The treble clef is an own drawing, because phones may lack a music font.

## Rationale
Smallest behaviour that makes octave errors and missed tones visible during the test on the real phone.

## Alternatives
- Keys that scroll to the played octave: more to build and harder to read.
- Fade the note out when the key is released: the phone cannot hear a release reliably.
