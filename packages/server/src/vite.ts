import { createServer } from "vite"

export async function vite(args: { prod: boolean; dir: string }) {
	// import react from "@vitejs/plugin-react"
	// import { defineConfig } from "vite"

	// export default defineConfig({
	// 	plugins: [react()],
	// })

	// Always use Vite middleware - no build step needed!
	const vite = await createServer({
		server: {
			middlewareMode: true,
			hmr: !args.prod,
		},
		appType: "spa",
		root: args.dir,
		logLevel: args.prod ? "error" : "info",
	})

	return vite.middlewares
}
