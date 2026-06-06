import { useEffect, useState } from "react"
import axios from "axios"

import Navbar from "../components/Navbar"
import CryptoTable from "../components/CryptoTable"
import CryptoChart from "../components/CryptoChart"

function Home() {

  const [coins, setCoins] = useState([])
  const [search, setSearch] = useState("")

  useEffect(() => {

    fetchCoins()

  }, [])

  const fetchCoins = async () => {

    const response = await axios.get(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=inr"
    )

    setCoins(response.data)

  }

  const filteredCoins = coins.filter((coin) =>
    coin.name.toLowerCase().includes(search.toLowerCase())
  )

  return (

    <div>

      <Navbar
        search={search}
        setSearch={setSearch}
      />

        <CryptoTable coins={filteredCoins} />
        <CryptoChart coins={filteredCoins} />

    </div>

  )

}

export default Home