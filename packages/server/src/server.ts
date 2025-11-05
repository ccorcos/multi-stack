import cors from "cors"
import express from "express"
import path from "path"
import { fileURLToPath } from "url"
import { formatDate } from "utils/dateHelpers"
import { vite } from "./vite"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = 3001

app.use(cors())
app.use(express.json())

// API routes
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

import.meta.resolve("client/src/index.html")

async function startServer() {
	const isDev = process.env.NODE_ENV !== "production"

	app.use(
		await vite({
			prod: !isDev,
			dir: path.resolve(__dirname, "../../client"),
		})
	)

	app.listen(PORT, () => {
		console.log(`Server running on http://localhost:${PORT}`)
		console.log(
			`Serving client with Vite middleware (${isDev ? "dev mode with HMR" : "production mode"})`
		)
	})
}

startServer().catch((err) => {
	console.error("Failed to start server:", err)
	process.exit(1)
})
