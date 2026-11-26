import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
dotenv.config()

const app = express()
app.use(express.json({ limit: '20kb' }))
app.use(cors({ origin: process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',') : true }))

const wishSchema = new mongoose.Schema({
  message: { type: String, required: true, maxlength: 500 },
  createdAt: { type: Date, default: Date.now }
})
const Wish = mongoose.model('Wish', wishSchema)

app.get('/api/health', (_req, res) => res.json({ ok: true, message: 'Birthday surprise API is alive ✿' }))
app.post('/api/wishes', async (req, res) => {
  try {
    const message = String(req.body.message || '').trim()
    if (!message) return res.status(400).json({ error: 'Please write a wish first.' })
    if (message.length > 500) return res.status(400).json({ error: 'Keep your wish under 500 characters.' })
    if (mongoose.connection.readyState !== 1) return res.status(503).json({ error: 'Wish box is not connected yet. Your surprise still works without it.' })
    const saved = await Wish.create({ message })
    res.status(201).json({ ok: true, id: saved._id })
  } catch {
    res.status(500).json({ error: 'Could not save the wish. Please try again.' })
  }
})

const PORT = process.env.PORT || 5000
if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection failed:', err.message))
} else {
  console.log('MONGODB_URI missing: API health works; database wish-box is disabled.')
}
app.listen(PORT, () => console.log(`API listening on ${PORT}`))
