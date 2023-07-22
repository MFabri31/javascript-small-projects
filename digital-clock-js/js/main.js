const btnStart = document.querySelector('.btn-start'),
	btnStop = document.querySelector('.btn-stop'),
	display = document.querySelector('.display')

let interval

const stopInterval = () => clearInterval(interval)

const getCurrentHour = () => {
	const date = new Date()
	return `${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`
}

document.addEventListener('click', evt => {
	if (evt.target.matches('.btn-start')) {
		interval = setInterval(() => {
			display.textContent = getCurrentHour()
		}, 1000)

		btnStart.disabled = true
	}

	if (evt.target.matches('.btn-stop')) {
		stopInterval()
		display.textContent = ''
		btnStart.disabled = false
	}
})
