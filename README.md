# Gate Trade

Design token của file Figma GateTrade: màu, chữ, khoảng cách, bo góc và lưới cho giao diện web Gate sau khi đổi thương hiệu. Lấy từ trang Foundation ngày 24/12/2026.

Đây là repo của dự án portfolio, không phải kho mã nguồn chính thức của Gate. Tên và logo Gate thuộc về Gate.

| Tệp | Dùng để |
|---|---|
| `design-tokens/tokens.json` | Nguồn gốc, giữ nguyên tên biến trong Figma. Sửa ở đây. |
| `design-tokens/tokens.css` | Biến CSS, tự sinh từ `tokens.json`. Không sửa tay. |
| `design-tokens/build.mjs` | Sinh lại `tokens.css` và báo lỗi nếu token trỏ sai. |
| [`guidelines/icon.md`](guidelines/icon.md) | Cách vẽ, đặt tên và dùng icon (tiếng Anh). |
| [`guidelines/dialog.md`](guidelines/dialog.md) | Khi nào dùng Dialog, Drawer, Popover và cách dựng (tiếng Anh). |
| [`guidelines/design-principles.md`](guidelines/design-principles.md) | Biến, chữ, lưới, component và auto layout (tiếng Anh). |

## Chọn token nào

Màu chia 3 tầng, tầng sau trỏ về tầng trước:

```
primitives       semantics              components
brand/cta    →   surface/brand/cta  →   button/primary/bg
#0055FF          nền nút chính          nền của Button-solid Primary
```

1. Làm component đã có token riêng (`button`, `input`, `card`, `tab`, `header`, `footer`) thì dùng **components**.
2. Những chỗ khác dùng **semantics** theo vai trò: `surface` là nền, `text & icon` là chữ và icon, `stroke` là viền.
3. Không dùng thẳng **primitives** trên màn hình.
4. Giá tăng, giảm dùng nhóm `trade`. Thành công, lỗi, cảnh báo dùng nhóm `state`. Hai nhóm không dùng lẫn.

```css
@import './design-tokens/tokens.css';

.cta {
  background: var(--gt-button-primary-bg);
  color: var(--gt-button-primary-label);
  padding: var(--gt-gap-margin-12) var(--gt-gap-margin-24);
  border-radius: var(--gt-corner-radius-full);
}
.cta:hover { background: var(--gt-button-primary-bg-hover); }
```

Bộ semantics có hai mode, **Light** (mặc định) và **Dark**. Thêm `data-theme="dark"` vào thẻ `<html>` để đổi. `tokens.css` không kèm font, dự án cần tự nạp Instrument Sans.

## Cập nhật khi Figma đổi

1. Sửa giá trị trong `tokens.json`.
2. Chạy `node design-tokens/build.mjs` (không cần cài gói nào).
3. Sửa bảng dưới đây nếu cần, rồi commit cả ba tệp.

## Semantics (63)

| Token Figma | Biến CSS | Light | Dark |
|---|---|---|---|
| surface/neutral/primary | `--gt-surface-neutral-primary` | `base/white` `#FFFFFF` | `neutral/12` `#070808` |
| surface/neutral/secondary | `--gt-surface-neutral-secondary` | `neutral/1` `#FAFAFA` | `neutral/10` `#131516` |
| surface/neutral/tertiary | `--gt-surface-neutral-tertiary` | `neutral/2` `#F2F3F4` | `neutral/9` `#18191B` |
| surface/neutral/quaternary | `--gt-surface-neutral-quaternary` | `neutral/3` `#DFE0E2` | `neutral/7` `#484B51` |
| surface/neutral/soft | `--gt-surface-neutral-soft` | `neutral/soft` `#F5F6F7` | `neutral/11` `#1F2023` |
| surface/neutral/tile | `--gt-surface-neutral-tile` | `neutral/tile` `#EBECED` | `neutral/8` `#303236` |
| surface/neutral/slate | `--gt-surface-neutral-slate` | `neutral/slate` `#E4E9F1` | `neutral/10` `#131516` |
| surface/neutral/inverse | `--gt-surface-neutral-inverse` | `neutral/12` `#070808` | `base/white` `#FFFFFF` |
| surface/neutral/inverse-secondary | `--gt-surface-neutral-inverse-secondary` | `neutral/9` `#18191B` | `neutral/1` `#FAFAFA` |
| surface/neutral/inverse-tertiary | `--gt-surface-neutral-inverse-tertiary` | `neutral/11` `#1F2023` | `neutral/2` `#F2F3F4` |
| surface/neutral/button | `--gt-surface-neutral-button` | `neutral/8` `#303236` | `base/white` `#FFFFFF` |
| surface/neutral/button-hover | `--gt-surface-neutral-button-hover` | `neutral/7` `#484B51` | như Light |
| surface/neutral/hover | `--gt-surface-neutral-hover` | `neutral/2` `#F2F3F4` | `neutral/11` `#1F2023` |
| surface/fixed/dark | `--gt-surface-fixed-dark` | `neutral/12` `#070808` | như Light |
| surface/fixed/dark-secondary | `--gt-surface-fixed-dark-secondary` | `neutral/10` `#131516` | như Light |
| surface/fixed/dark-tertiary | `--gt-surface-fixed-dark-tertiary` | `neutral/11` `#1F2023` | như Light |
| surface/fixed/white | `--gt-surface-fixed-white` | `base/white` `#FFFFFF` | như Light |
| surface/fixed/white-75 | `--gt-surface-fixed-white-75` | `alpha/white/75` `#FFFFFFBF` | như Light |
| surface/fixed/white-0 | `--gt-surface-fixed-white-0` | `alpha/white/0` `#FFFFFF00` | như Light |
| surface/fixed/overlay | `--gt-surface-fixed-overlay` | `alpha/black/50` `#00000080` | như Light |
| surface/brand/primary | `--gt-surface-brand-primary` | `brand/6` `#0068FF` | `brand/5` `#247CFF` |
| surface/brand/cta | `--gt-surface-brand-cta` | `brand/cta` `#0055FF` | như Light |
| surface/brand/pressed | `--gt-surface-brand-pressed` | `brand/7` `#004FD9` | như Light |
| surface/brand/disabled | `--gt-surface-brand-disabled` | `brand/3` `#7ABDFF` | `brand/10` `#232840` |
| surface/brand/subtle | `--gt-surface-brand-subtle` | `brand/1` `#EBF6FF` | `brand/10` `#232840` |
| surface/brand/tint | `--gt-surface-brand-tint` | `brand/tint` `#E3EDFF` | `brand/10` `#232840` |
| surface/brand/lime | `--gt-surface-brand-lime` | `lime/tag` `#A7F757` | như Light |
| surface/trade/buy | `--gt-surface-trade-buy` | `green-trade/6` `#2BC287` | như Light |
| surface/trade/buy-soft | `--gt-surface-trade-buy-soft` | `green-trade/1` `#EAF9EB` | `green-trade/10` `#092117` |
| surface/trade/sell | `--gt-surface-trade-sell` | `red-trade/6` `#F74B60` | như Light |
| surface/trade/sell-soft | `--gt-surface-trade-sell-soft` | `red-trade/1` `#FEEEED` | `red-trade/10` `#341C1D` |
| surface/state/success | `--gt-surface-state-success` | `green-function/6` `#2BC235` | như Light |
| surface/state/error | `--gt-surface-state-error` | `red-function/6` `#F7594B` | như Light |
| surface/state/warning | `--gt-surface-state-warning` | `orange/6` `#FF9447` | `orange/5` `#FFAE6B` |
| text & icon/neutral/primary | `--gt-text-icon-neutral-primary` | `neutral/12` `#070808` | `base/white` `#FFFFFF` |
| text & icon/neutral/heading | `--gt-text-icon-neutral-heading` | `neutral/ink` `#262933` | `base/white` `#FFFFFF` |
| text & icon/neutral/secondary | `--gt-text-icon-neutral-secondary` | `neutral/6` `#84888C` | `neutral/5` `#A0A3A7` |
| text & icon/neutral/tertiary | `--gt-text-icon-neutral-tertiary` | `neutral/5` `#A0A3A7` | `neutral/6` `#84888C` |
| text & icon/neutral/disabled | `--gt-text-icon-neutral-disabled` | `neutral/4` `#C4C7CA` | `neutral/7` `#484B51` |
| text & icon/neutral/inverse | `--gt-text-icon-neutral-inverse` | `base/white` `#FFFFFF` | `neutral/12` `#070808` |
| text & icon/icon/primary | `--gt-text-icon-icon-primary` | `neutral/8` `#303236` | `base/white` `#FFFFFF` |
| text & icon/icon/secondary | `--gt-text-icon-icon-secondary` | `neutral/7` `#484B51` | `neutral/4` `#C4C7CA` |
| text & icon/icon/tertiary | `--gt-text-icon-icon-tertiary` | `neutral/6` `#84888C` | `neutral/5` `#A0A3A7` |
| text & icon/fixed/white | `--gt-text-icon-fixed-white` | `base/white` `#FFFFFF` | như Light |
| text & icon/fixed/white-54 | `--gt-text-icon-fixed-white-54` | `alpha/white/54` `#FFFFFF8A` | như Light |
| text & icon/fixed/black | `--gt-text-icon-fixed-black` | `base/black` `#000000` | như Light |
| text & icon/fixed/dark | `--gt-text-icon-fixed-dark` | `neutral/12` `#070808` | như Light |
| text & icon/fixed/muted | `--gt-text-icon-fixed-muted` | `neutral/5` `#A0A3A7` | như Light |
| text & icon/fixed/grey | `--gt-text-icon-fixed-grey` | `neutral/6` `#84888C` | như Light |
| text & icon/brand/primary | `--gt-text-icon-brand-primary` | `brand/6` `#0068FF` | `brand/5` `#247CFF` |
| text & icon/brand/cta | `--gt-text-icon-brand-cta` | `brand/cta` `#0055FF` | `brand/5` `#247CFF` |
| text & icon/trade/buy | `--gt-text-icon-trade-buy` | `green-trade/6` `#2BC287` | như Light |
| text & icon/trade/sell | `--gt-text-icon-trade-sell` | `red-trade/6` `#F74B60` | như Light |
| text & icon/state/error | `--gt-text-icon-state-error` | `red-function/6` `#F7594B` | như Light |
| text & icon/state/success | `--gt-text-icon-state-success` | `green-function/6` `#2BC235` | như Light |
| text & icon/state/warning | `--gt-text-icon-state-warning` | `orange/6` `#FF9447` | `orange/5` `#FFAE6B` |
| stroke/neutral/subtle | `--gt-stroke-neutral-subtle` | `neutral/2` `#F2F3F4` | `neutral/11` `#1F2023` |
| stroke/neutral/strong | `--gt-stroke-neutral-strong` | `neutral/3` `#DFE0E2` | `neutral/7` `#484B51` |
| stroke/neutral/black-10 | `--gt-stroke-neutral-black-10` | `alpha/black/10` `#0000001A` | như Light |
| stroke/fixed/dark-divider | `--gt-stroke-fixed-dark-divider` | `neutral/11` `#1F2023` | như Light |
| stroke/fixed/white | `--gt-stroke-fixed-white` | `base/white` `#FFFFFF` | như Light |
| stroke/brand/primary | `--gt-stroke-brand-primary` | `brand/6` `#0068FF` | `brand/5` `#247CFF` |
| stroke/state/error | `--gt-stroke-state-error` | `red-function/6` `#F7594B` | như Light |

## Components (63)

| Token Figma | Biến CSS | Trỏ về |
|---|---|---|
| button/primary/bg | `--gt-button-primary-bg` | `surface/brand/cta` |
| button/primary/label | `--gt-button-primary-label` | `text & icon/fixed/white` |
| button/primary/bg-hover | `--gt-button-primary-bg-hover` | `surface/brand/primary` |
| button/primary/bg-pressed | `--gt-button-primary-bg-pressed` | `surface/brand/pressed` |
| button/dark/bg | `--gt-button-dark-bg` | `surface/neutral/button` |
| button/dark/label | `--gt-button-dark-label` | `text & icon/neutral/inverse` |
| button/dark/bg-hover | `--gt-button-dark-bg-hover` | `surface/neutral/button-hover` |
| button/dark/bg-pressed | `--gt-button-dark-bg-pressed` | `surface/neutral/inverse-tertiary` |
| button/soft/bg | `--gt-button-soft-bg` | `surface/neutral/soft` |
| button/soft/label | `--gt-button-soft-label` | `text & icon/neutral/primary` |
| button/soft/bg-hover | `--gt-button-soft-bg-hover` | `surface/neutral/tile` |
| button/soft/bg-pressed | `--gt-button-soft-bg-pressed` | `surface/neutral/quaternary` |
| button/white/bg | `--gt-button-white-bg` | `surface/fixed/white` |
| button/white/label | `--gt-button-white-label` | `text & icon/fixed/dark` |
| button/white/bg-hover | `--gt-button-white-bg-hover` | `surface/neutral/secondary` |
| button/white/bg-pressed | `--gt-button-white-bg-pressed` | `surface/neutral/tertiary` |
| button/text/label | `--gt-button-text-label` | `text & icon/neutral/primary` |
| button/disabled/bg | `--gt-button-disabled-bg` | `surface/brand/disabled` |
| button/disabled/bg-neutral | `--gt-button-disabled-bg-neutral` | `surface/neutral/tertiary` |
| button/disabled/label | `--gt-button-disabled-label` | `text & icon/neutral/disabled` |
| button/outline/border | `--gt-button-outline-border` | `stroke/neutral/strong` |
| button/outline/border-hover | `--gt-button-outline-border-hover` | `text & icon/neutral/primary` |
| button/ghost/bg-hover | `--gt-button-ghost-bg-hover` | `surface/neutral/hover` |
| button/ghost/bg-pressed | `--gt-button-ghost-bg-pressed` | `surface/neutral/tile` |
| button/buy/bg | `--gt-button-buy-bg` | `surface/trade/buy` |
| button/sell/bg | `--gt-button-sell-bg` | `surface/trade/sell` |
| button/trade/label | `--gt-button-trade-label` | `text & icon/fixed/white` |
| input/bg | `--gt-input-bg` | `surface/neutral/soft` |
| input/bg-outline | `--gt-input-bg-outline` | `surface/neutral/primary` |
| input/border | `--gt-input-border` | `stroke/neutral/strong` |
| input/placeholder | `--gt-input-placeholder` | `text & icon/neutral/tertiary` |
| input/text | `--gt-input-text` | `text & icon/neutral/primary` |
| card/bg | `--gt-card-bg` | `surface/neutral/soft` |
| card/bg-tile | `--gt-card-bg-tile` | `surface/neutral/tile` |
| card/bg-white | `--gt-card-bg-white` | `surface/neutral/primary` |
| card/bg-brand | `--gt-card-bg-brand` | `surface/brand/cta` |
| card/bg-glass | `--gt-card-bg-glass` | `surface/fixed/white-75` |
| card/border | `--gt-card-border` | `stroke/neutral/subtle` |
| card/title | `--gt-card-title` | `text & icon/neutral/primary` |
| card/text | `--gt-card-text` | `text & icon/neutral/secondary` |
| header/bg | `--gt-header-bg` | `surface/fixed/dark` |
| header/label | `--gt-header-label` | `text & icon/fixed/white` |
| header/divider | `--gt-header-divider` | `stroke/fixed/dark-divider` |
| footer/bg | `--gt-footer-bg` | `surface/fixed/dark-secondary` |
| footer/heading | `--gt-footer-heading` | `text & icon/fixed/white` |
| footer/link | `--gt-footer-link` | `text & icon/fixed/muted` |
| footer/divider | `--gt-footer-divider` | `stroke/fixed/dark-divider` |
| footer/select-bg | `--gt-footer-select-bg` | `surface/fixed/dark-tertiary` |
| tab/track | `--gt-tab-track` | `surface/fixed/white` |
| tab/active-bg | `--gt-tab-active-bg` | `surface/fixed/dark` |
| tab/active-label | `--gt-tab-active-label` | `text & icon/fixed/white` |
| tab/inactive-label | `--gt-tab-inactive-label` | `text & icon/fixed/grey` |
| tab/underline | `--gt-tab-underline` | `surface/neutral/inverse` |
| tab/hover-label | `--gt-tab-hover-label` | `text & icon/neutral/heading` |
| tab/disabled-label | `--gt-tab-disabled-label` | `text & icon/neutral/disabled` |
| trade/up | `--gt-trade-up` | `text & icon/trade/buy` |
| trade/down | `--gt-trade-down` | `text & icon/trade/sell` |
| tag/lime-bg | `--gt-tag-lime-bg` | `surface/brand/lime` |
| section/bg | `--gt-section-bg` | `surface/neutral/primary` |
| section/bg-brand | `--gt-section-bg-brand` | `surface/brand/cta` |
| section/bg-slate | `--gt-section-bg-slate` | `surface/neutral/slate` |
| section/title | `--gt-section-title` | `text & icon/neutral/primary` |
| section/text | `--gt-section-text` | `text & icon/neutral/secondary` |

## Primitives (86)

| Dải | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| neutral | `#FAFAFA` | `#F2F3F4` | `#DFE0E2` | `#C4C7CA` | `#A0A3A7` | `#84888C` | `#484B51` | `#303236` | `#18191B` | `#131516` | `#1F2023` | `#070808` |
| brand | `#EBF6FF` | `#A3D4FF` | `#7ABDFF` | `#52A3FF` | `#247CFF` | `#0068FF` | `#004FD9` | `#003CB3` | `#002A8C` | `#232840` |  |  |
| green-trade | `#EAF9EB` | `#C5FAE0` | `#ADEDCE` | `#80E0B5` | `#57D4A0` | `#2BC287` | `#20A174` | `#127A59` | `#08543F` | `#092117` |  |  |
| red-trade | `#FEEEED` | `#FFC7C8` | `#FF9EA3` | `#FF7581` | `#FC5B6F` | `#F74B60` | `#D6364E` | `#B0233D` | `#8A152E` | `#341C1D` |  |  |
| green-function | `#EAF9EB` | `#D5F3D7` | `#AAE7AE` | `#80DA86` | `#55CE5D` | `#2BC235` | `#229B2A` | `#1A7420` | `#0D3A10` | `#072108` |  |  |
| red-function | `#FEEEED` | `#FDDEDB` | `#FCBDB7` | `#FA9B93` | `#F97A6F` | `#F7594B` | `#CB483C` | `#9E372D` | `#5C1D17` | `#2F0C08` |  |  |
| orange | `#FFF4E3` | `#FFECD4` | `#FFDFBD` | `#FFC894` | `#FFAE6B` | `#FF9447` | `#D96F2E` | `#B3511D` | `#8C370F` | `#331405` |  |  |

Các màu đặt tên riêng: `base/white` `#FFFFFF`, `base/black` `#000000`, `neutral/soft` `#F5F6F7`, `neutral/tile` `#EBECED`, `neutral/slate` `#E4E9F1`, `neutral/ink` `#262933`, `brand/cta` `#0055FF`, `brand/tint` `#E3EDFF`, `lime/tag` `#A7F757`, `alpha/white/54` `#FFFFFF8A`, `alpha/white/75` `#FFFFFFBF`, `alpha/white/0` `#FFFFFF00`, `alpha/black/10` `#0000001A`, `alpha/black/50` `#00000080`.

## Chữ (29)

Instrument Sans, độ đậm 400, 500, 600, 700.

| Cỡ | 12 | 14 | 16 | 18 | 20 | 24 | 28 | 32 | 44 | 48 | 84 | 85 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Dòng | 16 | 20 | 22 | 26 | 28 | 32 | 36 | 38 | 54 | 58 | 92 | 96 |

## Kích thước (43)

| Nhóm | Giá trị (px) |
|---|---|
| gap & margin | 0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 120, 152 |
| corner radius | 0, 4, 8, 12, 16, 18, 20, 24, 32, full (999) |
| border | 1, 2 |
| icon size | 16, 20, 24, 28, 32, 36, 42, 52, 56 |
| grid/pc | 12 cột, gutter 24, lề 120, lề trang landing 152 |
| grid/mobile | 4 cột, gutter 16, lề 24 |

## Điểm cần lưu ý trong tệp Figma

- **Font là bản thay thế.** Web Gate dùng font riêng Gate_Sans. File Figma dùng Instrument Sans, nên trang dài hơn web thật một chút.
- **Màu Hover, Pressed và Disabled là đề xuất** trong file, chưa đối chiếu với web thật.
- **`neutral/11` không theo thứ tự đậm nhạt:** `neutral/9` là `#18191B`, `neutral/10` là `#131516`, `neutral/11` là `#1F2023`. Chọn theo semantics thay vì theo số.
- **`button/disabled/bg` lấy `surface/brand/disabled`** (xanh nhạt), còn nút không phải màu thương hiệu dùng `button/disabled/bg-neutral`.
- **Hai cỡ chữ gần trùng nhau:** 84 và 85. Nên gộp lại.
- Mode Dark đã khai báo nhưng chưa có màn hình nào dựng bằng mode này.
