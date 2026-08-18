import { Wifi } from 'lucide-react'

interface CreditCardProps {
  variant: 'obsidian' | 'teal' | 'gold'
  cardName: string
  cardNumber: string
  cardholder: string
  expires: string
  balance?: string
  className?: string
  rotation?: number
}

const variantStyles = {
  obsidian: {
    gradient: 'bg-gradient-to-r from-[#1e1f29] to-[#0a0b10]',
    border: 'border-[#dfba6b]',
    nameColor: 'text-[#dfba6b]',
  },
  teal: {
    gradient: 'bg-gradient-to-r from-[#0e2e3a] to-[#051017]',
    border: 'border-[#00f0ff]',
    nameColor: 'text-[#00f0ff]',
  },
  gold: {
    gradient: 'bg-gradient-to-r from-[#3a301a] to-[#1a150a]',
    border: 'border-[#dfba6b]',
    nameColor: 'text-[#dfba6b]',
  },
}

export default function CreditCard({
  variant,
  cardName,
  cardNumber,
  cardholder,
  expires,
  balance,
  className = '',
  rotation = 0,
}: CreditCardProps) {
  const styles = variantStyles[variant]
  const rotationStyle = rotation !== 0 ? { transform: `rotate(${rotation}deg)` } : {}

  return (
    <div
      className={`${styles.gradient} border-[0.5px] border-solid ${styles.border} rounded-[20px] p-6 flex flex-col justify-between h-[210px] overflow-hidden shadow-[0px_12px_24px_0px_rgba(0,0,0,0.5)] ${className}`}
      style={rotationStyle}
    >
      {/* Card Top */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <span className={`text-[10px] font-semibold uppercase ${styles.nameColor}`}>
            {cardName}
          </span>
          {balance && (
            <span className="text-white text-[20px] font-semibold mt-1">
              {balance}
            </span>
          )}
        </div>
        <Wifi size={24} color={variant === 'teal' ? '#00f0ff' : '#dfba6b'} strokeWidth={2} />
      </div>

      {/* Card Middle */}
      <div className="flex items-center justify-between">
        <div className="w-[38px] h-[28px] rounded-[6px] bg-gradient-to-r from-[#dfba6b] to-[#a3803f] border border-[rgba(0,0,0,0.25)]" />
        <span className="text-white text-[18px] font-semibold">{cardNumber}</span>
      </div>

      {/* Card Bottom */}
      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-[#8f95b2] text-[10px] font-semibold">CARDHOLDER</span>
          <span className="text-white text-[14px] font-medium">{cardholder}</span>
        </div>
        <div className="flex items-start gap-4">
          <div className="flex flex-col gap-1 items-end">
            <span className="text-[#8f95b2] text-[10px] font-semibold">EXPIRES</span>
            <span className="text-white text-[14px] font-medium">{expires}</span>
          </div>
          {/* Mastercard logo */}
          <div className="relative w-10 h-6">
            <div className="absolute left-0 top-0 w-6 h-6 rounded-full bg-[#eb001b] opacity-80" />
            <div className="absolute left-4 top-0 w-6 h-6 rounded-full bg-[#f79e1b] opacity-80" />
          </div>
        </div>
      </div>
    </div>
  )
}
