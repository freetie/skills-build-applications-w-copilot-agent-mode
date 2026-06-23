import { Schema, model } from 'mongoose'

const userSchema = new Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: () => new Date() },
})

export const User = model('User', userSchema)
