import { useState, useEffect } from 'react'
import { characterPatterns } from '../characterPatterns'
import PropTypes from 'prop-types'

const getColorClasses = (colorName = 'cyan', isOn = true) => {
  const colorMap = {
    cyan: {
      on: 'fill-cyan-400',
      off: 'fill-gray-800',
      glow: 'drop-shadow-[0_0_3px_rgba(34,211,238,0.5)]'
    },
    green: {
      on: 'fill-green-400',
      off: 'fill-gray-800',
      glow: 'drop-shadow-[0_0_3px_rgba(74,222,128,0.5)]'
    },
    blue: {
      on: 'fill-blue-400',
      off: 'fill-gray-800',
      glow: 'drop-shadow-[0_0_3px_rgba(96,165,250,0.5)]'
    },
    red: {
      on: 'fill-red-400',
      off: 'fill-gray-800',
      glow: 'drop-shadow-[0_0_3px_rgba(248,113,113,0.5)]'
    },
    purple: {
      on: 'fill-purple-400',
      off: 'fill-gray-800',
      glow: 'drop-shadow-[0_0_3px_rgba(192,132,252,0.5)]'
    },
    orange: {
      on: 'fill-orange-400',
      off: 'fill-gray-800',
      glow: 'drop-shadow-[0_0_3px_rgba(251,146,60,0.5)]'
    },
    yellow: {
      on: 'fill-yellow-400',
      off: 'fill-gray-800',
      glow: 'drop-shadow-[0_0_3px_rgba(250,204,21,0.5)]'
    }
  }

  const defaultColor = colorMap.cyan
  const selectedColor = colorMap[colorName] || defaultColor
  return isOn ? selectedColor.on : selectedColor.off
}

const sizeConfig = {
  xs9: { dotSize: 0.1, dotGap: 0.05, className: 'w-1 h-2' },
  xs8: { dotSize: 0.2, dotGap: 0.05, className: 'w-1.5 h-2.5' },
  xs7: { dotSize: 0.3, dotGap: 0.1, className: 'w-2 h-3' },
  xs6: { dotSize: 0.4, dotGap: 0.1, className: 'w-2 h-3.5' },
  xs5: { dotSize: 0.5, dotGap: 0.15, className: 'w-2.5 h-4' },
  xs4: { dotSize: 0.6, dotGap: 0.15, className: 'w-2.5 h-4.5' },
  xs3: { dotSize: 0.7, dotGap: 0.2, className: 'w-3 h-5' },
  xs2: { dotSize: 0.8, dotGap: 0.2, className: 'w-3.5 h-5.5' },
  xs1: { dotSize: 0.9, dotGap: 0.25, className: 'w-3.5 h-5.5' },

  xs: { dotSize: 1, dotGap: 1, className: 'w-4 h-6' },
  sm: { dotSize: 2, dotGap: 1, className: 'w-6 h-8' },
  base: { dotSize: 3, dotGap: 1, className: 'w-7 h-10' },
  lg: { dotSize: 4, dotGap: 2, className: 'w-8 h-12' },
  xl: { dotSize: 5, dotGap: 2, className: 'w-10 h-14' },
  '2xl': { dotSize: 6, dotGap: 2, className: 'w-12 h-16' },
  '3xl': { dotSize: 7, dotGap: 3, className: 'w-14 h-20' },
  '4xl': { dotSize: 8, dotGap: 3, className: 'w-16 h-24' },
  '5xl': { dotSize: 10, dotGap: 4, className: 'w-20 h-28' },
  '6xl': { dotSize: 12, dotGap: 4, className: 'w-24 h-32' },
  '7xl': { dotSize: 14, dotGap: 5, className: 'w-28 h-36' },
  '8xl': { dotSize: 16, dotGap: 5, className: 'w-32 h-40' },
  '9xl': { dotSize: 18, dotGap: 6, className: 'w-36 h-44' }
}

const sizePropType = PropTypes.oneOf([
  'xs9',
  'xs8',
  'xs7',
  'xs6',
  'xs5',
  'xs4',
  'xs3',
  'xs2',
  'xs1',
  'xs',
  'sm',
  'base',
  'lg',
  'xl',
  '2xl',
  '3xl',
  '4xl',
  '5xl',
  '6xl',
  '7xl',
  '8xl',
  '9xl'
])

const Dot = ({ active, colorName, x, y, size, gap }) => (
  <rect
    x={x * (size + gap)}
    y={y * (size + gap)}
    width={size}
    height={size}
    className={getColorClasses(colorName, active)}
    rx={1}
  />
)

Dot.propTypes = {
  active: PropTypes.bool.isRequired,
  colorName: PropTypes.string,
  x: PropTypes.number.isRequired,
  y: PropTypes.number.isRequired,
  size: PropTypes.number.isRequired,
  gap: PropTypes.number.isRequired
}

const DigitalChar = ({ char, colorName = 'cyan', size = 'lg', glow = true }) => {
  const { dotSize, dotGap, className } = sizeConfig[size] || sizeConfig.lg
  const pattern = characterPatterns[char.toUpperCase()] || characterPatterns[' ']
  const width = 5 * (dotSize + dotGap)
  const height = 7 * (dotSize + dotGap)

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={`${className} inline-block mx-1 ${glow ? getColorClasses(colorName).glow : ''}`}
    >
      {pattern.map((row, i) =>
        row.map((dot, j) => (
          <Dot
            key={`${i}-${j}`}
            active={dot === 1}
            colorName={colorName}
            x={j}
            y={i}
            size={dotSize}
            gap={dotGap}
          />
        ))
      )}
    </svg>
  )
}

DigitalChar.propTypes = {
  char: PropTypes.string.isRequired,
  colorName: PropTypes.string,
  size: sizePropType,
  glow: PropTypes.bool
}

const DigitalDisplay = ({
  text = '',
  color = 'cyan',
  size = 'lg',
  glow = true,
  className = '',
  animate = false,
  animationSpeed = 500,
  blink = false,
  blinkSpeed = 1000
}) => {
  const [displayText, setDisplayText] = useState(text)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    setDisplayText(text)
  }, [text])

  useEffect(() => {
    if (blink || animate) {
      const interval = setInterval(
        () => {
          setIsVisible((v) => !v)
        },
        blink ? blinkSpeed : animationSpeed
      )
      return () => clearInterval(interval)
    }
    return undefined
  }, [animate, animationSpeed, blink, blinkSpeed])

  if (!isVisible && (animate || blink)) {
    return <div className={`p-6 rounded-lg inline-block ${className}`} />
  }

  return (
    <div className={`p-6 rounded-lg inline-block ${className}`}>
      {displayText.split('').map((char, index) => (
        <DigitalChar key={index} char={char} colorName={color} size={size} glow={glow} />
      ))}
    </div>
  )
}

DigitalDisplay.propTypes = {
  text: PropTypes.string,
  color: PropTypes.string,
  size: sizePropType,
  glow: PropTypes.bool,
  className: PropTypes.string,
  animate: PropTypes.bool,
  animationSpeed: PropTypes.number,
  blink: PropTypes.bool,
  blinkSpeed: PropTypes.number
}

const ScrollingText = ({
  text,
  color = 'cyan',
  speed = 100,
  size = 'lg',
  glow = true,
  className = '',
  displayWidth = 20
}) => {
  const [position, setPosition] = useState(0)
  const paddedText = `${text}        `

  useEffect(() => {
    const interval = setInterval(() => {
      setPosition((p) => (p + 1) % paddedText.length)
    }, speed)
    return () => clearInterval(interval)
  }, [paddedText.length, speed])

  const displayText = paddedText.slice(position) + paddedText.slice(0, position)
  return (
    <DigitalDisplay
      text={displayText.slice(0, displayWidth)}
      color={color}
      size={size}
      glow={glow}
      className={className}
    />
  )
}

ScrollingText.propTypes = {
  text: PropTypes.string.isRequired,
  color: PropTypes.string,
  speed: PropTypes.number,
  size: sizePropType,
  glow: PropTypes.bool,
  className: PropTypes.string,
  displayWidth: PropTypes.number
}

const BlinkingText = ({
  text,
  color = 'cyan',
  size = 'lg',
  glow = true,
  className = '',
  blinkSpeed = 1000
}) => {
  return (
    <DigitalDisplay
      text={text}
      color={color}
      size={size}
      glow={glow}
      className={className}
      blink={true}
      blinkSpeed={blinkSpeed}
    />
  )
}

BlinkingText.propTypes = {
  text: PropTypes.string.isRequired,
  color: PropTypes.string,
  size: sizePropType,
  glow: PropTypes.bool,
  className: PropTypes.string,
  blinkSpeed: PropTypes.number
}

const TypewriterText = ({
  text,
  color = 'cyan',
  size = 'lg',
  glow = true,
  className = '',
  typeSpeed = 200,
  cursorChar = '_',
  loop = false
}) => {
  const [displayText, setDisplayText] = useState('')
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    let currentIndex = 0
    let direction = 1

    const interval = setInterval(() => {
      if (direction === 1) {
        if (currentIndex <= text.length) {
          setDisplayText(text.slice(0, currentIndex) + (showCursor ? cursorChar : ' '))
          currentIndex += 1
        } else if (loop) {
          direction = -1
        }
      } else {
        if (currentIndex >= 0) {
          setDisplayText(text.slice(0, currentIndex) + (showCursor ? cursorChar : ' '))
          currentIndex -= 1
        } else {
          direction = 1
        }
      }
      setShowCursor((prev) => !prev)
    }, typeSpeed)

    return () => clearInterval(interval)
  }, [text, typeSpeed, cursorChar, loop])

  return (
    <DigitalDisplay
      text={displayText}
      color={color}
      size={size}
      glow={glow}
      className={className}
    />
  )
}

TypewriterText.propTypes = {
  text: PropTypes.string.isRequired,
  color: PropTypes.string,
  size: sizePropType,
  glow: PropTypes.bool,
  className: PropTypes.string,
  typeSpeed: PropTypes.number,
  cursorChar: PropTypes.string,
  loop: PropTypes.bool
}

const WaveText = ({
  text,
  size = 'lg',
  glow = true,
  className = '',
  waveSpeed = 500,
  colors = ['cyan', 'blue', 'purple']
}) => {
  const [colorIndices, setColorIndices] = useState(new Array(text.length).fill(0))

  useEffect(() => {
    let position = 0
    const interval = setInterval(() => {
      setColorIndices((prev) => {
        const newIndices = [...prev]
        newIndices[position] = (newIndices[position] + 1) % colors.length
        position = (position + 1) % text.length
        return newIndices
      })
    }, waveSpeed)

    return () => clearInterval(interval)
  }, [text.length, waveSpeed, colors.length])

  return (
    <div className={`p-6 rounded-lg inline-block ${className}`}>
      {text.split('').map((char, index) => (
        <DigitalDisplay
          key={index}
          text={char}
          color={colors[colorIndices[index]]}
          size={size}
          glow={glow}
        />
      ))}
    </div>
  )
}

WaveText.propTypes = {
  text: PropTypes.string.isRequired,
  color: PropTypes.string,
  size: sizePropType,
  glow: PropTypes.bool,
  className: PropTypes.string,
  waveSpeed: PropTypes.number,
  colors: PropTypes.arrayOf(PropTypes.string)
}

const FadeText = ({
  texts,
  color = 'cyan',
  size = 'lg',
  glow = true,
  className = '',
  fadeSpeed = 2000
}) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [opacity, setOpacity] = useState(1)

  useEffect(() => {
    const interval = setInterval(() => {
      setOpacity(0)
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % texts.length)
        setOpacity(1)
      }, fadeSpeed / 2)
    }, fadeSpeed)

    return () => clearInterval(interval)
  }, [texts.length, fadeSpeed])

  return (
    <div style={{ transition: `opacity ${fadeSpeed / 2}ms`, opacity }}>
      <DigitalDisplay
        text={texts[currentIndex]}
        color={color}
        size={size}
        glow={glow}
        className={className}
      />
    </div>
  )
}

FadeText.propTypes = {
  texts: PropTypes.arrayOf(PropTypes.string).isRequired,
  color: PropTypes.string,
  size: sizePropType,
  glow: PropTypes.bool,
  className: PropTypes.string,
  fadeSpeed: PropTypes.number
}

const CountdownText = ({
  startNumber,
  endNumber,
  color = 'cyan',
  size = 'lg',
  glow = true,
  className = '',
  countSpeed = 1000,
  onComplete = () => {}
}) => {
  const [currentNumber, setCurrentNumber] = useState(startNumber)

  useEffect(() => {
    if (currentNumber > endNumber) {
      const timeout = setTimeout(() => {
        setCurrentNumber((prev) => prev - 1)
      }, countSpeed)
      return () => clearTimeout(timeout)
    } else {
      onComplete()
    }
  }, [currentNumber, endNumber, countSpeed, onComplete])

  return (
    <DigitalDisplay
      text={currentNumber.toString()}
      color={color}
      size={size}
      glow={glow}
      className={className}
    />
  )
}

CountdownText.propTypes = {
  startNumber: PropTypes.number.isRequired,
  endNumber: PropTypes.number.isRequired,
  color: PropTypes.string,
  size: sizePropType,
  glow: PropTypes.bool,
  className: PropTypes.string,
  countSpeed: PropTypes.number,
  onComplete: PropTypes.func
}

const MatrixText = ({
  columns = 20,
  color = 'green',
  size = 'sm',
  glow = true,
  className = '',
  speed = 100
}) => {
  const characters = '9876543210'
  const [drops, setDrops] = useState(() =>
    Array(columns)
      .fill()
      .map(() => ({
        y: Math.floor(Math.random() * -20),
        char: characters[Math.floor(Math.random() * characters.length)]
      }))
  )

  useEffect(() => {
    const interval = setInterval(() => {
      setDrops((prevDrops) =>
        prevDrops.map((drop) => {
          if (drop.y > 20) {
            return {
              y: Math.floor(Math.random() * -10),
              char: characters[Math.floor(Math.random() * characters.length)]
            }
          }
          return {
            y: drop.y + 1,
            char:
              Math.random() < 0.1
                ? characters[Math.floor(Math.random() * characters.length)]
                : drop.char
          }
        })
      )
    }, speed)

    return () => clearInterval(interval)
  }, [speed])

  return (
    <div className={`grid grid-flow-col auto-cols-min gap-1 ${className}`}>
      {drops.map((drop, i) => (
        <div key={i} className="relative" style={{ height: '20rem' }}>
          <DigitalDisplay
            text={drop.char}
            color={color}
            size={size}
            glow={glow}
            className={`absolute transition-all duration-200`}
            style={{ transform: `translateY(${drop.y}rem)` }}
          />
        </div>
      ))}
    </div>
  )
}

MatrixText.propTypes = {
  columns: PropTypes.number,
  color: PropTypes.string,
  size: sizePropType,
  glow: PropTypes.bool,
  className: PropTypes.string,
  speed: PropTypes.number
}

const GlitchText = ({
  text,
  color = 'cyan',
  size = 'lg',
  glow = true,
  className = '',
  glitchIntensity = 0.1,
  glitchSpeed = 100
}) => {
  const [displayText, setDisplayText] = useState(text)
  const chars = '!@#$%^&*()_+-=[]{}|;:,.<>?'

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < glitchIntensity) {
        const pos = Math.floor(Math.random() * text.length)
        const glitchChar = chars[Math.floor(Math.random() * chars.length)]
        setDisplayText((prev) => prev.substring(0, pos) + glitchChar + prev.substring(pos + 1))
        setTimeout(() => setDisplayText(text), 50)
      }
    }, glitchSpeed)

    return () => clearInterval(interval)
  }, [text, glitchIntensity, glitchSpeed])

  return (
    <DigitalDisplay
      text={displayText}
      color={color}
      size={size}
      glow={glow}
      className={className}
    />
  )
}

GlitchText.propTypes = {
  text: PropTypes.string.isRequired,
  color: PropTypes.string,
  size: sizePropType,
  glow: PropTypes.bool,
  className: PropTypes.string,
  glitchIntensity: PropTypes.number,
  glitchSpeed: PropTypes.number
}

const RainbowText = ({ text, size = 'lg', glow = true, className = '', speed = 1000 }) => {
  const colors = ['red', 'orange', 'yellow', 'green', 'blue', 'purple']
  const [colorIndex, setColorIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setColorIndex((prev) => (prev + 1) % colors.length)
    }, speed)
    return () => clearInterval(interval)
  }, [speed])

  return (
    <DigitalDisplay
      text={text}
      color={colors[colorIndex]}
      size={size}
      glow={glow}
      className={className}
    />
  )
}

RainbowText.propTypes = {
  text: PropTypes.string.isRequired,
  size: sizePropType,
  glow: PropTypes.bool,
  className: PropTypes.string,
  speed: PropTypes.number
}

export {
  DigitalDisplay,
  ScrollingText,
  BlinkingText,
  TypewriterText,
  WaveText,
  FadeText,
  CountdownText,
  MatrixText,
  GlitchText,
  RainbowText
}
