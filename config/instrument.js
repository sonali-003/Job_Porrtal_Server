import * as Sentry from "@sentry/node"

const dsn = process.env.SENTRY_DSN || "https://77a4187b1c836dcb38b3dc5326827a63@o4510611285803008.ingest.us.sentry.io/4510611300483072"

const integrations = [Sentry.mongooseIntegration()]
const sentryOptions = {
  dsn,
  integrations,
  sendDefaultPii: true,
}

try {
  const { nodeProfilingIntegration } = await import("@sentry/profiling-node")
  integrations.push(nodeProfilingIntegration())
  sentryOptions.profileSessionSampleRate = 1.0
  sentryOptions.profileLifecycle = "trace"
} catch (error) {
  console.warn("Sentry profiling disabled:", error.message)
}

Sentry.init(sentryOptions)
