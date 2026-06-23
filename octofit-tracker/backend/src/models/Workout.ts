import { Schema, model, Types } from 'mongoose'

const workoutSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  difficulty: { type: String, required: true, enum: ['beginner', 'intermediate', 'advanced'] },
  durationMinutes: { type: Number, required: true },
  createdAt: { type: Date, default: () => new Date() },
  recommendedFor: [{ type: Types.ObjectId, ref: 'User' }],
})

export const Workout = model('Workout', workoutSchema)
