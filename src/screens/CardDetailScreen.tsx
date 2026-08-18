import { useNavigate } from 'react-router-dom'
import { ChevronLeft, SlidersHorizontal, Send, Lock, SlidersVertical, Eye } from 'lucide-react'
import StatusBar from '../components/StatusBar'
import BottomNav from '../components/BottomNav'
import CreditCard from '../components/CreditCard'

const transactions = [
  {
    id: 1,
    name: 'Apple Store',
    category: 'Technology',
    date: 'Today, 2:15 PM',
    amount: '-$1299.00',
    isPositive: false,
    color: '#333',
  },
  {
    id: 2,
    name: 'Salary Deposit',
    category: 'Income',
    date: 'Yesterday, 8:00 AM',
    amount: '+$4500.00',
    isPositive: true,
    color: '#1a3a2a',
  },
  {
    id: 3,
    name: 'Starbucks Coffee',
    category: 'Food & Drinks',
    date: 'Oct 24, 9:30 AM',
    amount: '-$12.40',
    isPositive: false,
    color: '#2a2a1a',
  },
]

const quickActions = [
  { id: 'send', label: 'Send', icon: Send },
  { id: 'freeze', label: 'Freeze', icon: Lock },
  { id: 'limits', label: 'Limits', icon: SlidersVertical },
  { id: 'details', label: 'Details', icon: Eye },
]

export default function CardDetailScreen() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col min-h-screen bg-[#0a0b10] justify-between">
      <div className="flex flex-col">
        <StatusBar />

        {/* Header */}
        <div className="flex items-center justify-between px-6 h-14">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="w-8 h-8 rounded-full bg-[#121420] flex items-center justify-center border-none cursor-pointer"
            >
              <ChevronLeft size={16} color="white" />
            </button>
            <h1 className="text-[22px] font-semibold text-white">Titanium Card</h1>
          </div>
          <button className="w-9 h-9 rounded-full bg-[#121420] flex items-center justify-center border-none cursor-pointer">
            <SlidersHorizontal size={20} color="#8f95b2" />
          </button>
        </div>

        {/* Content */}
        <div className="flex flex-col px-6 pt-3">
          {/* Card */}
          <CreditCard
            variant="obsidian"
            cardName="Gold VIP"
            cardNumber="•••• •••• •••• 8824"
            cardholder="ALEXANDER VANE"
            expires="12/28"
            balance="$34,250.00"
          />

          {/* Quick Actions */}
          <div className="flex justify-between mt-6 px-0">
            {quickActions.map((action) => (
              <div key={action.id} className="flex flex-col items-center gap-2">
                <div className="w-[52px] h-[52px] rounded-full bg-[#121420] flex items-center justify-center">
                  <action.icon size={20} color="#8f95b2" />
                </div>
                <span className="text-[12px] text-[#8f95b2] font-medium">{action.label}</span>
              </div>
            ))}
          </div>

          {/* Recent Transactions */}
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[16px] font-semibold text-white">Recent Transactions</h2>
              <button
                onClick={() => navigate('/transactions')}
                className="text-[12px] text-[#515570] font-medium bg-transparent border-none cursor-pointer"
              >
                See All
              </button>
            </div>

            <div className="flex flex-col">
              {transactions.map((tx, index) => (
                <div key={tx.id}>
                  <div className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-[12px]"
                        style={{ backgroundColor: tx.color }}
                      />
                      <div className="flex flex-col">
                        <span className="text-[14px] font-medium text-white">{tx.name}</span>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[12px] text-[#515570]">{tx.category}</span>
                          <div className="w-[3px] h-[3px] rounded-full bg-[#515570]" />
                          <span className="text-[12px] text-[#515570]">{tx.date}</span>
                        </div>
                      </div>
                    </div>
                    <span
                      className={`text-[16px] font-semibold ${
                        tx.isPositive ? 'text-[#00d68f]' : 'text-white'
                      }`}
                    >
                      {tx.amount}
                    </span>
                  </div>
                  {index < transactions.length - 1 && (
                    <div className="h-px bg-[#202336]" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
