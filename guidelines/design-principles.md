# Design principles

Rules for every desktop and mobile screen in the GateTrade Figma file. This is a portfolio document, not an official Gate guideline.

Before drawing something new, look for what exists: variable, then text style, then component.

## 1. File structure

| Page | Holds |
|---|---|
| 1. Foundation | Variables, text styles, grids |
| 2. Global Component | Components shared by many pages |
| 3. Local Component | Components used by one page or one menu |
| 4. Icon library | Icons, coins, logos, infographics, banners |
| 5. Dialog System | Dialog, Drawer, Popover |
| Landing Page | Finished screens, built from instances |

## 2. Variables

Colour passes through three tiers. Each tier points only to the one before it.

| Tier | Role | Example |
|---|---|---|
| Primitives | Raw values. Not used on layers | `brand/cta` |
| Semantics | Colour by role, with Light and Dark | `surface/brand/cta` |
| Components | Colour of one component | `button/primary/bg` |

- Price up and down use the `trade` group. Success, error and warning use the `state` group. Do not mix them.
- Switch Light and Dark on the root frame, not layer by layer.
- Spacing scale: 0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 120, 152.

## 3. Type

| Style group | Use |
|---|---|
| `heading/*` | Page titles, section titles, key numbers |
| `body/*` | Content, descriptions, labels, table data |
| `Token/button/*` | Button labels |

Choose by role first, then by size. One sentence is one text layer.

## 4. Grid

| Grid | Columns | Gutter | Margin | Content width |
|---|---|---|---|---|
| `Grid/PC/Standard`, 1440 px | 12 | 24 | 120 | 1200 |
| `Grid/PC/Landing`, 1440 px | 12 | 24 | 152 | 1136 |
| `Grid/Mobile/Standard`, 375 px | 4 | 16 | 24 | 327 |

Blocks start and end on a column edge. Full-width backgrounds, horizontal scrollers and trading pages may leave the grid.

## 5. Components

| Need | Component | Note |
|---|---|---|
| Main or secondary action | Button-solid, Button-outline, Button-ghost | One `Type=Primary` per area |
| Buy, Sell | Button-trade | Do not recolour Button-solid |
| Text entry | Input | One `Type` per form |
| Search | Search field | |
| Switching content | Tab item, Tab text, Segment | One kind per row |
| Filter | Chip | Can be tapped |
| Label | Tag | Read only |

## 6. Variants and states

| Property | Values |
|---|---|
| `Type` | Primary, Dark, Soft, White |
| `Size` | Large 48, Medium 40, Compact 36, Small 28 |
| `State` | Default, Hover, Pressed, Disabled. Input adds Focus, Filled, Error |

- A state changes colour, border or background, never size.
- Hover, Pressed and Disabled colours are a proposal and have not been checked against gate.com.

## 7. Auto layout

1. A frame exists only if it adds a gap, padding, background or direction.
2. Page padding is set once, on the main content frame.
3. Sections are 64 apart. Content inside a section is 24 to 48 apart.
4. Absolute position is only for decoration and overlays.

## 8. Before handoff

- [ ] No typed colour codes. All text has a text style.
- [ ] Gaps and padding are on the spacing scale.
- [ ] Content sits on the grid on desktop and mobile.
- [ ] Buttons, inputs, dropdowns and tabs are instances.
- [ ] No empty blocks, overlapping text or stretched images.
- [ ] Mobile checked at 320 and 430 px.
