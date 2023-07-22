import { scrollButton } from './scroll-button/scrollButton.js'

const options = {
	element: 'btn-scroll',
	maxPixel: 50,
}

document.addEventListener('DOMContentLoaded', () => {
	document.addEventListener('scroll', () => {
		scrollButton(options)
	})
})
