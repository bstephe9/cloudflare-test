import axios from "axios"
import { useEffect, useState } from "react"

function App() {
  const [text, setText] = useState("")

  const getText = async () => {
    const response = await axios.get("http://localhost:3001/")
    return response.data
  }

  const updateText = () => {
    getText().then((text) => setText(text))
  }

  useEffect(() => {
    updateText()
  }, [])

  return (
    <>
      <h1 className="min-h-28 text-2xl font-bold">{text}</h1>
      <button
        className="cursor-pointer rounded-4xl border-3 border-blue-700 bg-blue-500 p-2 text-2xl font-bold text-white"
        onClick={updateText}
      >
        Update text
      </button>
    </>
  )
}

export default App
