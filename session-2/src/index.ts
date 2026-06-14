import express from 'express'
import Redis from 'ioredis'

const app = express()
const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379")
const BANNER_KEY = 'app:banner'

app.use(express.json())


app.post('/banner', async (req, res) => {
    await redis.set(BANNER_KEY, req.body.message! || "Welcome to our website");
    res.json({
        success: true
    })
})

app.get('/banner', async (req, res) => {
    const banner = await redis.get(BANNER_KEY);
    res.json({
        banner
    })
})
app.delete('/banner', async (req, res) => {
    await redis.del(BANNER_KEY)
    res.json({
        msg: "Banner deleted"
    })
})

app.get("/banner/exists", async (req, res) => {
    const exists = await redis.exists(BANNER_KEY);
    res.json({
        exists: Boolean(exists)
    })
})
app.listen(3000, () => {
    console.log("Server is running on port 3000")
})
