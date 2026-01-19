'use strict'

const KEY = 'quotes'
const CACHE_TIMEOUT = 10_000

function getQuotes(symbol, cb) {
    const cache = loadFromStorage(KEY) || {}

    if (cache[symbol]) {
        if (Date.now() - cache[symbol].ts < CACHE_TIMEOUT) {
            return cb(cache[symbol].quotes)
        }
    }
        
    console.log('Fetching from network...')

    const apiKey = '30o6WIqkke5zq1mfL0S6YF05n10DJe4o'
    const url = `https://api.massive.com/v2/aggs/ticker/${symbol}/range/1/day/2025-12-03/2025-12-28?adjusted=true&sort=asc&limit=120&apiKey=${apiKey}`

    get(url, rawData => {
        if (rawData.resultsCount === 0) return cb()

        const data = rawData.results.map(result => {
            return {
                price: result.c.toFixed(2),
                date: new Date(result.t).toISOString()
            }
        })
        cache[symbol] = {
            ts: Date.now(),
            quotes: data,
        }
        saveToStorage(KEY, cache)
        cb(data)
    })
}