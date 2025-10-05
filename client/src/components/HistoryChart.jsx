import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'

export function HistoryChart({ items }) {
  const data = (items || []).slice().reverse().map((it) => ({
    time: new Date(it.createdAt || it.updatedAt || it.date).toLocaleString(),
    price: Number(it.predictedPrice || 0),
  }))

  return (
    <div className="card">
      <h3 style={{ marginTop: 0 }}>Historical Predictions</h3>
      {data.length === 0 ? (
        <div style={{ color: '#94a3b8' }}>No data yet. Make a prediction to see the chart.</div>
      ) : (
        <ResponsiveContainer width="100%" height={360}>
          <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
            <XAxis dataKey="time" tick={{ fontSize: 12 }} minTickGap={24} />
            <YAxis tick={{ fontSize: 12 }} domain={["auto", "auto"]} />
            <Tooltip />
            <Line type="monotone" dataKey="price" stroke="#60a5fa" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
