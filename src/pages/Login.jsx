import { useNavigate } from "react-router-dom"

function Login() {

  const navigate = useNavigate()

  const handleLogin = () => {

    navigate("/home")

  }

  return (

    <div className="h-screen flex justify-center items-center bg-slate-900">

      <div className="bg-slate-800 p-10 rounded w-96">

        <h1 className="text-3xl font-bold mb-5 text-yellow-400">
          Login
        </h1>

        <input
          type="text"
          placeholder="Enter Email"
          className="w-full p-3 mb-4 rounded bg-slate-700 outline-none"
        />

        <input
          type="password"
          placeholder="Enter Password"
          className="w-full p-3 mb-4 rounded bg-slate-700 outline-none"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-yellow-400 text-black p-3 rounded font-bold"
        >
          Login
        </button>

      </div>

    </div>

  )

}

export default Login