import React from 'react';

const HudFrame = ({
                    children,
                    className = '',
                    showCorners = true,
                    Pattern = null,
                    frameStyle = 'default',
                    borderColor = 'border-primary',
                    bgColor = 'bg-primary/5',
                    animate = false
                  }) => {
  const CornerDecorations = () => (
    <>
      <div className={`absolute -top-1 -left-1 w-16 h-8 border-l-8 border-t-8 ${borderColor}`} />
      <div className={`absolute -top-1 -right-1 w-16 h-8 border-r-8 border-t-8 ${borderColor}`} />
      <div className={`absolute -bottom-1 -left-1 w-16 h-8 border-l-8 border-b-8 ${borderColor}`} />
      <div className={`absolute -bottom-1 -right-1 w-16 h-8 border-r-8 border-b-8 ${borderColor}`} />
    </>
  );

  const frameStyles = {
    default: (
      <>
        <div className={`absolute inset-0 ${bgColor} backdrop-blur-sm rounded-sm border-2 ${borderColor}`} />
        {showCorners && <CornerDecorations />}
      </>
    ),

    perfectCircle: (
      <>
        <div className={`absolute inset-0 ${bgColor} backdrop-blur-sm rounded-full border-2 ${borderColor}`}>
          <div className={`absolute inset-2 rounded-full border-2 ${borderColor} ${animate ? 'animate-[spin_10s_linear_infinite]' : ''}`} />
        </div>
        {showCorners && <CornerDecorations />}
      </>
    ),

    pulsating: (
      <>
        <div className={`absolute inset-0 ${bgColor} backdrop-blur-sm rounded-sm border-2 ${borderColor}`} />
        <div className={`absolute inset-0 ${borderColor} rounded-sm animate-[ping_2s_ease-in-out_infinite] opacity-30`} />
        {showCorners && <CornerDecorations />}
      </>
    ),

    flowingBorder: (
      <>
        <div className={`absolute inset-0 ${bgColor} backdrop-blur-sm rounded-sm`} />
        <div className="absolute inset-0">
          <svg className="w-full h-full" preserveAspectRatio="none">
            <rect
              x="0" y="0" width="100%" height="100%"
              fill="none"
              className={`${borderColor.replace('border-', 'stroke-')} stroke-2`}
              strokeDasharray="20,20"
              strokeDashoffset="0"
            >
              <animate
                attributeName="stroke-dashoffset"
                from="0"
                to="-40"
                dur="1s"
                repeatCount="indefinite"
              />
            </rect>
          </svg>
        </div>
        {showCorners && <CornerDecorations />}
      </>
    ),

    energyField: (
      <>
        <div className={`absolute inset-0 ${bgColor} backdrop-blur-sm rounded-sm border-2 ${borderColor}`} />
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-full h-full ${borderColor} border-2 rounded-full animate-[spin_3s_linear_infinite]`}
              style={{
                animationDelay: `${-i * 0.2}s`,
                transform: `scale(${1 + i * 0.1})`,
                opacity: 1 - (i * 0.1)
              }}
            />
          ))}
        </div>
        {showCorners && <CornerDecorations />}
      </>
    ),

    scanline: (
      <>
        <div className={`absolute inset-0 ${bgColor} backdrop-blur-sm rounded-sm border-2 ${borderColor}`} />
        <div className="absolute inset-0 overflow-hidden">
          <div
            className={`absolute w-full h-8 ${borderColor.replace('border-', 'bg-')}/10 animate-[scanline_2s_linear_infinite]`}
          />
        </div>
        {showCorners && <CornerDecorations />}
      </>
    ),

    glitch: (
      <>
        <div className={`absolute inset-0 ${bgColor} backdrop-blur-sm rounded-sm border-2 ${borderColor}`} />
        {animate && (
          <>
            <div
              className={`absolute inset-0 ${borderColor} rounded-sm animate-[glitch-1_2s_infinite]`}
              style={{clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 45%)', transform: 'translate(-5px)'}}
            />
            <div
              className={`absolute inset-0 ${borderColor} rounded-sm animate-[glitch-2_2s_infinite]`}
              style={{clipPath: 'polygon(0 45%, 100% 45%, 100% 100%, 0 100%)', transform: 'translate(5px)'}}
            />
          </>
        )}
        {showCorners && <CornerDecorations />}
      </>
    ),

    hologram: (
      <>
        <div className={`absolute inset-0 ${bgColor} backdrop-blur-sm rounded-sm border-2 ${borderColor} animate-[pulse_2s_ease-in-out_infinite]`} />
        <div className={`absolute inset-0 ${borderColor.replace('border-', 'bg-')}/10 animate-[scanline_2s_linear_infinite]`} />
        {showCorners && <CornerDecorations />}
      </>
    ),

    neonPulse: (
      <>
        <div className={`absolute inset-0 ${bgColor} backdrop-blur-sm rounded-sm border-2 ${borderColor} animate-[neonPulse_1.5s_ease-in-out_infinite]`} />
        {showCorners && <CornerDecorations />}
      </>
    ),

    matrix: (
      <>
        <div className={`absolute inset-0 ${bgColor} backdrop-blur-sm rounded-sm border-2 ${borderColor}`} />
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className={`absolute text-xs ${borderColor.replace('border-', 'text-')} animate-[matrix_2s_linear_infinite]`}
              style={{
                left: `${i * 10}%`,
                top: '-20px',
                animationDelay: `${i * 0.2}s`,
                opacity: 0.5,
                writingMode: 'vertical-rl',
                textOrientation: 'upright'
              }}
            >
              {'01'.split('').join('\n')}
            </div>
          ))}
        </div>
        {showCorners && <CornerDecorations />}
      </>
    ),

    techCorners: (
      <>
        <div className={`absolute inset-0 ${bgColor} backdrop-blur-sm border-2 ${borderColor}`} />
        <div className={`absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 ${borderColor}`} />
        <div className={`absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 ${borderColor}`} />
        <div className={`absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 ${borderColor}`} />
        <div className={`absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 ${borderColor}`} />
        <div className={`absolute top-4 left-4 w-2 h-2 ${borderColor.replace('border-', 'bg-')}`} />
        <div className={`absolute top-4 right-4 w-2 h-2 ${borderColor.replace('border-', 'bg-')}`} />
        <div className={`absolute bottom-4 left-4 w-2 h-2 ${borderColor.replace('border-', 'bg-')}`} />
        <div className={`absolute bottom-4 right-4 w-2 h-2 ${borderColor.replace('border-', 'bg-')}`} />
        {showCorners && <CornerDecorations />}
      </>
    ),

    radar: (
      <>
        <div className={`absolute inset-0 ${bgColor} backdrop-blur-sm rounded-sm border-2 ${borderColor}`} />
        <div className="absolute inset-0 overflow-hidden">
          <div
            className={`absolute w-full h-full origin-bottom-right ${borderColor.replace('border-', 'bg-')}/20 animate-[radar_4s_linear_infinite]`}
            style={{
              clipPath: 'polygon(50% 50%, 50% 0%, 100% 0%, 100% 50%)',
              transformOrigin: '50% 50%'
            }}
          />
          <div
            className={`absolute w-1 h-1 ${borderColor.replace('border-', 'bg-')} rounded-full`}
            style={{
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)'
            }}
          />
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-full h-full border-2 rounded-full ${borderColor} opacity-20`}
              style={{
                left: '50%',
                top: '50%',
                transform: `translate(-50%, -50%) scale(${0.25 + i * 0.25})`
              }}
            />
          ))}
        </div>
        {showCorners && <CornerDecorations />}
      </>
    ),

    hexGrid: (
      <>
        <div className={`absolute inset-0 ${bgColor} backdrop-blur-sm rounded-sm border-2 ${borderColor}`} />
        <div className="absolute inset-0">
          <svg className="w-full h-full" preserveAspectRatio="none">
            <pattern id="hexPattern" width="40" height="40" patternUnits="userSpaceOnUse">
              <path
                d="M10,0 L30,0 L40,20 L30,40 L10,40 L0,20 Z"
                fill="none"
                className={`${borderColor.replace('border-', 'stroke-')}`}
                strokeWidth="1"
              />
            </pattern>
            <rect width="100%" height="100%" fill="url(#hexPattern)" />
          </svg>
        </div>
        {showCorners && <CornerDecorations />}
      </>
    ),

    circuit: (
      <>
        <div className={`absolute inset-0 ${bgColor} backdrop-blur-sm rounded-sm border-2 ${borderColor}`} />
        <div className="absolute inset-0">
          <svg className="w-full h-full" preserveAspectRatio="none">
            <pattern id="circuitPattern" width="50" height="50" patternUnits="userSpaceOnUse">
              <path
                d="M10,0 L10,50 M0,10 L50,10 M40,0 L40,50 M0,40 L50,40"
                className={`${borderColor.replace('border-', 'stroke-')}`}
                strokeWidth="1"
                fill="none"
              />
              <circle
                cx="10"
                cy="10"
                r="2"
                className={`${borderColor.replace('border-', 'fill-')}`}
              />
              <circle
                cx="40"
                cy="40"
                r="2"
                className={`${borderColor.replace('border-', 'fill-')}`}
              />
            </pattern>
            <rect width="100%" height="100%" fill="url(#circuitPattern)" opacity="0.5" />
          </svg>
        </div>
        {showCorners && <CornerDecorations />}
      </>
    ),

    pixelated: (
      <>
        <div className={`absolute inset-0 ${bgColor} backdrop-blur-sm rounded-sm border-2 ${borderColor}`} />
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={`absolute ${borderColor.replace('border-', 'bg-')}/10`}
            style={{
              width: '4px',
              height: '4px',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `glitch ${Math.random() * 2 + 1}s linear infinite ${Math.random() * 2}s`
            }}
          />
        ))}
        {showCorners && <CornerDecorations />}
      </>
    ),

    electricArc: (
      <>
        <div className={`absolute inset-0 ${bgColor} backdrop-blur-sm rounded-sm border-2 ${borderColor}`} />
        <div className="absolute inset-0">
          <svg className="w-full h-full" preserveAspectRatio="none">
            <path
              d={`M0,50 Q25,${animate ? '45' : '50'} 50,${animate ? '55' : '50'} T100,50`}
              className={`${borderColor.replace('border-', 'stroke-')}`}
              strokeWidth="2"
              fill="none"
              style={{
                filter: 'drop-shadow(0 0 2px currentColor)'
              }}
            >
              <animate
                attributeName="d"
                values="M0,50 Q25,45 50,55 T100,50;M0,50 Q25,55 50,45 T100,50;M0,50 Q25,45 50,55 T100,50"
                dur="0.5s"
                repeatCount="indefinite"
              />
            </path>
          </svg>
        </div>
        {showCorners && <CornerDecorations />}
      </>
    ),
  };

  return (
    <div className={`relative ${className} p-0 m-4`}>
      {frameStyles[frameStyle]}
      {Pattern}
      <div className="relative z-10 p-4">{children}</div>
    </div>
  );
};

export default HudFrame;
