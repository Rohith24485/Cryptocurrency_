import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts"

function CryptoChart({ coins }) {

  const chartData = coins.slice(0, 10).map((coin) => ({
    name: coin.symbol.toUpperCase(),
    price: coin.current_price
  }))

  return (

    <div className="p-5">

      <h1 className="text-3xl font-bold text-yellow-400 mb-5">
        Crypto Market Chart 📈
      </h1>

      <div className="bg-slate-800 p-5 rounded-lg">

        <ResponsiveContainer width="100%" height={400}>

          <LineChart data={chartData}>

            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="price"
              stroke="#facc15"
              strokeWidth={3}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>

  )

}

export default CryptoChart