import React from 'react'
import { Link } from 'react-router-dom'

const variantStyles = {
  primary:
    'bg-gradient-to-r from-[#ec4899] to-[#db2777] text-white hover:from-[#db2777] hover:to-[#be185d] shadow-md shadow-pink-300/60 hover:shadow-lg hover:shadow-pink-400/60 hover:-translate-y-0.5',
  outline:
    'bg-white/85 border border-pink-200 text-[#be185d] hover:bg-pink-50 hover:border-pink-400 shadow-sm',
  soft:
    'bg-pink-100 text-[#9d174d] hover:bg-pink-200',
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
  const classes = `inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2 transition-all duration-200 cursor-pointer shrink-0 ${rounded} ${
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
