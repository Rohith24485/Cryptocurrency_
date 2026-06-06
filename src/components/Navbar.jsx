import { useNavigate } from "react-router-dom"

function Navbar({ search, setSearch }) {

  const navigate = useNavigate()

  const handleLogout = () => {

     alert("Logout Successfully ✅")

     navigate("/")

  }

  return (

    <div className="bg-slate-900 p-5 flex justify-between items-center">

      <h1 className="text-3xl font-bold text-yellow-400">
        CryptoX
      </h1>

      <div className="flex gap-3">

        <input
          type="text"
          placeholder="Search Coin..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-2 rounded bg-slate-700 outline-none"
        />

        <button
          onClick={handleLogout}
          className="bg-red-500 px-4 py-2 rounded font-bold"
        >
          Logout
        </button>

      </div>

    </div>

  )

}

export default Navbar