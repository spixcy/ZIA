# Sakuga VFX assets

The twelve gallery components are saved here from [finktheartist/sakuga-vfx](https://github.com/finktheartist/sakuga-vfx). They are standalone custom elements; no npm dependencies were added and the current site has not been changed to use them.

## Components

| Component | File | Custom element |
| --- | --- | --- |
| Button | `button/button.js` | `<sakuga-button>` |
| Toggle | `toggle/toggle.js` | `<sakuga-toggle>` |
| Slider | `slider/slider.js` | `<sakuga-slider>` |
| Checkbox | `checkbox/checkbox.js` | `<sakuga-checkbox>` |
| Radio | `radio/radio.js` | `<sakuga-radio>` |
| Text input | `input/input.js` | `<sakuga-input>` |
| Tabs | `tabs/tabs.js` | `<sakuga-tabs>` |
| Progress | `progress/progress.js` | `<sakuga-progress>` |
| Rating | `rating/rating.js` | `<sakuga-rating>` |
| Toast | `toast/toast.js` | `<sakuga-toast>` |
| Tooltip | `tooltip/tooltip.js` | `<sakuga-tooltip>` |

## Use later in this Vite app

These files must be loaded as plain scripts, not imported as ES modules. Copy the component file(s) you want into `public/sakuga-vfx/` (preserving the component filename), then add a script tag in `index.html` before the Vite module entry:

```html
<script src="/sakuga-vfx/button.js" defer></script>
```

Use the custom element in React with a lowercase JSX tag, for example `<sakuga-button>Confirm</sakuga-button>`. Listen to its native `click` or `change` events with `addEventListener` in a ref/effect. The element files contain the shared core internally, so don't load `core.js` separately. Consult the upstream `README.md` and `skills/sakuga-vfx/SKILL.md` here for component properties and event details. The effects honor `prefers-reduced-motion` and can be themed with `--sk-*` CSS variables.

Upstream license is included in `LICENSE`.
