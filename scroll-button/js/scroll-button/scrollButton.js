/**
 * Actualiza la visibilidad de un botón de desplazamiento basado en la posición de desplazamiento vertical.
 * @param {Object} options - Opciones para la funcionalidad del botón de desplazamiento.
 * @param {string} options.element - ID del elemento HTML del botón de desplazamiento.
 * @param {number} options.maxPixel - Valor máximo en píxeles para activar la visibilidad del botón.
 * @returns {void}
 */

export const scrollButton = ({ element, maxPixel }) => {
	const $btnScroll = document.getElementById(element)
	let currentPixel = window.pageYOffset

	currentPixel >= maxPixel
		? $btnScroll.classList.add('show-element')
		: $btnScroll.classList.remove('show-element')
}
