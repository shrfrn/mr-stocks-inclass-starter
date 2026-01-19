'use strict'

var gChart = null

function onInit() {
    const elSymbol = document.querySelector('input')    
    elSymbol.addEventListener('input', debounce(onGetQuotes, 1000))
}

function onGetQuotes(ev) {
    console.log(ev)
	const symbol = ev.target.value
    if (!symbol) return

    adjustDisplay('loader')
	getQuotes(symbol, renderQuotes)
}

function renderQuotes(data) {
    if (!data) {
        adjustDisplay('no-results')
        return
    }

	const elList = document.querySelector('.quote-list')
	const strHtmls = data.map(
		quote => `
        <li>
            <span>${quote.date.slice(0, 10)}</span>
            <span>${quote.price}</span>
        </li>`,
	)

	elList.innerHTML = strHtmls.join('')
	renderChart(data)

    adjustDisplay('quotes')
}

function renderChart(data) {
	const ctx = document.querySelector('.chart canvas')

    if (gChart) gChart.destroy()

	gChart = new Chart(ctx, {
		type: 'bar',
		data: {
			labels: data.map(quote => quote.date),
			datasets: [
				{
					label: 'Closing Price',
					data: data.map(quote => quote.price),
					borderWidth: 1,
				},
			],
		},
		options: {
            maintainAspectRatio: false,
			scales: {
				y: {
					beginAtZero: false,
				},
			},
		},
	})
}

function adjustDisplay(state) {
    const elQuotes = document.querySelector('.quotes')
    const elLoader = document.querySelector('.loader')
    const elNoResults = document.querySelector('.no-results')

    elQuotes.classList.add('hidden')
    elLoader.classList.add('hidden')
    elNoResults.classList.add('hidden')

    const elCurrent = document.querySelector(`.${state}`)
    elCurrent.classList.remove('hidden')
}