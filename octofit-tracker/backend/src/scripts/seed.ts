import mongoose from 'mongoose'
import { User } from '../models/User.js'
import { Team } from '../models/Team.js'
import { Activity } from '../models/Activity.js'
import { Workout } from '../models/Workout.js'
import { Leaderboard } from '../models/Leaderboard.js'

const MONGO_URL = process.env.MONGO_URL ?? 'mongodb://localhost:27017/octofit_db'

async function seed() {
  console.log('Seed the octofit_db database with test data')

  await mongoose.connect(MONGO_URL)
  console.log('Connected to MongoDB for seeding:', MONGO_URL)

  await Promise.all([
    User.deleteMany({}),
    Team.deleteMany({}),
    Activity.deleteMany({}),
    Workout.deleteMany({}),
    Leaderboard.deleteMany({}),
  ])

  const users = await User.create([
    { username: 'nina_runner', email: 'nina@example.com' },
    { username: 'sam_strong', email: 'sam@example.com' },
    { username: 'maya_mover', email: 'maya@example.com' },
  ])

  const teams = await Team.create([
    {
      name: 'Peak Performers',
      description: 'A team of high intensity athletes',
      members: [users[0]._id, users[1]._id],
    },
    {
      name: 'Morning Movers',
      description: 'Early risers tracking daily activity',
      members: [users[2]._id],
    },
  ])

  const workouts = await Workout.create([
    {
      title: 'HIIT Blast',
      description: 'High intensity interval training for strength and endurance.',
      difficulty: 'advanced',
      durationMinutes: 30,
      recommendedFor: [users[0]._id, users[1]._id],
    },
    {
      title: 'Core Flow',
      description: 'Core-strengthening routine suitable for all levels.',
      difficulty: 'intermediate',
      durationMinutes: 25,
      recommendedFor: [users[2]._id],
    },
  ])

  const activities = await Activity.create([
    {
      user: users[0]._id,
      type: 'Running',
      durationMinutes: 45,
      caloriesBurned: 520,
      date: new Date('2026-06-21T07:00:00Z'),
      notes: 'Morning tempo run around the park',
    },
    {
      user: users[1]._id,
      type: 'Strength Training',
      durationMinutes: 60,
      caloriesBurned: 680,
      date: new Date('2026-06-22T18:30:00Z'),
      notes: 'Upper body session with weights',
    },
    {
      user: users[2]._id,
      type: 'Yoga',
      durationMinutes: 40,
      caloriesBurned: 210,
      date: new Date('2026-06-22T06:15:00Z'),
      notes: 'Vinyasa flow to start the day',
    },
  ])

  const leaderboardEntries = await Leaderboard.create([
    {
      user: users[1]._id,
      team: teams[0]._id,
      score: 1280,
      rank: 1,
    },
    {
      user: users[0]._id,
      team: teams[0]._id,
      score: 1145,
      rank: 2,
    },
    {
      user: users[2]._id,
      team: teams[1]._id,
      score: 980,
      rank: 3,
    },
  ])

  console.log('Seed data created:', {
    users: users.length,
    teams: teams.length,
    workouts: workouts.length,
    activities: activities.length,
    leaderboard: leaderboardEntries.length,
  })

  await mongoose.disconnect()
  console.log('Seeding complete and disconnected from MongoDB')
}

seed().catch((error) => {
  console.error('Seeding failed:', error)
  process.exit(1)
})
