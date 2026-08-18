import { Search, Calendar } from 'lucide-react'
import StatusBar from '../components/StatusBar'
import BottomNav from '../components/BottomNav'

const categories = ['All', 'Shopping', 'Food', 'Salary', 'Utilities']

const barData = [
  { day: 'Mon', height: 33 },
  { day: 'Tue', height: 58 },
  { day: 'Wed', height: 22 },
  { day: 'Thu', height: 80 },
  { day: 'Fri', height: 47 },
  { day: 'Sat', height: 69 },
  { day: 'Sun', height: 15 },
]

const transactions = [
  {
    id: 1,
    name: 'Apple Store',
    category: 'Shopping',
    date: 'Oct 26, 2:15 PM',
    amount: '-$1299.00',
    isPositive: false,
    color: '#333',
  },
  {
    id: 2,
    name: 'Salary Deposit',
    category: 'Salary',
    date: 'Oct 25, 8:00 AM',
    amount: '+$4500.00',
    isPositive: true,
    color: '#1a3a2a',
  },
  {
    id: 3,
    name: 'Uber Ride',
    category: 'Utilities',
    date: 'Oct 24, 7:12 PM',
    amount: '-$24.50',
    isPositive: false,
    color: '#1a1a2a',
  },
  {
    id: 4,
    name: 'Starbucks Coffee',
    category: 'Food',
    date: 'Oct 24, 9:30 AM',
    amount: '-$12.40',
    isPositive: false,
    color: '#2a2a1a',
  },
]

export default function TransactionHistoryScreen() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0a0b10] justify-between">
      <div className="flex flex-col">
        <StatusBar />

        {/* Header */}
        <div className="flex items-center justify-between px-6 h-14">
          <h1 className="text-[22px] font-semibold text-white">Transactions</h1>
          <button className="w-9 h-9 rounded-full bg-[#121420] flex items-center justify-center border-none cursor-pointer">
            <Calendar size={20} color="#8f95b2" />
          </button>
        </div>

        {/* Content */}
        <div className="flex flex-col px-6 pt-3">
          {/* Search Bar */}
          <div className="h-11 bg-[#121420] rounded-[12px] flex items-center px-4 gap-3 border border-[#202336]">
            <Search size={18} color="#515570" />
            <span className="text-[14px] text-[#515570]">Search transactions, merchants...</span>
          </div>

          {/* Segmented Control */}
          <div className="flex mt-5 bg-[#121420] rounded-[12px] h-10 p-[3px]">
            <button className="flex-1 rounded-[10px] bg-[#202336] flex items-center justify-center border-none cursor-pointer">
              <span className="text-[12px] font-semibold text-white">Weekly</span>
            </button>
            <button className="flex-1 rounded-[10px] bg-transparent flex items-center justify-center border-none cursor-pointer">
              <span className="text-[12px] font-medium text-[#515570]">Monthly</span>
            </button>
            <button className="flex-1 rounded-[10px] bg-transparent flex items-center justify-center border-none cursor-pointer">
              <span className="text-[12px] font-medium text-[#515570]">Yearly</span>
            </button>
          </div>

          {/* Spending Analytics Card */}
          <div className="mt-6 bg-[#121420] rounded-[16px] p-4">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[12px] font-medium text-[#8f95b2] uppercase">
                Total Weekly Spent
              </span>
              <span className="text-[16px] font-semibold text-white">$445.00</span>
            </div>

            {/* Bar Chart */}
            <div className="flex items-end justify-between h-[100px]">
              {barData.map((bar) => (
                <div key={bar.day} className="flex flex-col items-center gap-2 flex-1">
                  <div
                    className="w-5 rounded-[4px] bg-gradient-to-t from-[#00f0ff] to-[#00a0aa]"
                    style={{ height: `${bar.height}px` }}
                  />
                  <span className="text-[10px] text-[#515570]">{bar.day}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Category Scroller */}
          <div className="flex gap-2 mt-6 overflow-x-auto scrollbar-hide">
            {categories.map((cat, index) => (
              <button
                key={cat}
                className={`px-4 py-2 rounded-full border-none cursor-pointer whitespace-nowrap ${
                  index === 0
                    ? 'bg-[#00f0ff] text-[#0a0b10]'
                    : 'bg-[#121420] text-[#8f95b2]'
                } text-[12px] font-medium`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* History Feed */}
          <div className="mt-6">
            <span className="text-[12px] font-medium text-[#8f95b2] uppercase">History</span>

            <div className="flex flex-col mt-3">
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
