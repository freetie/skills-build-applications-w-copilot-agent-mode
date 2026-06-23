import { Schema, model, Types } from 'mongoose'

const activitySchema = new Schema({
  user: { type: Types.ObjectId, ref: 'User', required: true },
  type: { type: String, required: true },
  durationMinutes: { type: Number, required: true },
  caloriesBurned: { type: Number, required: true },
  date: { type: Date, required: true },
  notes: { type: String, default: '' },
})

export const Activity = model('Activity', activitySchema)
