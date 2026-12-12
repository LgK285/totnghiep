export async function submitRsvp(payload) {
  // Frontend-only handler. Replace this body with an API call later.
  await new Promise((resolve) => {
    window.setTimeout(resolve, 500)
  })
  return {
    ok: true,
    storedRemotely: false,
    receivedAt: new Date().toISOString(),
    payload,
  }
}
