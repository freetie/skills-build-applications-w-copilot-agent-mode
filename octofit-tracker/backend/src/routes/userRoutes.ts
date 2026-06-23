import { Router } from 'express'
import { User } from '../models/User'

const router = Router()

router.get('/', async (req, res) => {
  const users = await User.find().lean()
  res.json(users)
})

router.post('/', async (req, res) => {
  const { username, email } = req.body
  const user = await User.create({ username, email })
  res.status(201).json(user)
})

export default router
