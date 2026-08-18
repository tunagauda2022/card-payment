import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import WalletScreen from './screens/WalletScreen'
import CardDetailScreen from './screens/CardDetailScreen'
import AddCardScreen from './screens/AddCardScreen'
import TransactionHistoryScreen from './screens/TransactionHistoryScreen'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WalletScreen />} />
        <Route path="/card-detail" element={<CardDetailScreen />} />
        <Route path="/add-card" element={<AddCardScreen />} />
        <Route path="/transactions" element={<TransactionHistoryScreen />} />
      </Routes>
    </Router>
  )
}

export default App
