import { Schema, model, Types } from 'mongoose'

const teamSchema = new Schema({
  name: { type: String, required: true, unique: true },
  description: { type: String, default: '' },
  members: [{ type: Types.ObjectId, ref: 'User' }],
  createdAt: { type: Date, default: () => new Date() },
})

export const Team = model('Team', teamSchema)
