import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import './App.css'
import { Navbar } from './components/Navbar'
import { PredictionForm } from './components/PredictionForm'
import { PredictionCard } from './components/PredictionCard'
import { HistoryChart } from './components/HistoryChart'

function App() {
  const [latestPrediction, setLatestPrediction] = useState(null)
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const api = useMemo(() => {
    const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000'
    return axios.create({ baseURL })
  }, [])

  async function fetchHistory() {
    try {
      setError('')
      const { data } = await api.get('/api/history?limit=50')
      setHistory(data.items || [])
    } catch (e) {
      setError('Failed to load history')
    }
  }

  useEffect(() => {
    fetchHistory()
  }, [])

  async function handlePredict(params) {
    try {
      setLoading(true)
      setError('')
      const { data } = await api.post('/api/predict', params)
      setLatestPrediction(data.prediction)
      await fetchHistory()
    } catch (e) {
      setError('Prediction failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <Navbar />
      <div className="container">
        <div className="left">
          <PredictionForm onSubmit={handlePredict} loading={loading} />
          {error && <div className="error">{error}</div>}
          {latestPrediction && <PredictionCard prediction={latestPrediction} />}
        </div>
        <div className="right">
          <HistoryChart items={history} />
        </div>
      </div>
    </div>
  )
}

export default App
