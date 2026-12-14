// Central logging. Replace the TODO with Azure Application Insights when it is configured.
// Example: import { ApplicationInsights } from "@microsoft/applicationinsights-web";
const sink = (level, message, context) => {
  if (process.env.NODE_ENV === "development") console[level === "error" ? "error" : "info"](`[${level}] ${message}`, context ?? "");
  // TODO(Azure): appInsights.trackTrace / trackException using NEXT_PUBLIC_APPINSIGHTS_CONNECTION_STRING
};
export const logEvent = (name, context) => sink("info", name, context);
export const logError = (error, context) => sink("error", error?.message || String(error), context);
export function installGlobalLogging() {
  if (typeof window === "undefined") return;
  window.addEventListener("error", (e) => logError(e.error || e.message, { source: "window.error" }));
  window.addEventListener("unhandledrejection", (e) => logError(e.reason, { source: "unhandledrejection" }));
}
