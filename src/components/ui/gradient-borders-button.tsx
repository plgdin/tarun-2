'use client'

/**
 * @author: @emerald-ui
 * @description: Gradient Borders Button Component - A button with animated gradient borders
 * @version: 1.0.0
 * @date: 2026-02-11
 * @license: MIT
 * @website: https://emerald-ui.com
 */
import React from 'react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
function cn(...inputs: any[]) { return twMerge(clsx(inputs)) }

interface GradientBordersButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode
}

export default function GradientBordersButton({
  className,
  children,
  ...props
}: GradientBordersButtonProps) {
  return (
    <button
      className={cn(
        'gradient-border-btn group relative inline-flex items-center justify-center p-[2px] rounded-full overflow-hidden border-none bg-transparent outline-none cursor-pointer',
        className
      )}
      type='button'
      {...props}
    >
      <span className='gradient-border-btn-bg absolute top-[-50%] left-[-50%] w-[200%] h-[200%] z-10' />
      <div className='gradient-border-btn-inner relative z-20 flex h-8 items-center space-x-2 rounded-full bg-slate-950 px-4 text-xs font-semibold text-white/80 transition-colors duration-300 group-hover:bg-slate-900 group-hover:text-white'>
        <span>{children || 'Gradient Borders'}</span>
      </div>
    </button>
  )
}
