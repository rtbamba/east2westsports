import { G as rejectReport, F as relayFallbackFetch, H as createRequestQueue } from "../reports-HmAjNV1v.js";
import { l as getMiGlobal } from "./AppOverlays-CDjJrkdG.js";
import { e as ensureBearerToken, c as guardReportingConnection } from "./ajax-9dpvK-OY.js";
const { __ } = wp.i18n;
const SC_API_PATH = "api/v3/reporting/search-console";
const scQueue = createRequestQueue({ concurrency: 1, delayMs: 0 });
async function getScRelayOptions(body = {}) {
  guardReportingConnection();
  const hasToken = await ensureBearerToken();
  const token = getMiGlobal("bearer_token");
  if (!hasToken || !token || typeof token !== "string") {
    throw new Error("Bearer token unavailable or expired");
  }
  const relayApiUrl = (getMiGlobal("relay_api_url") || "").replace(/\/$/, "");
  const pluginVersion = getMiGlobal("plugin_version", "1.0.0");
  return {
    url: relayApiUrl ? `${relayApiUrl}/${SC_API_PATH}` : "",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: { ...body, plugin_version: pluginVersion }
  };
}
async function _scQueryRaw(body, signal) {
  const relay = await getScRelayOptions(body);
  if (!relay.url) {
    throw new Error("Relay URL not configured");
  }
  const response = await fetch(relay.url, {
    method: "POST",
    headers: relay.headers,
    body: JSON.stringify(relay.body),
    signal
  });
  const decoded = await response.json();
  if (!response.ok || decoded?.success === false && decoded?.error) {
    const msg = decoded?.error?.message ?? decoded?.error ?? decoded?.message ?? "Request failed";
    throw new Error(typeof msg === "string" ? msg : JSON.stringify(msg));
  }
  return decoded;
}
function extractScData(body) {
  if (body?.success && body?.data) {
    return body.data;
  }
  return body?.queries ? body : body?.data ?? body;
}
async function fetchSearchConsoleData(dateRange, { signal } = {}) {
  const errorLabel = __("Error loading Search Console report data", "google-analytics-for-wordpress");
  const reportingApi = getMiGlobal("reporting_api", {});
  const canUseBearer = await ensureBearerToken();
  if (!canUseBearer && (!reportingApi.url || !reportingApi.key || !reportingApi.token)) {
    return rejectReport(
      errorLabel,
      __("Reporting API credentials are not available.", "google-analytics-for-wordpress")
    );
  }
  const requestBody = {
    start: dateRange.start,
    end: dateRange.end
  };
  if (dateRange.compareReport && dateRange.compareStart && dateRange.compareEnd) {
    requestBody.compareStart = dateRange.compareStart;
    requestBody.compareEnd = dateRange.compareEnd;
  }
  if (canUseBearer) {
    return scQueue.enqueue(async () => {
      const body = await _scQueryRaw(requestBody, signal);
      return extractScData(body);
    });
  }
  return relayFallbackFetch(
    SC_API_PATH,
    requestBody,
    (body) => extractScData(body),
    errorLabel,
    signal
  );
}
export {
  fetchSearchConsoleData as f
};
