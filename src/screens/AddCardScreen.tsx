import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import StatusBar from '../components/StatusBar'
import BottomNav from '../components/BottomNav'
import CreditCard from '../components/CreditCard'

export default function AddCardScreen() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col min-h-screen bg-[#0a0b10] justify-between">
      <div className="flex flex-col">
        <StatusBar />

        {/* Header */}
        <div className="flex items-center px-6 h-14">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="w-8 h-8 rounded-full bg-[#121420] flex items-center justify-center border-none cursor-pointer"
            >
              <ChevronLeft size={16} color="white" />
            </button>
            <h1 className="text-[22px] font-semibold text-white">Add New Card</h1>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col px-6 pt-3">
          {/* Card Preview */}
          <CreditCard
            variant="teal"
            cardName="Teal Metal"
            cardNumber="4532 9012 8847 ••••"
            cardholder="ALEXANDER VANE"
            expires="04/31"
          />

          {/* Form Fields */}
          <div className="flex flex-col gap-5 mt-7">
            {/* Cardholder Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-medium text-[#8f95b2] uppercase tracking-wide">
                Cardholder Name
              </label>
              <div className="h-12 bg-[#121420] rounded-[12px] flex items-center px-4 border border-[#202336]">
                <span className="text-[14px] font-medium text-white">ALEXANDER VANE</span>
              </div>
            </div>

            {/* Card Number */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-medium text-[#8f95b2] uppercase tracking-wide">
                Card Number
              </label>
              <div className="h-12 bg-[#121420] rounded-[12px] flex items-center px-4 border border-[#00f0ff]">
                <span className="text-[14px] font-medium text-white">4532 9012 8847</span>
                <div className="w-[2px] h-4 bg-[#00f0ff] ml-0.5 animate-pulse" />
              </div>
            </div>

            {/* Expiry & CVV Row */}
            <div className="flex gap-4">
              <div className="flex-1 flex flex-col gap-1.5">
                <label className="text-[12px] font-medium text-[#8f95b2] uppercase tracking-wide">
                  Expiry Date
                </label>
                <div className="h-12 bg-[#121420] rounded-[12px] flex items-center px-4 border border-[#202336]">
                  <span className="text-[14px] font-medium text-white">04 / 31</span>
                </div>
              </div>
              <div className="flex-1 flex flex-col gap-1.5">
                <label className="text-[12px] font-medium text-[#8f95b2] uppercase tracking-wide">
                  CVV Security Code
                </label>
                <div className="h-12 bg-[#121420] rounded-[12px] flex items-center px-4 border border-[#202336]">
                  <span className="text-[14px] font-medium text-white">•••</span>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <button className="mt-8 w-full h-[52px] bg-[#00f0ff] rounded-[14px] flex items-center justify-center border-none cursor-pointer">
            <span className="text-[16px] font-semibold text-[#0a0b10]">
              Generate Secure Virtual Card
            </span>
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
