import { CircuitPattern } from '../backgroundPatterns'
import PropTypes from 'prop-types'

export const HudButton = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseClasses = 'relative overflow-hidden px-6 py-2 transition-all duration-300'
  const variants = {
    primary: 'bg-primary/20 hover:bg-primary/30 text-primary border border-primary/30',
    danger: 'bg-red-500/20 hover:bg-red-500/30 text-red-500 border border-red-500/30',
    success: 'bg-green-500/20 hover:bg-green-500/30 text-green-500 border border-green-500/30'
  }

  return (
    <button className={`${baseClasses} ${variants[variant]} ${className}`} {...props}>
      <CircuitPattern />

      {/* Hover effects */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="absolute inset-x-0 h-px top-0 bg-gradient-to-r from-transparent via-primary to-transparent" />
        <div className="absolute inset-x-0 h-px bottom-0 bg-gradient-to-r from-transparent via-primary to-transparent" />
      </div>

      {/* Content */}
      <span className="relative z-10 font-bold">{children}</span>
    </button>
  )
}

HudButton.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['primary', 'danger', 'success']),
  className: PropTypes.string
}
