# Icon guideline

How icons are drawn, named and used in the GateTrade Figma file. This is a portfolio document, not an official Gate guideline.

![Menu icon set](images/icon-set.jpg)

## 1. Grid

| Item | Value |
|---|---|
| Frame | 24 × 24 px |
| Safe area | 20 × 20 px, 2 px margin on each side |
| Circular icons | 20 px frame. Coins, compasses, question marks |
| Square icons | 18 px frame. Cards, boxes, calendars |
| Tall icons | 16 × 20 px frame. Books, phones |
| Wide icons | 20 × 16 px frame. Cards, screens |
| Stroke | About 1.8 px, rounded ends |
| Outer corners | 2 to 3 px |

Grid and stroke values were measured from icons on gate.com.

## 2. Colour

| Icon type | Main stroke | Accent |
|---|---|---|
| Interface icon | `text & icon/icon/primary` | None |
| Menu icon | `text & icon/icon/primary` | `text & icon/brand/primary` |
| Logo, coin, social | Brand colours, left unchanged | None |

- A menu icon has one blue detail, placed on the part that explains the function.
- Change colour by choosing another variable. Do not type a colour code.

## 3. Size

- The base size is 24. Sizes in use: 12, 14, 16, 18, 20, 24, 26, 36.
- Scale in proportion. In Figma, press `K`.
- A tappable icon needs an area of at least 44 × 44 px on mobile. Use the Icon button component.

## 4. Naming

| Group | Pattern | Example |
|---|---|---|
| Interface | `icon/<name>` | `icon/search` |
| Menu | `menu/<group>/<name>` | `menu/trade/convert` |
| Social | `social/<name>` | `social/instagram` |
| Coin | `coin/<code>` | `coin/btc` |
| Image | `img/<name>` | |
| Logo | `logo/gate` | |

Names are lowercase and use hyphens.

## 5. Using icons

1. Drag the icon from Assets as an instance. Do not redraw or detach it.
2. In Button, Icon button and Segment item, swap the icon in the Icon property. Do not delete it and paste another one.
3. To replace a drawing, edit the main component. Every instance updates.

## Source

Interface and social icons come from the SVGs on gate.com. Menu icons on gate.com are 72 px images, so they were traced into vectors and curves may differ slightly from the originals.
