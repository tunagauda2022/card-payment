import { useNavigate, useLocation } from 'react-router-dom'
import { Wallet, TrendingUp, CreditCard, User } from 'lucide-react'

const tabs = [
  { id: 'wallet', label: 'Wallet', icon: Wallet, path: '/' },
  { id: 'analytics', label: 'Analytics', icon: TrendingUp, path: '/transactions' },
  { id: 'cards', label: 'Cards', icon: CreditCard, path: '/add-card' },
  { id: 'profile', label: 'Profile', icon: User, path: '#' },
]

export default function BottomNav() {
  const navigate = useNavigate()
  const location = useLocation()

  const getActiveTab = () => {
    if (location.pathname === '/') return 'wallet'
    if (location.pathname === '/transactions') return 'analytics'
    if (location.pathname === '/add-card') return 'cards'
    return ''
  }

  const activeTab = getActiveTab()

  return (
    <div className="w-full pt-2">
      <div className="flex items-center justify-between px-6 h-16 border-t border-[#202336] bg-[#0a0b10]">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => navigate(tab.path)}
              className="flex flex-col items-center gap-1 w-16 bg-transparent border-none cursor-pointer"
            >
              <tab.icon
                size={22}
                color={isActive ? '#00f0ff' : '#515570'}
                strokeWidth={2}
              />
              <span
                className={`text-[11px] ${
                  isActive
                    ? 'text-[#00f0ff] font-semibold'
                    : 'text-[#515570] font-normal'
                }`}
              >
                {tab.label}
              </span>
            </button>
          )
        })}
      </div>
      <div className="flex justify-center pt-5 pb-2">
        <div className="w-[139px] h-[5px] bg-white rounded-full" />
      </div>
    </div>
  )
}
