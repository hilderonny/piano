# 0015 – Microphone test comes before the game

- **Status:** accepted
- **Date:** 2026-12-31

## Context
Safari may filter microphone sound like speech; nobody has tried recognition on the owner's phone and keyboard yet.

## Decision
M1 is only a page that shows the played note. The owner tries it on the iPhone before the game is planned. The game starts with single notes C to G and compares them with the expected note.

## Rationale
The biggest risk is checked first. Confirming an expected note is easier than free transcription.

## Alternatives
- Build the lessons first: work is lost if recognition fails.
- Chords from the start: much harder to recognise.
