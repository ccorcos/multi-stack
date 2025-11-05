import { assert, describe, it } from "vitest"
import { add } from "./math"

describe("math", () => {
	it("adds two numbers", () => {
		const result = add(1, 2)
		assert.equal(result, 3)
	})
})
