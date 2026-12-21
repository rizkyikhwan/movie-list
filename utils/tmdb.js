export const MAX_PAGE = 500

export const MOVIE_LISTS = ['popular', 'upcoming', 'top_rated']
export const TV_LISTS = ['popular', 'on_the_air', 'top_rated']

export function toPage(value) {
  const page = Number(value)
  return Number.isInteger(page) && page >= 1 ? Math.min(page, MAX_PAGE) : 1
}

// Bad request params from TMDB mean "page not found" for us; anything else is an upstream failure.
export function toStatusCode(upstreamStatus) {
  if ([400, 404, 422].includes(upstreamStatus)) return 404
  return 502
}

export function errorPage(err) {
  return {
    statusCode: (err && err.statusCode) || 500,
    message: (err && err.message) || 'Something went wrong',
  }
}
