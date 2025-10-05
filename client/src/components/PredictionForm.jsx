import { useState } from 'react'

export function PredictionForm({ onSubmit, loading }) {
  const today = new Date().toISOString().slice(0, 10)
  const [form, setForm] = useState({
    date: today,
    usdIndex: '100',
    oilPrice: '85',
    interestRate: '2',
  })

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const payload = {
      date: form.date,
      usdIndex: parseFloat(form.usdIndex),
      oilPrice: parseFloat(form.oilPrice),
      interestRate: parseFloat(form.interestRate),
    }
    onSubmit?.(payload)
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h3 style={{ marginTop: 0 }}>Enter Parameters</h3>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input id="date" name="date" type="date" value={form.date} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="usdIndex">USD Index</label>
          <input id="usdIndex" name="usdIndex" type="number" step="0.01" value={form.usdIndex} onChange={handleChange} required />
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="oilPrice">Oil Price (USD)</label>
          <input id="oilPrice" name="oilPrice" type="number" step="0.01" value={form.oilPrice} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="interestRate">Interest Rate (%)</label>
          <input id="interestRate" name="interestRate" type="number" step="0.01" value={form.interestRate} onChange={handleChange} required />
        </div>
      </div>
      <div style={{ marginTop: 12 }}>
        <button type="submit" disabled={loading}>
          {loading ? 'Predicting…' : 'Predict Price'}
        </button>
      </div>
    </form>
  )
}
