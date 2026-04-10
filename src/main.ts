import './style.css'
import { createIcons, icons } from "lucide"
import hotkeys from "hotkeys-js"
createIcons({ icons })

let count: number = 0
const storedCount = localStorage.getItem("count")
if (storedCount !== null && storedCount.trim() !== "") {
	const parsedCount = Number(storedCount)
	if (!isNaN(parsedCount) && parsedCount >= 0) {
		count = parsedCount
	}
}

const undoHistory: Array<number> = []
const redoHistory: Array<number> = []
const MAX_HISTORY_SIZE = 50

hotkeys('ctrl+z', (e) => {
	e.preventDefault()
	if (undoHistory.length === 0) { return }
	const previousCount = count
	const newCount = undoHistory.pop()!
	if (newCount < 0) return
	count = newCount
	redoHistory.push(previousCount)
	if (redoHistory.length > MAX_HISTORY_SIZE) {
		redoHistory.shift()
	}
	updateCounter()
})

hotkeys('ctrl+shift+z,ctrl+y', (e) => {
	e.preventDefault()
	if (redoHistory.length === 0) { return }
	const nextCount = redoHistory.pop()!
	if (nextCount < 0) return
	undoHistory.push(count)
	count = nextCount
	if (undoHistory.length > MAX_HISTORY_SIZE) {
		undoHistory.shift()
	}
	updateCounter()
})

const addToHistory = (history: Array<number>, value: number) => {
	if (history.length === 0 || history[history.length - 1] !== value) {
		history.push(value)
		if (history.length > MAX_HISTORY_SIZE) {
			history.shift()
		}
	}
}

const clearHistory = () => {
	undoHistory.length = 0
	redoHistory.length = 0
}

const updateCounter = () => {
	if (!document.querySelector("#count")) { return }
	console.log(undoHistory, redoHistory)
	document.querySelector("#count")!.textContent = count.toString()
	localStorage.setItem("count", count.toString())
}

if (document.querySelector("#count-increment")) {
	document.querySelector("#count-increment")!.addEventListener("click", (e) => {
		e.preventDefault()
		addToHistory(undoHistory, count)
		redoHistory.length = 0
		count++
		updateCounter()
	})
}

if (document.querySelector("#count-decrement")) {
	document.querySelector("#count-decrement")!.addEventListener("click", (e) => {
		e.preventDefault()
		if (count > 0) {
			addToHistory(undoHistory, count)
			redoHistory.length = 0
			count--
		}
		updateCounter()
	})
}


if (document.querySelector("#count-reset")) {
	document.querySelector("#count-reset")!.addEventListener("click", (e) => {
		e.preventDefault()
		if (document.querySelector("#dialog-reset")) {
			document.querySelector<HTMLDialogElement>("#dialog-reset")!.showModal()
		}
	})
}

if (document.querySelector("#dialog-option-reset")) {
	document.querySelector("#dialog-option-reset")!.addEventListener("click", (e) => {
		e.preventDefault()
		if (count !== 0) {
			addToHistory(undoHistory, count)
		}
		count = 0
		clearHistory()
		updateCounter()
		
		if (document.querySelector("#dialog-reset")) {
			document.querySelector<HTMLDialogElement>("#dialog-reset")!.close()
		}
	})
}


if (document.querySelector("#dialog-option-cancel")) {
	document.querySelector("#dialog-option-cancel")!.addEventListener("click", (e) => {
		e.preventDefault()
		if (document.querySelector("#dialog-reset")) {
			document.querySelector<HTMLDialogElement>("#dialog-reset")!.close()
		}
	})
}

updateCounter()
