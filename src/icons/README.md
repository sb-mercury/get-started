# Font Awesome Pro Icons

Icons are provided by Font Awesome Pro 6.7.2 packages installed from local `.tgz` files in `packages/external/`.

## License

Font Awesome Pro is a commercial product. See `LICENSE.txt` for details.

## Usage

Import icons directly from the appropriate `@fortawesome` package:

```tsx
import {faHome, faChevronDown} from '@fortawesome/pro-regular-svg-icons'
import {faCheck, faPlus} from '@fortawesome/pro-solid-svg-icons'
import {Icon} from '@/components/ui/icon'

<Icon icon={faHome} />
<Icon icon={faChevronDown} size="small" />
```

## Available Packages

| Package | Style | Prefix |
|---------|-------|--------|
| `@fortawesome/pro-regular-svg-icons` | Regular | `far` |
| `@fortawesome/pro-solid-svg-icons` | Solid | `fas` |
| `@fortawesome/pro-light-svg-icons` | Light | `fal` |
| `@fortawesome/pro-duotone-svg-icons` | Duotone | `fad` |
| `@fortawesome/pro-thin-svg-icons` | Thin | `fat` |
| `@fortawesome/free-brands-svg-icons` | Brands | `fab` |

## Adding New Icons

Just import from the right package. No registry or code generation needed.

```tsx
import {faRocket} from '@fortawesome/pro-regular-svg-icons'
```

## When Both Styles Are Needed

Use aliased imports when the same icon is needed in multiple styles:

```tsx
import {faXmark} from '@fortawesome/pro-regular-svg-icons'
import {faXmark as faXmarkSolid} from '@fortawesome/pro-solid-svg-icons'
```

## Files

- `LICENSE.txt` — Font Awesome Pro license
- `cards/` — Custom payment card SVG artwork
