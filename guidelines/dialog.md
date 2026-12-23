# Dialog guideline

When to use an overlay in the GateTrade Figma file and how to build one. This is a portfolio document, not an official Gate guideline.

![Dialog and bottom sheet](images/dialog.png)

Use an overlay only when people need to pay attention or act right away. If they can continue without it, keep the content on the page.

## 1. Choose the component

| Component | Use it for | Example |
|---|---|---|
| Dialog | Confirming, a short task, or information to read before continuing | Confirm an order |
| Drawer | Lists or settings, with the page still in view | Settings |
| Popover | Short information or options next to the element that opens it | Menu, contextual help |

Do not use a Dialog for:

- routine success messages: use a toast
- field errors: show the error under the field
- long tasks with several steps: use a page

Do not stack Dialogs.

## 2. Build it in Figma

1. Place an instance of Dialog, Drawer or Popover. Keep it linked to the main component.
2. For Dialog, choose the device:

   | Property | Template |
   |---|---|
   | `device=pc` | Dialog, 480 px wide |
   | `device=mb` | Bottom sheet, 390 px wide |

3. Choose the buttons:

   | Property | Buttons |
   |---|---|
   | `case=primary` | One primary button |
   | `case=second` | Primary and secondary. On desktop the primary is on the right, on mobile it is on top |

4. Set `Title`. Add `Helper` only if it says something the title does not.
5. Put the form, list or image in the `Content` slot. Keep buttons in the Actions area.

## 3. Copy

- The title names the decision: "Confirm order".
- Buttons name the result: "Confirm order", "Delete address", "Cancel". Avoid "OK".
- If an action cannot be undone, say what is affected.

## 4. Behaviour

- Dialog and modal Drawer: dim the page, move focus inside, and keep Tab inside. On close, return focus to the element that opened it.
- Close, Cancel, Escape and a click outside all need a defined result. Ask before discarding unsaved changes.
- Do not put the first focus on a destructive button.
- Long content scrolls, and the main buttons stay within reach.
- Popover does not trap focus and stays attached to its trigger.
