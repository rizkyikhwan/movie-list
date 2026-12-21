import { toStatusCode } from '~/utils/tmdb'

// Nuxt copies a thrown error into the SSR state. A raw axios error drags its
// request, socket and config (with the API key) along and overflows the
// serializer, so only a status and a message leave this interceptor.
export default function ({ $axios }) {
  $axios.onError((err) => {
    const status = err.response ? err.response.status : undefined
    const body = err.response && err.response.data
    const plain = new Error(
      (body && body.status_message) ||
        (status ? `TMDB request failed with status ${status}` : 'TMDB request failed')
    )
    plain.statusCode = toStatusCode(status)
    return Promise.reject(plain)
  })
}
