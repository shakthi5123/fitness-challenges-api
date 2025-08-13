import express from "express"
import challengesRouter from "./routes/challenges.js"

const app = express()
const port = 3000

app.use(express.json())
app.use("/challenges", challengesRouter)

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
})

