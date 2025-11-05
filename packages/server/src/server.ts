import cors from "cors"
import express from "express"
import { formatDate } from "utils/dateHelpers"

const app = express()
const PORT = 3001

app.use(cors())
app.use(express.json())

app.get("/api/ping", (req, res) => {
	const timestamp = new Date().toISOString()
	const formattedTime = formatDate(timestamp)

	res.json({
		message: "pong",
		timestamp,
		formattedTime,
		server: "multi-stack-server",
	})
})

app.listen(PORT, () => {
	console.log(`Server running on http://localhost:${PORT}`)
})
