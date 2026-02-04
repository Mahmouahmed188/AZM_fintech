import Image from 'next/image'

// Logo component for consistent logo usage across the application
interface LogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  priority?: boolean
  variant?: 'white' | 'colored'
}

export default function Logo({ 
  className = '', 
  size = 'md', 
  priority = false, 
  variant = 'white' 
}: LogoProps) {
  const sizeMap = {
    sm: { width: 32, height: 32 },
    md: { width: 40, height: 40 },
    lg: { width: 48, height: 48 }
  }

  const logoMap = {
    white: '/images/logo-w.png',
    colored: '/images/logo-w.png' // Can be updated to colored version when available
  }

  return (
    <div className={`flex items-center ${className}`}>
      <Image
        src={logoMap[variant]}
        alt="AZM Fintech Logo - Leading fintech solutions provider in Saudi Arabia"
        width={sizeMap[size].width}
        height={sizeMap[size].height}
        priority={priority}
        className="w-auto h-auto transition-transform duration-300"
      />
    </div>
  )
}