import React from 'react'
import { Link } from 'react-router-dom'

const variantStyles = {
  primary:
    'bg-gradient-to-r from-slate-900 to-slate-700 text-white hover:from-slate-800 hover:to-slate-600 shadow-md shadow-slate-400/40 hover:shadow-lg hover:-translate-y-0.5 dark:from-white dark:to-slate-200 dark:text-slate-950 dark:hover:from-slate-100 dark:hover:to-white dark:shadow-[0_0_20px_rgba(255,255,255,0.22)] dark:hover:shadow-[0_0_28px_rgba(255,255,255,0.38)]',
  outline:
    'bg-white/85 border border-slate-300 text-slate-800 hover:bg-slate-100 hover:border-slate-500 shadow-sm dark:bg-white/10 dark:border-white/25 dark:text-white dark:hover:bg-white/20 dark:hover:border-white/50 dark:shadow-[0_4px_18px_rgba(0,0,0,0.4)] backdrop-blur-md',
  soft:
    'bg-slate-200/80 text-slate-800 hover:bg-slate-300/80 dark:bg-white/15 dark:text-slate-100 dark:hover:bg-white/25',
}

const ActionButton = ({
  to,
  onClick,
  variant = 'primary',
  rounded = 'rounded-xl',
  className = '',
  children,
  ...rest
}) => {
  const classes = `inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2 transition-[transform,box-shadow] duration-150 cursor-pointer shrink-0 ${rounded} ${
    variantStyles[variant] || variantStyles.primary
  } ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    )
  }

  return (
    <button type="button" onClick={onClick} className={classes} {...rest}>
      {children}
    </button>
  )
}

export default ActionButton
