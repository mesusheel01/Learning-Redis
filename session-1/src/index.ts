import express from 'express'
import mongoose from 'mongoose'
import Redis from 'ioredis'


const app = express()
const PORT = process.env.PORT || 3000
const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379")

app.use(express.json())

app.get('/redis', async (req, res) => {
    const reply = await redis.ping();
    res.json({ redis: reply })
})

app.get('/mongo', async (req, res) => {
    const url = process.env.MONGO_URL || "mongodb://localhost:27017/"
    if (mongoose.connection.readyState === 1) {
        await mongoose.connect(url)
    }
    res.json({ mongo: "connected", database: mongoose.connection.name })
})



app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`)
})