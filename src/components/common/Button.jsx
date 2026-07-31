import React from 'react'

const variantClasses = {
  primary: 'bg-gray border border-gray text-white hover:bg-white hover:text-gray',
  secondary: 'bg-white border border-gray text-gray hover:bg-gray hover:text-white',
  navPrimary: 'bg-soft-sea-green border border-soft-sea-green text-white hover:bg-white hover:text-soft-sea-green',
  navSecondary: 'bg-white border border-soft-sea-green text-soft-sea-green hover:bg-soft-sea-green hover:text-white',
  footer: 'bg-but-gray border border-but-gray text-white hover:bg-white hover:text-but-gray',
  shareGray: 'w-full bg-dark-gary border border-dark-gary text-gray hover:bg-white hover:text-gray',
  shareDark: 'w-full bg-gray border border-gray text-white hover:bg-white hover:text-soft-sea-green',
}

const Button = React.forwardRef(
  (
    {
      variant = 'primary',
      type = 'button',
      disabled = false,
      className = '',
      children,
      ...props
    },
    ref
  ) => {
    const variantClass = variantClasses[variant] ?? variantClasses.primary

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        className={`inline-flex cursor-pointer items-center justify-center rounded-[65px] w-fit sm:text-base font-semibold leading-100 transition-colors duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-900 disabled:cursor-not-allowed disabled:opacity-60 ${variantClass} ${className}`}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button
