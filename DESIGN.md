---
version: 1.0
name: Software-Engineering-Studio-Claude-x-Apple
description: >-
  Editorial exam-prep web application for Software Engineering (Computer Science).
  Visual identity derives directly from Claude's warm cream canvas (#faf9f5),
  terracotta coral primary accent (#cc785c), serif-plus-humanist-sans editorial
  typography, and dark product chrome (#181715). Motion language, frosted glass
  navigation, segmented pill physics, and tactile scale micro-interactions derive
  from Apple's Human Interface & web design system.
---

# DESIGN.md — Claude Visual × Apple Motion

## 1. Visual Theme & Atmosphere

- **Canvas Foundation (Claude):** Warm tinted cream (`#faf9f5`), never pure white or cool gray. Layered with soft cream (`#f5f0e8`), card cream (`#efe9de`), and strong cream (`#e8e0d2`).
- **Dark Chrome Counterpoint (Claude):** Deep charcoal-espresso (`#181715`), elevated dark (`#252320`), and code dark (`#1f1e1b`) for schema tables, exam control decks, shortcut legend, and footer.
- **Brand Voltage (Claude):** Terracotta coral (`#cc785c`) reserved strictly for primary CTAs, active progress strokes, active selection accents, and high-priority highlights. Active press darkens to `#a9583e`.
- **Interactive Physics (Apple):** Frosted translucent sticky navigation (`backdrop-filter: saturate(180%) blur(20px)`), sliding segmented pill controls with spring-interpolated geometry, directional card transitions, tactile `scale(0.96)` button presses, and whisper-quiet hairlines (`1px solid #e6dfd8`).

## 2. Color Palette & Roles

| Role | Token | Hex | Usage |
| :--- | :--- | :--- | :--- |
| Brand Coral | `--color-primary` | `#cc785c` | Primary CTA, focus border, progress fill |
| Brand Coral Active | `--color-primary-active` | `#a9583e` | Pressed primary CTA |
| Canvas | `--color-canvas` | `#faf9f5` | Page floor |
| Surface Soft | `--color-surface-soft` | `#f5f0e8` | Secondary panels, option idle fill |
| Surface Card | `--color-surface-card` | `#efe9de` | Editorial cards, stat tiles, badges |
| Surface Cream Strong | `--color-surface-strong` | `#e8e0d2` | Segmented track, selected pill fill |
| Surface Dark | `--color-surface-dark` | `#181715` | Schema code windows, dark showcase cards, footer |
| Surface Dark Elevated | `--color-surface-dark-elev` | `#252320` | Interactive controls on dark surfaces |
| Hairline | `--color-hairline` | `#e6dfd8` | 1px card & input borders |
| Hairline Soft | `--color-hairline-soft` | `#ebe6df` | Internal row dividers |
| Ink | `--color-ink` | `#141413` | Display headlines, primary labels |
| Body Strong | `--color-body-strong` | `#252523` | Question stems, key phrases |
| Body | `--color-body` | `#3d3d3a` | Running text, option text |
| Muted | `--color-muted` | `#6c6a64` | Subtitles, metadata, counts |
| Muted Soft | `--color-muted-soft` | `#8e8b82` | Captions, shortcuts |
| Success | `--color-success` | `#2f7d44` / `#5db872` | Correct answer text (AA) & indicator dot |
| Warning / Amber | `--color-accent-amber` | `#e8a55a` | Review / fuzzy mastery / bookmark accent |
| Teal | `--color-accent-teal` | `#5db8a6` | Active session status & diagram accents |
| Error | `--color-error` | `#c64545` | Wrong answer feedback & shake border |

## 3. Typography Rules

- **Display Serif (Claude Editorial):** `"Newsreader", "Cormorant Garamond", "Noto Serif SC", "Songti SC", Georgia, serif` at **weight 400** (never bold) with tight negative letter-spacing (`-0.02em` to `-0.03em`).
- **UI & Body Sans (Humanist):** `"Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif` at weights `400` and `500` (with `600` reserved sparingly for Apple-style small badges/metrics).
- **Monospace:** `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` for SQL types, formulas, question indices, and keycap hints.

## 4. Motion System (Apple Physics)

- **Spring Curve:** `--ease-spring: linear(0, 0.009, 0.035 2.1%, 0.141, 0.281 6.7%, 0.723 12.9%, 0.938 16.7%, 1.017, 1.077, 1.121, 1.149 24.3%, 1.159, 1.163, 1.161, 1.154 29.9%, 1.129 32.8%, 1.051 39.6%, 1.017 43.1%, 0.991, 0.977 51%, 0.974 53.8%, 0.975 57.1%, 0.997 69.8%, 1.003 76.9%, 1.004 83.8%, 1)` paired with `--ease-apple: cubic-bezier(0.22, 1, 0.36, 1)` for damped transitions.
- **Tactile Press:** Interactive controls compress smoothly (`transform: scale(0.96)`) on `:active` and release with spring bounce.
- **Sliding Segmented Indicator:** Navigation tabs and view switches animate an underlying pill thumb via `translate3d` + `width` transition so tabs glide continuously.
- **Directional Question Stage:** Next/Previous transitions enter from the directional offset (`±26px`) with subtle scale (`0.985 → 1`) and cross-opacity.
- **Smooth Accordion Morph:** Reference answers and feedback drawers expand via CSS grid row interpolation (`0fr → 1fr`) to eliminate sudden jumps.
- **Error Shake & Check Draw:** Incorrect submissions play an Apple-style damped horizontal shake; correct submissions animate an SVG checkmark stroke.
- **Accessibility:** Honors `@media (prefers-reduced-motion: reduce)` globally.

## 5. Layout & Responsive Rules

- Max content width: `1160px` centered; focused quiz reading column capped at `780px` for comfortable reading cadence.
- Sticky 60px frosted top bar (`rgba(250, 249, 245, 0.82)` + `blur(20px) saturate(180%)`).
- Breakpoints: `< 720px` (mobile single-column, compact segmented bar), `720–1024px` (tablet 2-up grids), `> 1024px` (desktop 3-up / 5-up chapter grid).
