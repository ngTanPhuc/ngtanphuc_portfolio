---
name: Cyber-Classicalism
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f3'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1b1b1b'
  on-surface-variant: '#454558'
  inverse-surface: '#303030'
  inverse-on-surface: '#f1f1f1'
  outline: '#757589'
  outline-variant: '#c5c4db'
  surface-tint: '#343dff'
  primary: '#0001bb'
  on-primary: '#ffffff'
  primary-container: '#0000ff'
  on-primary-container: '#b3b7ff'
  inverse-primary: '#bec2ff'
  secondary: '#5d5f5f'
  on-secondary: '#ffffff'
  secondary-container: '#dcdddd'
  on-secondary-container: '#5f6161'
  tertiary: '#720001'
  on-tertiary: '#ffffff'
  tertiary-container: '#9d0002'
  on-tertiary-container: '#ffa598'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e0e0ff'
  primary-fixed-dim: '#bec2ff'
  on-primary-fixed: '#00006e'
  on-primary-fixed-variant: '#0000ef'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c7'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#454747'
  tertiary-fixed: '#ffdad5'
  tertiary-fixed-dim: '#ffb4a9'
  on-tertiary-fixed: '#410000'
  on-tertiary-fixed-variant: '#930002'
  background: '#f9f9f9'
  on-background: '#1b1b1b'
  surface-variant: '#e2e2e2'
  electric-blue: '#0000FF'
  paper-white: '#FFFFFF'
  off-white: '#F5F5F5'
  deep-navy: '#000022'
typography:
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: JetBrains Mono
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.1em
  mono-code:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: '1.4'
spacing:
  unit: 4px
  gutter: 24px
  margin-sm: 16px
  margin-md: 40px
  margin-lg: 80px
  container-max: 1280px
---

## Brand & Style

This design system establishes a bridge between ancient philosophy and future technology, a narrative described as "Modernity via Antiquity." It rejects the soft, approachable aesthetics of modern SaaS in favor of a **Cybernetic Brutalist** approach. The brand personality is authoritative, technical, and high-energy—positioning the user as both a scholar and a builder.

The visual style is characterized by:
- **Brutalist Foundations:** Raw grid structures, heavy borders, and intentional "unrefined" layouts that prioritize information density and structural integrity.
- **High-Contrast Interaction:** A binary logic of light and dark, using dramatic color inversions to signal state changes.
- **Digital Artifacting:** Instead of clean gradients and blurs, the system utilizes dithered textures, bitmapped graphics, and "blueprint" style technical diagrams.
- **Philosophical Gravity:** Classical imagery (woodcuts, stone inscriptions) is juxtaposed against raw terminal syntax, signaling that the intelligence within is both ancient and cutting-edge.

## Colors

The color palette is high-saturation and binary, designed to mimic the intensity of early digital displays while maintaining the clarity of printed manuscripts.

- **Electric Blue (#0000FF):** The primary brand color. It represents "the spark of intelligence." Used for interactive elements, primary accents, and high-energy UI components.
- **Pure White / Off-White:** Used for surfaces and backgrounds to provide a "galleria" or "manuscript" feel.
- **Deep Black/Navy:** Used for text and structural borders to provide maximum contrast against the white and blue.

**Interaction Logic:** Interactive states must utilize a **High-Contrast Inversion**. For example, a primary button with a Blue background and White text should invert to a White background with Blue text (or Black) on hover, creating a flickering, digital effect.

## Typography

The system employs a "Hybrid" typographic model that pits humanistic tradition against machine-like precision.

- **Headline Serif (Playfair Display):** Represents "Ancient Wisdom." These should feel like stone inscriptions—elegant, high-contrast, and authoritative. Use oversized scales for hero sections, allowing text to break the grid or overlap dithered imagery.
- **Technical Mono (JetBrains Mono):** Represents "Future Intelligence." Used for all UI labels, navigation elements, body copy, and technical data. It signals that the content is a "document" or "output" rather than just a marketing site.

**Formatting:** All labels and navigation items should be rendered in uppercase Monospace to reinforce the terminal aesthetic. Use numbered headings (e.g., `01`, `02`) to organize content sections.

## Layout & Spacing

The layout philosophy is a **Fixed Brutalist Grid**. Content is housed within visible or heavily implied containers that follow a strict 12-column rhythm.

- **Grid Lines:** Use 1px solid borders (`#000000` or `#0000FF`) to define layout boundaries. Sections should feel "sandboxed" or modular.
- **Margins & Gutters:** Spacing is generous but rigid. Use a 4px baseline unit. Desktop layouts should use large outer margins (80px) to frame the portfolio as a curated exhibit.
- **Mobile Reflow:** On mobile, the 12-column grid collapses to a single column. Horizontal borders become the primary separator between "modules." Overlapping elements (typography over images) should be simplified to a stacked layout for legibility.

## Elevation & Depth

This system rejects ambient shadows and blur-based depth in favor of **Structural Layering** and **Tonal Stacking**.

- **Hard Shadows:** If depth is required, use "block shadows"—solid offsets with 100% opacity and no blur (e.g., `4px 4px 0px #0000FF`). This reinforces the brutalist, physical nature of the UI.
- **Inversion Layers:** Depth is often communicated through color blocks. A black section appearing over a white section creates an immediate, sharp hierarchical shift.
- **Dithered Textures:** Use bitmapped/dithered gradients as backgrounds for specific "active" modules. This provides a tactile, "lo-fi high-tech" feel that suggests depth without using modern transparency effects.
- **Outlines:** Elements are primarily defined by 1px or 2px solid strokes. Interactive elements may increase stroke weight on hover.

## Shapes

The shape language is strictly **Sharp (0px roundedness)**. 

Every UI element—from buttons and input fields to card containers and images—must have 90-degree corners. This evokes the aesthetic of terminal windows, architectural blueprints, and stone-cut blocks. Circular elements are permitted only for specific iconography (e.g., a badge or a seal) to create a visual "stamp" effect against the rigid rectangular grid.

## Components

- **Buttons:** Sharp 1px borders. Primary buttons use an Electric Blue background with White Monospace text. On hover, the button must "invert" (White background, Blue text/border).
- **Input Fields:** Labeled with "Label-caps" above the field. The field is a simple bottom-border or a full box with a "flickering" cursor in Electric Blue.
- **Cards:** Defined by solid 1px borders. No shadows. The card "Header" should be a separate box with a different background color (e.g., Blue header with White body) to create a modular, industrial look.
- **Chips/Labels:** Small, Monospace text boxes with a solid fill. Used for "Tags" or "Metadata" (e.g., [TECH_STACK: REACT]).
- **Lists:** Use technical bullets like `>` or `+` or `01.` instead of standard dots.
- **Interactive Inversions:** Any hover state across the site should feel like a "binary flip." If a piece of text is blue, it becomes white on a blue background block when hovered.
- **Image Treatment:** All images (classical statues, project screenshots) should be processed with a dither filter or bitmapped effect to maintain the "Cyber-Classical" texture.