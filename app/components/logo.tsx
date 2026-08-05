export default function Logo({ 
    className = "h-8 w-auto",
    boltColor = "#ff6600", // Default orange
    typeColor = "#18181b", // Default black
    techColor = "#ff6600"  // Default orange
  }: { 
    className?: string;
    boltColor?: string;
    typeColor?: string;
    techColor?: string;
  }) {
    return (
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 240 50" 
        className={className}
        fill="none"
      >
        {/* The Tech Bolt Icon */}
        <path 
          d="M12 30 L22 10 L34 10 L24 25 L38 25 L16 48 L22 30 Z" 
          fill={boltColor} 
        />
        
        {/* The TYPETECH Text */}
        <text 
          x="48" 
          y="36" 
          fontFamily="system-ui, -apple-system, sans-serif" 
          fontWeight="900" 
          fontSize="32" 
          letterSpacing="-1"
        >
          <tspan fill={typeColor}>TYPE</tspan>
          <tspan fill={techColor}>TECH</tspan>
        </text>
      </svg>
    );
  }