function CryptoTable({ coins }) {

  return (

    <div className="p-5 overflow-x-auto">

      <table className="w-full">

        <thead>

          <tr className="border-b border-gray-700">

            <th className="p-3 text-left">Coin</th>
            <th className="p-3 text-left">Price</th>
            <th className="p-3 text-left">Market Cap</th>

          </tr>

        </thead>

        <tbody>

          {coins.map((coin) => (

            <tr
              key={coin.id}
              className="border-b border-gray-800 hover:bg-slate-800"
            >

              <td className="p-3 flex items-center gap-3">

                <img
                  src={coin.image}
                  className="w-8"
                />

                {coin.name}

              </td>

              <td className="p-3">
                ₹{coin.current_price.toLocaleString("en-IN")}
              </td>

            <td className="p-3">
                {coin.market_cap >= 1000000000000
                ? `₹${(coin.market_cap / 1000000000000).toFixed(2)}T`
                : coin.market_cap >= 1000000000
                ? `₹${(coin.market_cap / 1000000000).toFixed(2)}B`
                : `₹${(coin.market_cap / 1000000).toFixed(2)}M`
                }

            </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  )

}

export default CryptoTable