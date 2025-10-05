export function PredictionCard({ prediction }) {
  if (!prediction) return null

  const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
  const createdAt = prediction.createdAt ? new Date(prediction.createdAt) : new Date()
  const when = createdAt.toLocaleString()

  return (
    <div className="card" style={{ marginTop: 12 }}>
      <h3 style={{ marginTop: 0, marginBottom: 8 }}>Predicted Gold Price</h3>
      <div style={{ fontSize: 36, fontWeight: 700, marginBottom: 8 }}>
        {currency.format(Number(prediction.predictedPrice || 0))}
      </div>
      <div style={{ fontSize: 12, color: '#94a3b8' }}>at {when}</div>
      <div style={{ marginTop: 12, fontSize: 14 }}>
        <div>Date: {new Date(prediction.date).toLocaleDateString()}</div>
        <div>USD Index: {prediction.usdIndex}</div>
        <div>Oil Price: {prediction.oilPrice}</div>
        <div>Interest Rate: {prediction.interestRate}%</div>
      </div>
    </div>
  )
}
