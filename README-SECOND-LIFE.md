# Second Life: Blood Elf (Flat Vector)

A new 55-second Remotion film for ChatGPT Animation Studio.

## Specifications

- Duration: 55 seconds
- Frame rate: 30 fps
- Frames: 1,650
- Composition: 1080 × 1350 (4:5)
- Visual style: original Flat Vector treatment
- Storyboard: six beats
- Narration: the supplied Indonesian script is preserved in `src/films/second-life-story.ts` and displayed as timed subtitles.

The project template's Remotion films are silent by default. This delta does not contain a synthesized voice-over audio file. The narration text and subtitles are included; a voice track can be generated and mixed as a separate step.

## Files

Copy these paths into the root of the existing repository, preserving the directory structure:

- `src/films/second-life-story.ts` — story timeline, six beats, and narration text.
- `src/films/second-life-shapes.tsx` — reusable SVG character and environment shapes.
- `src/films/second-life-flat-vector.tsx` — Flat Vector scene composition and animation.
- `src/films/index.ts` — registers the new film.

No file under `src/styles/` or `src/catalog.ts` is changed. The 39 built-in styles remain untouched.

## Render commands

Run from the Animation Studio repository root after dependencies are installed:

```bash
npm install
npm run check
npm run render -- second-life-blood-elf-flat-vector --frames
npm run render -- second-life-blood-elf-flat-vector
npm run render -- second-life-blood-elf-flat-vector --final
```

The final render uses the repository's existing `--final` setting (2160 × 2700 output).
