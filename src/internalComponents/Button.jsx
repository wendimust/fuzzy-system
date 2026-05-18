'use client'

import * as React from 'react'
import { cva } from 'class-variance-authority'
import { Button as ShadcnButton } from '@/components/ui/button' // shadcn/ui base
import { cn } from '@/lib/utils'

// ---------------------------------------------------------------------------
// Custom variant classes that OVERRIDE shadcn/ui's default button styles.
// We pass these into shadcn's Button via its `className` prop — shadcn renders
// the <button> element and handles focus/disabled/aria for us.
//
// Axes:
//   variant  → filled | outlined | ghost | link
//   shape    → default | pill          (filled & outlined only)
//   size     → sm | md | lg
// ---------------------------------------------------------------------------

const buttonVariants = cva(
  'inline-flex items-center gap-2 font-medium whitespace-nowrap transition-colors duration-150',
  {
    variants: {
      variant: {
        filled: [
          'bg-primary text-primary-foreground border-0',
          'hover:bg-primary/90',
        ],
        outlined: [
          'bg-transparent text-primary border border-primary',
          'hover:bg-primary/10',
        ],
        ghost: [
          'bg-transparent text-primary border-0',
          'hover:bg-primary/10',
        ],
        link: [
          'bg-transparent text-primary border-0',
          'underline underline-offset-2',
          'hover:text-primary/80',
          'h-auto px-0', // no box sizing for link
        ],
      },
      shape: {
        default: 'rounded-md',
        pill:    'rounded-full',
      },
      size: {
        sm: 'h-8 px-3 text-xs',
        md: 'h-10 px-4 text-sm',
        lg: 'h-12 px-6 text-base',
      },
    },
    compoundVariants: [
      // ghost & link ignore shape — always flat corners
      { variant: 'ghost', class: 'rounded-md' },
      { variant: 'link',  class: 'rounded-none' },
      // link overrides size padding (no box)
      { variant: 'link', size: 'sm', class: 'h-auto px-0 text-xs' },
      { variant: 'link', size: 'md', class: 'h-auto px-0 text-sm' },
      { variant: 'link', size: 'lg', class: 'h-auto px-0 text-base' },
    ],
    defaultVariants: {
      variant: 'filled',
      shape:   'default',
      size:    'md',
    },
  }
)

// Square classes for icon-only mode per size
const iconOnlySizeMap = {
  sm: 'h-8 w-8 p-0',
  md: 'h-10 w-10 p-0',
  lg: 'h-12 w-12 p-0',
}

// ---------------------------------------------------------------------------
// Button
//
// Composes shadcn/ui's <Button> — shadcn handles the <button> element,
// focus ring, disabled state, and aria attributes.
// This component adds your Figma variant/shape/size system on top.
//
// Props:
//   variant    'filled' | 'outlined' | 'ghost' | 'link'   default: 'filled'
//   shape      'default' | 'pill'                          default: 'default'
//   size       'sm' | 'md' | 'lg'                         default: 'md'
//   iconLeft   ReactNode   icon rendered before label
//   iconRight  ReactNode   icon rendered after label
//   iconOnly   boolean     force icon-only always (square, no label)
//                          auto-collapse on screens < 640px also applies
//                          whenever an icon is present
//   className  string      escape hatch for one-off overrides
//   ...props   forwarded straight to shadcn Button (onClick, disabled, type…)
// ---------------------------------------------------------------------------

const Button = React.forwardRef(function Button(
  {
    variant  = 'filled',
    shape    = 'default',
    size     = 'md',
    iconLeft,
    iconRight,
    iconOnly = false,
    className,
    children,
    ...props
  },
  ref
) {
  // The icon that shows when collapsed (left takes priority over right)
  const collapseIcon  = iconLeft ?? iconRight
  // Force square: explicit prop OR no label at all
  const forceIconOnly = iconOnly || !children

  return (
    <ShadcnButton
      ref={ref}
      // Pass "ghost" so shadcn doesn't inject its own background/border —
      // our cva classes fully own the visual appearance.
      variant="ghost"
      className={cn(
        buttonVariants({ variant, shape, size }),
        // Square dimensions when icon-only
        forceIconOnly && iconOnlySizeMap[size],
        // Auto-responsive: square below sm breakpoint when label + icon coexist
        !forceIconOnly && collapseIcon && 'max-sm:h-8 max-sm:w-8 max-sm:p-0',
        className
      )}
      {...props}
    >
      {forceIconOnly ? (
        // Icon-only: render just the icon
        collapseIcon
      ) : (
        <>
          {/* Icon left — hidden on small screens when auto-collapsing */}
          {iconLeft && (
            <span className={cn(collapseIcon && 'max-sm:hidden')}>
              {iconLeft}
            </span>
          )}

          {/* Label — hidden on small screens when auto-collapsing */}
          <span className={cn(collapseIcon && 'max-sm:hidden')}>
            {children}
          </span>

          {/* Icon right — hidden on small screens */}
          {iconRight && (
            <span className={cn(collapseIcon && 'max-sm:hidden')}>
              {iconRight}
            </span>
          )}

          {/* Collapse icon — only visible on small screens */}
          {collapseIcon && (
            <span className="hidden max-sm:inline-flex">{collapseIcon}</span>
          )}
        </>
      )}
    </ShadcnButton>
  )
})

Button.displayName = 'Button'

export { Button, buttonVariants }