import { Router } from 'express'
import { Leaderboard } from '../models/Leaderboard.js'

const router = Router()

router.get('/', async (req, res) => {
  const leaderboard = await Leaderboard.find().populate('user team').sort({ rank: 1 }).lean()
  res.json({ leaderboard })
})

export default router
