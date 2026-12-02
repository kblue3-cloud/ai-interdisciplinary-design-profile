# Pattern Pop

Pattern Pop is a small browser-based visual puzzle game about discovering repetition, difference, and connection in a playful geometric world. It uses only HTML, CSS, and JavaScript; all visuals and sounds are generated locally.

## Project files

- `index.html` — accessible game screens and interface structure
- `styles.css` — responsive art direction, shape system, animation, and reduced-motion rules
- `script.js` — puzzle data, rendering, state, interaction, progress, and Web Audio effects
- `week2.html` — expanded six-level Week 2 build
- `week2.css` — responsive styles for the larger grids and longer sequences
- `week2.js` — six-level puzzle data and progressive difficulty logic
- `proposal.html` — seven-section research and design proposal presentation
- `proposal.css` — responsive editorial layout, diagrams, storyboard, and style guide
- `proposal.js` — proposal navigation, local editable-field saving, image preview, and sound demonstrations

## Run locally

Open `index.html` directly in a modern browser. No build step or dependency installation is required.

For a local web server, run one of these commands from the `pattern-pop` directory:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Controls

- Click or tap a shape to select it.
- Use `Tab` to move through controls and `Enter` or `Space` to activate them.
- Press `Escape` during play to return to the opening screen.
- Sound is off by default and can be enabled with the visible sound control.
- Restart resets the current run to Stage One. The Pattern Pop mark returns to the start screen.

## The three acts and six levels

1. **Find the Rhythm** — continue a simple alternating circle/triangle sequence.
2. **Stretch the Rhythm** — recognize a longer AAB repeating phrase.
3. **Break the Pattern** — identify the shape that interrupts an alternating circle/square group.
4. **Follow the Cycle** — find the error inside a repeating circle/triangle/square phrase.
5. **Connect the Grid** — restore two missing shapes in a 3×3 pattern.
6. **Restore the System** — complete three positions in a three-shape 4×4 system.

Incorrect choices provide a gentle wobble and a specific hint; there are no lives, timers, scores, or punitive failure states. The final solved arrangement transitions into a celebratory composition.

## Accessibility and behavior

- Semantic buttons and accessible labels are used for all interactive shapes.
- Correctness is communicated with text, icons, outlines, and animation—not color alone.
- Visible focus states support keyboard navigation.
- Layout adapts to desktop, tablet, and mobile widths.
- `prefers-reduced-motion` removes decorative animation and shortens transitions.
- Sound uses the Web Audio API and remains optional.
