import { formatRelative } from "date-fns"

export function formatDate(isoDate: string) {
	const now = new Date()
	const target = new Date(isoDate)
	return formatRelative(target, now)
}
