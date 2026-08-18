import { useNavigate } from 'react-router-dom'
import { BellDot } from 'lucide-react'
import StatusBar from '../components/StatusBar'
import BottomNav from '../components/BottomNav'
import CreditCard from '../components/CreditCard'

export default function WalletScreen() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col min-h-screen bg-[#0a0b10] justify-between">
      {/* Top section */}
      <div className="flex flex-col">
        <StatusBar />

        {/* Header */}
        <div className="flex items-center justify-between px-6 h-14">
          <h1 className="text-[22px] font-semibold text-white">My Wallet</h1>
          <button className="w-9 h-9 rounded-full bg-[#121420] flex items-center justify-center border-none cursor-pointer">
            <BellDot size={20} color="#8f95b2" />
          </button>
        </div>

        {/* Wallet Content */}
        <div className="flex flex-col gap-7 px-6 pt-3">
          {/* Balance Summary */}
          <div className="flex flex-col gap-1.5">
            <span className="text-[12px] font-medium text-[#8f95b2] uppercase">
              Total Available Balance
            </span>
            <span className="text-[36px] font-bold text-white">$58,420.90</span>
            <div className="flex items-center gap-2">
              <span className="bg-[rgba(0,240,255,0.12)] text-[#00f0ff] text-[12px] font-semibold px-2 py-1 rounded-[6px]">
                +2.4% this week
              </span>
              <span className="text-[#515570] text-[12px] font-medium">+$1,340.00</span>
            </div>
          </div>

          {/* Fanned Card Deck */}
          <div
            className="relative h-[290px] cursor-pointer"
            onClick={() => navigate('/card-detail')}
          >
            {/* Front card (obsidian) */}
            <div className="absolute top-0 left-0 right-0 z-30">
              <CreditCard
                variant="obsidian"
                cardName="Gold VIP"
                cardNumber="•••• •••• •••• 8824"
                cardholder="ALEXANDER VANE"
                expires="12/28"
              />
            </div>
            {/* Middle card (teal) */}
            <div className="absolute top-[30px] left-0 right-0 z-20">
              <CreditCard
                variant="teal"
                cardName="Teal Metal"
                cardNumber="•••• •••• •••• 1058"
                cardholder="ALEXANDER VANE"
                expires="04/29"
                className="opacity-70"
                rotation={-2}
              />
            </div>
            {/* Back card (gold) */}
            <div className="absolute top-[60px] left-0 right-0 z-10">
              <CreditCard
                variant="gold"
                cardName="Gold Elite"
                cardNumber="•••• •••• •••• 4492"
                cardholder="ALEXANDER VANE"
                expires="09/30"
                className="opacity-50"
                rotation={4}
              />
            </div>
          </div>

          {/* Quick Stats */}
          <div className="flex gap-4">
            <div className="flex-1 bg-[#121420] rounded-[16px] p-4 flex flex-col gap-2">
              <span className="text-[12px] font-medium text-[#8f95b2]">Monthly Spending</span>
              <span className="text-[16px] font-semibold text-white">$4,821.50</span>
            </div>
            <div className="flex-1 bg-[#121420] rounded-[16px] p-4 flex flex-col gap-2">
              <span className="text-[12px] font-medium text-[#8f95b2]">Active Subscriptions</span>
              <span className="text-[16px] font-semibold text-[#00f0ff]">12 Services</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  )
}
