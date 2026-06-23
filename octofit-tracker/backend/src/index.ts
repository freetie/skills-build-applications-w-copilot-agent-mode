import express from 'express'
import mongoose from 'mongoose'
import { getApiUrl, getMongoUrl, SERVER_PORT } from './config.js'
import userRoutes from './routes/userRoutes.js'
import teamRoutes from './routes/teamRoutes.js'
import activityRoutes from './routes/activityRoutes.js'
import leaderboardRoutes from './routes/leaderboardRoutes.js'
import workoutRoutes from './routes/workoutRoutes.js'

const PORT = SERVER_PORT
const MONGO_URL = getMongoUrl()
const API_URL = getApiUrl(PORT)

const app = express()

app.use(express.json())
app.use('/api/users', userRoutes)
app.use('/api/teams', teamRoutes)
app.use('/api/activities', activityRoutes)
app.use('/api/leaderboard', leaderboardRoutes)
app.use('/api/workouts', workoutRoutes)

app.get('/health', (req, res) => {
  res.json({ status: 'ok', apiUrl: API_URL })
})

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to OctoFit Tracker API', apiUrl: API_URL })
})

async function startServer() {
  try {
    await mongoose.connect(MONGO_URL)
    console.log('Connected to MongoDB', MONGO_URL)

    app.listen(PORT, () => {
      console.log(`OctoFit Tracker backend listening on ${API_URL}`)
    })
  } catch (error) {
    console.error('Failed to start server', error)
    process.exit(1)
  }
}

startServer()
