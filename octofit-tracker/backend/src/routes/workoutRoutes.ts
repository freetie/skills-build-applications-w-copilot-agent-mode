import { Router } from 'express'
import { Workout } from '../models/Workout.js'

const router = Router()

router.get('/', async (req, res) => {
  const workouts = await Workout.find().lean()
  res.json({ workouts })
})

router.post('/', async (req, res) => {
  const workout = await Workout.create(req.body)
  res.status(201).json({ workout, message: 'Workout created' })
})

export default router
