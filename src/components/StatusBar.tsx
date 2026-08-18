import { Signal, Wifi, Battery } from 'lucide-react'

export default function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 h-11">
      <span className="text-sm font-semibold text-white">9:41</span>
      <div className="flex items-center gap-2">
        <Signal size={16} color="white" />
        <Wifi size={16} color="white" />
        <Battery size={20} color="white" />
      </div>
    </div>
  )
}
