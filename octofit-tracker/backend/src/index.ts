import express from 'express'
import mongoose from 'mongoose'
import userRoutes from './routes/userRoutes.js'

const PORT = Number(process.env.PORT ?? 8000)
const MONGO_URL = process.env.MONGO_URL ?? 'mongodb://localhost:27017/octofit-tracker'

const app = express()

app.use(express.json())
app.use('/api/users', userRoutes)

app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to OctoFit Tracker API' })
})

async function startServer() {
  try {
    await mongoose.connect(MONGO_URL)
    console.log('Connected to MongoDB')

    app.listen(PORT, () => {
      console.log(`OctoFit Tracker backend listening on http://localhost:${PORT}`)
    })
  } catch (error) {
    console.error('Failed to start server', error)
    process.exit(1)
  }
}

startServer()
