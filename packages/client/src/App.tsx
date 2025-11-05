import { useState } from "react"
import { formatDate } from "utils/dateHelpers"

function App() {
	const [pingResponse, setPingResponse] = useState<string>("")
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState<string>("")

	const handlePing = async () => {
		setLoading(true)
		setError("")
		try {
			const response = await fetch("/api/ping")
			const data = await response.json()
			setPingResponse(data.message)
		} catch (err) {
			setError("Failed to connect to server")
			console.error(err)
		} finally {
			setLoading(false)
		}
	}

	// Example usage of formatDate from utils
	const exampleDate = new Date().toISOString()
	const formattedDate = formatDate(exampleDate)

	return (
		<div style={{ padding: "2rem", fontFamily: "system-ui" }}>
			<h1>Multi-Stack Application</h1>

			<div style={{ marginTop: "2rem" }}>
				<h2>Date Helper Example</h2>
				<p>Current time: {formattedDate}</p>
			</div>

			<div style={{ marginTop: "2rem" }}>
				<h2>Server API Test</h2>
				<button onClick={handlePing} disabled={loading}>
					{loading ? "Pinging..." : "Ping Server"}
				</button>
				{pingResponse && (
					<p style={{ color: "green", marginTop: "1rem" }}>Response: {pingResponse}</p>
				)}
				{error && <p style={{ color: "red", marginTop: "1rem" }}>Error: {error}</p>}
			</div>
		</div>
	)
}

export default App
