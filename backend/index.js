import express from "express"
import cors from "cors"

const app = express()
app.use(cors())
app.use(express.json())

const oneLiners = [
  "I'm not lazy, I'm on energy-saving mode.",
  "Common sense is not a gift—it's a punishment.",
  "I put the 'pro' in procrastinate.",
  "I'm not weird, I'm limited edition.",
  "My bed and I are perfect for each other, but my alarm clock keeps trying to break us up.",
  "I tried to be normal once. Worst two minutes ever.",
  "Brains are awesome—I wish everyone had one.",
  "I don't trip; I do random gravity checks.",
  "Sarcasm: my second favorite language.",
  "I'm not arguing, I'm just explaining why I'm right.",
]

app.get("/", (req, res) => {
  const randomChoice = oneLiners[Math.floor(oneLiners.length * Math.random())]
  res.send(randomChoice)
})

const PORT = 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
