export const SERVER_PORT = Number(process.env.PORT ?? 8000)

export function getApiUrl(port = SERVER_PORT) {
  if (process.env.CODESPACE_NAME) {
    return `https://${process.env.CODESPACE_NAME}-${port}.githubpreview.dev`
  }

  return `http://localhost:${port}`
}

export function getMongoUrl() {
  return process.env.MONGO_URL ?? 'mongodb://localhost:27017/octofit_db'
}
