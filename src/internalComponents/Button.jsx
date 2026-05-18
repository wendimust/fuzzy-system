'use client'

import * as React from 'react'
import { cva } from 'class-variance-authority'
import { Button as ShadcnButton } from '@/components/ui/button' // shadcn/ui base
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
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
  'inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap transition-colors duration-150',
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
        // link: styles applied to the inner button only (see below)
        link: [],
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
      { variant: 'link',  class: 'rounded-md' },
    ],
    defaultVariants: {
      variant: 'filled',
      shape:   'default',
      size:    'md',
    },
  }
)

// Size maps for icon-only and responsive collapse
const iconOnlySizeMap = {
  sm: 'h-8 w-8 p-0',
  md: 'h-10 w-10 p-0',
  lg: 'h-12 w-12 p-0',
}

const responsiveIconOnlySizeMap = {
  sm: 'max-sm:h-8 max-sm:w-8 max-sm:p-0',
  md: 'max-sm:h-10 max-sm:w-10 max-sm:p-0',
  lg: 'max-sm:h-12 max-sm:w-12 max-sm:p-0',
}

// Spacer sizes — the non-interactive wrapper that reserves layout space for
// link buttons so they don't shift surrounding content.
const linkSpacerSizeMap = {
  sm: 'h-8 px-3 text-xs',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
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
    tooltip,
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
  const isLink        = variant === 'link'

  const needsTooltip = tooltip && (forceIconOnly || (!forceIconOnly && collapseIcon))

  // ── Link variant ────────────────────────────────────────────────────────
  // The outer <span> is a non-interactive spacer that reserves the same h-
  // and px- as other variants at this size, keeping the layout footprint
  // identical. The actual <ShadcnButton> inside is h-auto p-0 so only the
  // text and icons are clickable — the touch area hugs the content.
  if (isLink) {
    const linkButton = (
      <span
        className={cn(
          'inline-flex items-center justify-center',
          linkSpacerSizeMap[size],
          className
        )}
      >
        <ShadcnButton
          ref={ref}
          variant="ghost"
          className={cn(
            'h-auto p-0 rounded-sm text-primary border-0',
            'hover:bg-transparent hover:text-primary/80',
            'inline-flex items-center gap-2 font-medium',
            size === 'sm' && 'text-xs',
            size === 'md' && 'text-sm',
            size === 'lg' && 'text-base',
          )}
          {...props}
        >
          {iconLeft && <span>{iconLeft}</span>}
          <span className="underline underline-offset-2">{children}</span>
          {iconRight && <span>{iconRight}</span>}
        </ShadcnButton>
      </span>
    )

    // Link buttons don't collapse to icon-only, so no responsive tooltip needed
    return linkButton
  }

  // ── All other variants ───────────────────────────────────────────────────
  const buttonEl = (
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
        !forceIconOnly && collapseIcon && responsiveIconOnlySizeMap[size],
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

  if (needsTooltip) {
    return (
      <TooltipProvider>
        <Tooltip>
          {forceIconOnly ? (
            <>
              <TooltipTrigger asChild>{buttonEl}</TooltipTrigger>
              <TooltipContent>{tooltip}</TooltipContent>
            </>
          ) : (
            <>
              <TooltipTrigger asChild>{buttonEl}</TooltipTrigger>
              <TooltipContent className="sm:hidden">{tooltip}</TooltipContent>
            </>
          )}
        </Tooltip>
      </TooltipProvider>
    )
  }

  return buttonEl
})

Button.displayName = 'Button'

export { Button, buttonVariants }