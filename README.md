
# Custom Components with shadcn/ui

This repo follows the Vercel guide [React UI with shadcn/ui + Radix + Tailwind](https://vercel.com/academy/shadcn-ui/extending-shadcn-ui-with-custom-components) on extending shadcn/ui with custom components. The guide covers how to build custom components that sit on top of shadcn/ui primitives rather than replacing them, keeping accessibility, focus management, and base behavior intact while fully controlling the visual layer.

Components are built in React using shadcn/ui, Tailwind CSS, and class-variance-authority. Variants, shapes, and sizes map directly to a Figma design system. Colors are managed as CSS custom properties in `globals.css` so design token updates require changes in one place only.

---

# Button

A Button component built on top of [shadcn/ui](https://ui.shadcn.com/docs/components/button). Adds the project's Figma variant system, icon support, and responsive collapse behavior.

Requires shadcn/ui's `Button` and `Tooltip` components to be installed.

## Props

| Prop          | Type                                       | Default     | Description                                                                      |
| ------------- | ------------------------------------------ | ----------- | -------------------------------------------------------------------------------- |
| `variant`   | `filled` `outlined` `ghost` `link` | `filled`  | Visual style                                                                     |
| `shape`     | `default` `pill`                       | `default` | Border radius. Applies to `filled`and `outlined`only                         |
| `size`      | `sm` `md` `lg`                       | `md`      | Height, padding, and font size                                                   |
| `iconLeft`  | ReactNode                                  |             | Icon rendered before the label                                                   |
| `iconRight` | ReactNode                                  |             | Icon rendered after the label                                                    |
| `iconOnly`  | boolean                                    | `false`   | Forces a square icon button, no label                                            |
| `tooltip`   | string                                     |             | Tooltip shown on hover. Required when the button can appear without visible text |
| `className` | string                                     |             | Class overrides                                                                  |

All other props are forwarded to the underlying `<button>` element (`onClick`, `disabled`, `type`, `aria-*`, etc.).

## Usage

```jsx
import { Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'

// Basic
<Button>Save</Button>

// With icons
<Button iconLeft={<Mail className="h-4 w-4" />}>Send</Button>
<Button iconRight={<Mail className="h-4 w-4" />}>Send</Button>

// Variants
<Button variant="outlined">Cancel</Button>
<Button variant="ghost">Reset</Button>
<Button variant="link">Learn more</Button>

// Pill shape (filled and outlined only)
<Button shape="pill">Save</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>

// Icon only (always square, tooltip required)
<Button iconOnly iconLeft={<Mail className="h-4 w-4" />} tooltip="Send email" />

// Responsive collapse (label on md+, icon only on small screens)
<Button iconLeft={<Mail className="h-4 w-4" />} tooltip="Send email">
  Send email
</Button>

// Disabled
<Button disabled>Save</Button>
```

## Notes

**Touch area:** Ghost buttons match the hit box of filled and outlined at every size. Link buttons reserve the same layout space via a non-interactive spacer, but the clickable area hugs the content only. The underline is decorative and scoped to the text.

**Responsive collapse:** When a button has an icon and a label, it automatically collapses to icon-only below the `sm` breakpoint (640px). Pass a `tooltip` whenever using this pattern so the action remains discoverable on small screens.

**Colors:** All colors use CSS custom properties (`--primary`, `--primary-foreground`). Set these in `globals.css` to match the design tokens from Figma.
