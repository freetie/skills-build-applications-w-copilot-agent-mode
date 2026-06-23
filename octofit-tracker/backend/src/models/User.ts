import { Schema, model } from 'mongoose'

const userSchema = new Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  displayName: { type: String, default: '' },
  createdAt: { type: Date, default: () => new Date() },
})

export const User = model('User', userSchema)
