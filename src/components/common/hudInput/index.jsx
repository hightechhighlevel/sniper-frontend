import { CircuitPattern } from '../backgroundPatterns'
import PropTypes from 'prop-types'

export const HudInput = ({ className = '', ...props }) => (
  <div className="relative">
    {/* Input background with circuit pattern */}
    <div className="absolute inset-0 bg-primary/5 backdrop-blur-sm rounded border border-primary/30">
      <CircuitPattern />
    </div>

    {/* Actual input element */}
    <input
      className={`relative z-10 w-full bg-transparent text-primary placeholder-primary/50 px-4 py-2 focus:outline-none ${className}`}
      {...props}
    />

    {/* Bottom scanner effect */}
    <div className="absolute bottom-0 left-0 right-0 h-0.5 overflow-hidden">
      <div className="w-full h-full bg-gradient-to-r from-transparent via-primary to-transparent animate-scanHorizontal" />
    </div>
  </div>
)

HudInput.propTypes = {
  className: PropTypes.string
}
