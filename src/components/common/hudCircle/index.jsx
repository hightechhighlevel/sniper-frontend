import { HexPattern } from '../backgroundPatterns'
import PropTypes from 'prop-types'

export const HudCircle = ({ children, size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-24 h-24',
    md: 'w-32 h-32',
    lg: 'w-48 h-48'
  }

  return (
    <div className={`relative ${sizeClasses[size]} ${className}`}>
      {/* Circular background with glowing border */}
      <div className="absolute inset-0 rounded-full bg-primary/5 backdrop-blur-sm border border-primary/30 animate-glow" />

      {/* Decorative notches */}
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-0.5 bg-primary/30"
          style={{
            top: '50%',
            left: '50%',
            transform: `rotate(${i * 30}deg) translateX(${size === 'sm' ? '2.5rem' : size === 'md' ? '3.5rem' : '5.5rem'})`,
            transformOrigin: 'left center'
          }}
        />
      ))}

      {/* Hexagonal pattern background */}
      <div className="absolute inset-0 overflow-hidden rounded-full">
        <HexPattern />
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  )
}

HudCircle.propTypes = {
  children: PropTypes.node.isRequired,
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  className: PropTypes.string
}
