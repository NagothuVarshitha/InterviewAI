const STORAGE_KEY = 'interviewai_token'

export function setToken(token) {
  window.localStorage.setItem(STORAGE_KEY, token)
}

export function getToken() {
  return window.localStorage.getItem(STORAGE_KEY)
}

export function clearToken() {
  window.localStorage.removeItem(STORAGE_KEY)
}

export function authHeader() {
  const token = getToken()
  return token ? { Authorization: `Bearer ${token}` } : {}
}
