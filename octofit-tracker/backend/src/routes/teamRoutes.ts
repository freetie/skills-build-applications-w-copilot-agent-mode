import { Router } from 'express'
import { Team } from '../models/Team.js'

const router = Router()

router.get('/', async (req, res) => {
  const teams = await Team.find().populate('members').lean()
  res.json({ teams })
})

router.post('/', async (req, res) => {
  const team = await Team.create(req.body)
  res.status(201).json({ team, message: 'Team created' })
})

export default router
