import { _ as __$1, s as sprintf, b as _n } from "./default-i18n-D2xZ-HX5.js";
import { u as useReport } from "./useReport-CIIu2lN6.js";
import { E as relayReportingQuery, F as relayFallbackFetch } from "../reports-HmAjNV1v.js";
import { f as fetchCachedReportSection } from "./reportCache-D_HjL2LQ.js";
import { f as fetchSearchConsoleData } from "./searchConsoleReports-9rWQq6vO.js";
import { S as SPEND_BY_HOUR_QUERY, a as getRefundsChartQuery, g as getSpendByDayQuery } from "./ecommerceQueries-OlTZlevU.js";
import { p as getUrl, k as getMiGlobal, l as isPro } from "./ajax-9dpvK-OY.js";
import { L as LoadingSpinnerInline } from "./LoadingSpinnerInline-DaWN7B8g.js";
import { o as openBlock, c as createElementBlock, a as createBaseVNode, t as toDisplayString, u as unref, C as withModifiers, k as ref, aG as miHero, h as createStaticVNode, p as computed, D as watch, A as onBeforeUnmount, b as createVNode, S as _export_sfc, aH as logo, j as normalizeClass, v as createCommentVNode, F as Fragment, f as renderList, B as createTextVNode, aI as userfeedbackIcon, aJ as eddIcon, aK as wpformsIcon, aL as aioseoIcon, aM as optinmonsterIcon, aN as wpvibeIcon, aO as logo$1, r as resolveComponent, a1 as logo2x, G as createBlock } from "./AppOverlays-CDjJrkdG.js";
import { u as useModal } from "./addons-DYCBPTKy.js";
import { h as html2pdf } from "./useAuthGate-CJYEkvg_.js";
import { m } from "./vue3-apexcharts-BIrK8pzY.js";
import { a as formatCurr } from "./overviewTableFormatters-DtiW6gy2.js";
import "./TheAppHeader-CqjKPxMu.js";
import "./dateIntervals-CYFoXkvT.js";
import "./Icon-PSqjjeff.js";
import "./Modal-B8LZjmoa.js";
import "./UniversallyPromo-CP26Ga1W.js";
import "./useNotices-BXmbdwzf.js";
import "./flatpickr-BhBgV0jL.js";
import "./useFeatureGate-DyE-KV2R.js";
const MONTH_KEYS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAY_KEYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MAX_QUERIES_PER_REQUEST = 5;
const SEARCH_CONSOLE_QUERY_CAP = 50;
const NOT_SET = "(not set)";
const byDesc = (field) => [{ field, desc: true }];
const exactFilter = (field, value) => ({
  operator: "and",
  conditions: [{ field, type: "dimension", match: "exact", value }]
});
const YIR_QUERIES = {
  totals: { id: "yir_totals", metrics: ["activeUsers", "screenPageViews"] },
  monthly: { id: "yir_monthly", dimensions: ["yearMonth"], metrics: ["activeUsers"], limit: 12 },
  devices: { id: "yir_devices", dimensions: ["deviceCategory"], metrics: ["sessions"], limit: 10 },
  // 300 rows covers every country GA4 reports, so the row count is the country count.
  countries: {
    id: "yir_countries",
    dimensions: ["country", "countryId"],
    metrics: ["activeUsers", "screenPageViews"],
    orderBy: byDesc("activeUsers"),
    limit: 300
  },
  cities: {
    id: "yir_cities",
    dimensions: ["city", "countryId"],
    metrics: ["activeUsers"],
    orderBy: byDesc("activeUsers"),
    limit: 100
  },
  channels: {
    id: "yir_channels",
    dimensions: ["sessionDefaultChannelGroup"],
    metrics: ["sessions", "activeUsers"],
    orderBy: byDesc("activeUsers"),
    limit: 50
  },
  referrals: {
    id: "yir_referrals",
    dimensions: ["sessionSource"],
    metrics: ["screenPageViews"],
    filters: exactFilter("sessionDefaultChannelGroup", "Referral"),
    orderBy: byDesc("screenPageViews"),
    limit: 5
  },
  topPages: {
    id: "yir_top_pages",
    dimensions: ["pagePathPlusQueryString", "pageTitle", "hostName"],
    metrics: ["screenPageViews"],
    orderBy: byDesc("screenPageViews"),
    limit: 10
  },
  landingPages: {
    id: "yir_landing_pages",
    dimensions: ["landingPage", "pageTitle", "hostName"],
    metrics: ["screenPageViews"],
    orderBy: byDesc("screenPageViews"),
    limit: 10
  },
  ecommerceTotals: { id: "yir_ecommerce_totals", metrics: ["sessions", "purchaseRevenue", "transactions"] },
  ecommerceMonthly: { id: "yir_ecommerce_monthly", dimensions: ["yearMonth"], metrics: ["purchaseRevenue"], limit: 12 },
  products: {
    id: "yir_products",
    dimensions: ["itemName"],
    metrics: ["itemsPurchased", "itemRevenue"],
    orderBy: byDesc("itemRevenue"),
    limit: 50
  },
  coupons: {
    id: "yir_coupons",
    dimensions: ["orderCoupon"],
    metrics: ["transactions"],
    orderBy: byDesc("transactions"),
    limit: 100
  },
  // When Customers Buy: the eCommerce reports' own queries, sized for a whole year.
  // Orders by date (366 days fit its 500-row limit), folded into weekdays here.
  orderDays: { ...getSpendByDayQuery(), id: "yir_order_days" },
  // By hour only: the report's [date, hour] shape with its 1,000-row cap would
  // keep only the early hours of a year that has up to 8,760 date-hour rows.
  orderHours: { ...SPEND_BY_HOUR_QUERY, id: "yir_order_hours", dimensions: ["hour"], limit: 24 },
  // Refund events by date; 366 rows so a store refunding on most days is not undercounted.
  refunds: { ...getRefundsChartQuery(), id: "yir_refunds", limit: 366 },
  formsSummary: {
    id: "yir_forms_summary",
    dimensions: ["customEvent:form_id", "eventName"],
    metrics: ["eventCount"],
    filters: {
      operator: "and",
      conditions: [{ field: "eventName", type: "dimension", match: "in", values: ["generate_lead", "form_impression"] }]
    },
    orderBy: byDesc("eventCount"),
    limit: 1e3
  },
  formsMonthly: {
    id: "yir_forms_monthly",
    dimensions: ["yearMonth"],
    metrics: ["eventCount"],
    filters: exactFilter("eventName", "generate_lead"),
    limit: 12
  }
};
const YIR_QUERY_GROUPS = {
  base: ["totals", "monthly", "devices", "countries", "cities", "channels", "referrals", "topPages", "landingPages"],
  ecommerce: ["ecommerceTotals", "ecommerceMonthly", "products", "coupons", "orderDays", "orderHours", "refunds"],
  forms: ["formsSummary", "formsMonthly"]
};
const toNumber = (value) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
};
const rowsOf = (result) => Array.isArray(result?.rows) ? result.rows : [];
const metricAt = (row, index) => toNumber(row?.m?.[0]?.[index]);
const isSet = (value) => value !== "" && value !== NOT_SET;
const roundTo = (value, decimals) => {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
};
function dimIndex(query, name) {
  return [...query.dimensions || []].sort().indexOf(name);
}
const dimAt = (row, query, name) => {
  const index = dimIndex(query, name);
  return index < 0 ? "" : String(row?.d?.[index] ?? "");
};
function chunkQueries(queries, size = MAX_QUERIES_PER_REQUEST) {
  const chunks = [];
  for (let i = 0; i < queries.length; i += size) {
    chunks.push(queries.slice(i, i + size));
  }
  return chunks;
}
function toYmd(date) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
function getReportRange(reportYear, today = /* @__PURE__ */ new Date()) {
  const start = `${reportYear}-01-01`;
  const yearEnd = `${reportYear}-12-31`;
  const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
  const yesterdayYmd = toYmd(yesterday);
  const end = yesterdayYmd < yearEnd ? yesterdayYmd : yearEnd;
  return end < start ? null : { start, end };
}
function buildMonthlySeries(values, endYmd) {
  const monthCount = Math.min(12, Math.max(1, Number(String(endYmd).slice(5, 7)) || 12));
  const datapoints = MONTH_KEYS.slice(0, monthCount).map((_, i) => toNumber(values[i]));
  const labels = MONTH_KEYS.slice(0, monthCount);
  const max = datapoints.length ? Math.max(...datapoints) : 0;
  const nonZero = datapoints.filter((v) => v > 0);
  const min = nonZero.length ? Math.min(...nonZero) : 0;
  return {
    labels,
    datapoints,
    max,
    min,
    bestmonth: max > 0 ? labels[datapoints.indexOf(max)] : "",
    leastmonth: min > 0 ? labels[datapoints.indexOf(min)] : ""
  };
}
function findPeakMonth(series, rangeEnd) {
  let labels = Array.isArray(series?.labels) ? series.labels : [];
  let values = (Array.isArray(series?.datapoints) ? series.datapoints : []).map(toNumber);
  const [year, month, day] = String(rangeEnd).split("-").map(Number);
  const lastDayOfMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  if (day !== lastDayOfMonth) {
    labels = labels.slice(0, -1);
    values = values.slice(0, -1);
  }
  if (values.filter((value) => value > 0).length < 3) {
    return "";
  }
  const [top, second] = [...values].sort((a, b) => b - a);
  return top * 10 >= second * 11 ? labels[values.indexOf(top)] || "" : "";
}
function monthlyValues(result, query, metricIndex = 0) {
  const values = new Array(12).fill(0);
  rowsOf(result).forEach((row) => {
    const yearMonth = dimAt(row, query, "yearMonth");
    const month = Number(yearMonth.slice(4, 6)) - 1;
    if (month >= 0 && month < 12) {
      values[month] += metricAt(row, metricIndex);
    }
  });
  return values;
}
function wholePercentages(counts) {
  const keys = Object.keys(counts);
  const total = keys.reduce((sum, key) => sum + toNumber(counts[key]), 0);
  const result = Object.fromEntries(keys.map((key) => [key, 0]));
  if (total <= 0) {
    return result;
  }
  const shares = keys.map((key) => {
    const exact = toNumber(counts[key]) / total * 100;
    return { key, floor: Math.floor(exact), remainder: exact - Math.floor(exact) };
  });
  let left = 100 - shares.reduce((sum, share) => sum + share.floor, 0);
  shares.slice().sort((a, b) => b.remainder - a.remainder).forEach((share) => {
    if (left > 0 && share.remainder > 0) {
      share.floor += 1;
      left -= 1;
    }
  });
  shares.forEach((share) => {
    result[share.key] = share.floor;
  });
  return result;
}
const comparableHost = (host) => String(host).toLowerCase().replace(/^www\./, "");
function siteHostOf(siteUrl) {
  try {
    return comparableHost(new URL(siteUrl).hostname);
  } catch {
    return "";
  }
}
function parsePages(result, query, pathDimension, siteHost) {
  const pages = [];
  rowsOf(result).forEach((row) => {
    const path = dimAt(row, query, pathDimension);
    if (!isSet(path) || pages.length >= 5) {
      return;
    }
    const title = dimAt(row, query, "pageTitle");
    const host = dimAt(row, query, "hostName");
    const linkable = siteHost !== "" && isSet(host) && comparableHost(host) === siteHost;
    pages.push({
      url: path,
      title: isSet(title) ? title : path,
      // Protocol-relative, so the link follows the admin's own scheme.
      href: linkable ? `//${host}${path.startsWith("/") ? "" : "/"}${path}` : "",
      pageviews: metricAt(row, 0)
    });
  });
  return pages;
}
function parseBase(results, range, siteUrl = "") {
  const q = YIR_QUERIES;
  const siteHost = siteHostOf(siteUrl);
  const totalsRow = rowsOf(results[q.totals.id])[0];
  const users = metricAt(totalsRow, 0);
  const pageviews = metricAt(totalsRow, 1);
  const cityRows = rowsOf(results[q.cities.id]);
  const countryRows = rowsOf(results[q.countries.id]).filter((row) => isSet(dimAt(row, q.countries, "countryId")));
  const countries = countryRows.slice(0, 5).map((row) => {
    const iso = dimAt(row, q.countries, "countryId");
    const cityRow = cityRows.find(
      (city) => dimAt(city, q.cities, "countryId") === iso && isSet(dimAt(city, q.cities, "city"))
    );
    return {
      iso,
      name: dimAt(row, q.countries, "country"),
      visitors: metricAt(row, 0),
      pageviews: metricAt(row, 1),
      top_city: cityRow ? dimAt(cityRow, q.cities, "city") : ""
    };
  });
  const channelRows = rowsOf(results[q.channels.id]);
  const channelSessions = (name) => channelRows.filter((row) => dimAt(row, q.channels, "sessionDefaultChannelGroup") === name).reduce((sum, row) => sum + metricAt(row, 0), 0);
  const channelUsersTotal = channelRows.reduce((sum, row) => sum + metricAt(row, 1), 0);
  const sessionChannel = channelRows.slice(0, 5).map((row) => ({
    channel: dimAt(row, q.channels, "sessionDefaultChannelGroup"),
    percentage: channelUsersTotal > 0 ? Math.round(metricAt(row, 1) / channelUsersTotal * 100) : 0
  }));
  const deviceCounts = { desktop: 0, mobile: 0, tablet: 0 };
  rowsOf(results[q.devices.id]).forEach((row) => {
    const device = dimAt(row, q.devices, "deviceCategory").toLowerCase();
    if (Object.hasOwn(deviceCounts, device)) {
      deviceCounts[device] += metricAt(row, 0);
    }
  });
  const usersgraph = buildMonthlySeries(monthlyValues(results[q.monthly.id], q.monthly), range.end);
  return {
    usersgraph,
    peak_month: findPeakMonth(usersgraph, range.end),
    info: {
      users: { value: users },
      pageviews: { value: pageviews },
      total_countries: countryRows.length,
      ai_visits: channelSessions("AI"),
      social_media_visits: channelSessions("Organic Social") + channelSessions("Paid Social"),
      organic_search_visits: channelSessions("Organic Search") + channelSessions("Paid Search")
    },
    devices: wholePercentages(deviceCounts),
    countries,
    session_channel: sessionChannel,
    referrals: rowsOf(results[q.referrals.id]).filter((row) => isSet(dimAt(row, q.referrals, "sessionSource"))).slice(0, 5).map((row) => ({ source: dimAt(row, q.referrals, "sessionSource"), pageviews: metricAt(row, 0) })),
    toppages: parsePages(results[q.topPages.id], q.topPages, "pagePathPlusQueryString", siteHost),
    toplandingpages: parsePages(results[q.landingPages.id], q.landingPages, "landingPage", siteHost)
  };
}
function sumBy(result, query, metric, keyOf) {
  const metricIndex = query.metrics.indexOf(metric);
  const sums = /* @__PURE__ */ new Map();
  rowsOf(result).forEach((row) => {
    const key = keyOf(row);
    if (key !== null) {
      sums.set(key, (sums.get(key) || 0) + metricAt(row, metricIndex));
    }
  });
  return sums;
}
const indexOfMax = (values) => values.reduce((best, value, i) => value > values[best] ? i : best, 0);
function parseOrderTiming(results) {
  const q = YIR_QUERIES;
  const byWeekday = sumBy(results[q.orderDays.id], q.orderDays, "transactions", (row) => {
    const date = dimAt(row, q.orderDays, "date");
    if (!/^\d{8}$/.test(date)) {
      return null;
    }
    const day = new Date(Date.UTC(Number(date.slice(0, 4)), Number(date.slice(4, 6)) - 1, Number(date.slice(6, 8)))).getUTCDay();
    return (day + 6) % 7;
  });
  const datapoints = WEEKDAY_KEYS.map((_, i) => byWeekday.get(i) || 0);
  const totalOrders = datapoints.reduce((sum, value) => sum + value, 0);
  if (totalOrders <= 0) {
    return null;
  }
  const nonZero = datapoints.filter((value) => value > 0);
  const bestIndex = indexOfMax(datapoints);
  const byHour = sumBy(results[q.orderHours.id], q.orderHours, "transactions", (row) => {
    const cell = dimAt(row, q.orderHours, "hour");
    const hour = Number(cell);
    return /^\d{1,2}$/.test(cell) && hour <= 23 ? hour : null;
  });
  const hourly = Array.from({ length: 24 }, (_, hour) => byHour.get(hour) || 0);
  const peakHour = indexOfMax(hourly);
  const refundCount = [...sumBy(results[q.refunds.id], q.refunds, "eventCount", () => "all").values()].reduce(
    (sum, value) => sum + value,
    0
  );
  return {
    weekdays: {
      labels: [...WEEKDAY_KEYS],
      datapoints,
      max: datapoints[bestIndex],
      min: nonZero.length ? Math.min(...nonZero) : 0
    },
    total_orders: totalOrders,
    best_day: { key: WEEKDAY_KEYS[bestIndex], orders: datapoints[bestIndex] },
    peak_hour: hourly[peakHour] > 0 ? { hour: peakHour, orders: hourly[peakHour] } : null,
    refunds: { count: refundCount, rate: roundTo(refundCount / totalOrders * 100, 1) }
  };
}
function formatHourLabel(hour, lang) {
  const date = new Date(2e3, 0, 1, hour);
  const options = { hour: "numeric" };
  try {
    return date.toLocaleTimeString(lang || void 0, options);
  } catch {
    return date.toLocaleTimeString(void 0, options);
  }
}
function parseEcommerce(results, range) {
  const q = YIR_QUERIES;
  const totalsRow = rowsOf(results[q.ecommerceTotals.id])[0];
  const sessions = metricAt(totalsRow, 0);
  const revenue = metricAt(totalsRow, 1);
  const transactions = metricAt(totalsRow, 2);
  if (transactions <= 0) {
    return null;
  }
  const products = rowsOf(results[q.products.id]).filter((row) => isSet(dimAt(row, q.products, "itemName"))).map((row) => ({
    name: dimAt(row, q.products, "itemName"),
    quantity: metricAt(row, 0),
    revenue: roundTo(metricAt(row, 1), 2)
  }));
  const popular = products.reduce((best, product) => !best || product.quantity > best.quantity ? product : best, null);
  const coupons = rowsOf(results[q.coupons.id]).filter((row) => isSet(dimAt(row, q.coupons, "orderCoupon")));
  const couponTransactions = coupons.reduce((sum, row) => sum + metricAt(row, 0), 0);
  return {
    transactions: { value: transactions },
    revenue: { value: roundTo(revenue, 2) },
    ordervalue: { value: roundTo(revenue / transactions, 2) },
    conversionrate: { value: sessions > 0 ? roundTo(transactions / sessions * 100, 2) : 0 },
    popular_product: popular ? { name: popular.name, quantity: popular.quantity } : null,
    top_products: products.slice(0, 5),
    revenuegraph: buildMonthlySeries(
      monthlyValues(results[q.ecommerceMonthly.id], q.ecommerceMonthly).map((v) => roundTo(v, 2)),
      range.end
    ),
    coupons: {
      coupon_transactions: couponTransactions,
      coupon_percentage: couponTransactions > 0 ? Math.round(couponTransactions / transactions * 100) : 0,
      top_coupon: coupons.length ? dimAt(coupons[0], q.coupons, "orderCoupon") : ""
    },
    timing: parseOrderTiming(results)
  };
}
function parseForms(results, range) {
  const q = YIR_QUERIES;
  let impressions = 0;
  let leads = 0;
  const leadsByForm = /* @__PURE__ */ Object.create(null);
  rowsOf(results[q.formsSummary.id]).forEach((row) => {
    const count = metricAt(row, 0);
    const event = dimAt(row, q.formsSummary, "eventName");
    const formId = dimAt(row, q.formsSummary, "customEvent:form_id");
    if (event === "form_impression") {
      impressions += count;
    } else if (event === "generate_lead") {
      leads += count;
      if (isSet(formId)) {
        leadsByForm[formId] = (leadsByForm[formId] || 0) + count;
      }
    }
  });
  if (impressions <= 0) {
    return null;
  }
  const topForm = Object.entries(leadsByForm).reduce((best, entry) => !best || entry[1] > best[1] ? entry : best, null);
  return {
    summary: {
      total_form_impressions: impressions,
      total_generate_leads: leads,
      conversion_rate: roundTo(leads / impressions * 100, 2),
      most_submitted_form: topForm ? { form_id: topForm[0], generate_lead_count: topForm[1] } : null
    },
    chart: buildMonthlySeries(monthlyValues(results[q.formsMonthly.id], q.formsMonthly), range.end)
  };
}
function parseSearchConsole(data, range) {
  const graph = data?.overviewgraph || {};
  const totalImpressions = toNumber(graph.impressions?.total);
  if (totalImpressions <= 0) {
    return null;
  }
  const labels = Array.isArray(graph.labels) ? graph.labels : [];
  const timestamps = Array.isArray(graph.timestamps) ? graph.timestamps : [];
  const daily = Array.isArray(graph.impressions?.datapoints) ? graph.impressions.datapoints : [];
  const byMonth = new Array(12).fill(0);
  daily.forEach((value, i) => {
    let month = MONTH_KEYS.indexOf(String(labels[i] || "").split(" ")[1]);
    if (month < 0 && timestamps[i]) {
      month = new Date(toNumber(timestamps[i]) * 1e3).getUTCMonth();
    }
    if (month >= 0) {
      byMonth[month] += toNumber(value);
    }
  });
  const series = buildMonthlySeries(byMonth, range.end);
  const queries = Array.isArray(data?.queries) ? data.queries : [];
  const keywordCount = queries.length;
  return {
    unique_keywords: keywordCount >= SEARCH_CONSOLE_QUERY_CAP ? `${SEARCH_CONSOLE_QUERY_CAP}+` : String(keywordCount),
    total_impressions: totalImpressions,
    total_clicks: toNumber(graph.clicks?.total),
    average_position: roundTo(toNumber(graph.average_position?.total), 1),
    monthly_impressions: { labels: series.labels, values: series.datapoints },
    monthly_impressions_extremes: {
      // Month keys ('Mar'); the view shows the full, translated name.
      max: { month: series.bestmonth, value: series.max },
      min: { month: series.leastmonth, value: series.min }
    },
    queries: queries.slice().sort((a, b) => toNumber(b.clicks) - toNumber(a.clicks)).slice(0, 5).map((query) => ({ term: String(query.term ?? ""), clicks: toNumber(query.clicks) }))
  };
}
const MEASURESCALE_URL = "https://measurescale.com/";
const YIR_PARTNER_LINKS = [
  { slug: "wpvibe", url: "https://wpvibe.ai/" },
  { slug: "optinmonster", url: "https://optinmonster.com/" },
  { slug: "aioseo", url: "https://aioseo.com/" },
  { slug: "wpforms", url: "https://wpforms.com/" },
  { slug: "edd", url: "https://easydigitaldownloads.com/" },
  { slug: "userfeedback", url: "https://userfeedback.com/" }
];
function yirPromoUrl(url, content, year) {
  const link = new URL(url);
  link.searchParams.set("utm_source", "monsterinsights");
  link.searchParams.set("utm_medium", "year-in-review");
  link.searchParams.set("utm_campaign", `yir-${year}`);
  link.searchParams.set("utm_content", content);
  return link.toString();
}
const parseNumeric = (value) => {
  if (value === null || value === void 0 || value === "") {
    return null;
  }
  const number = Number(typeof value === "string" ? value.replace(/,/g, "") : value);
  return Number.isNaN(number) ? null : number;
};
function commaNumber(value, decimals = 0) {
  const number = parseNumeric(value);
  if (number === null) {
    return "0";
  }
  return Number(number.toFixed(decimals)).toLocaleString("en");
}
function formatCompactNumber(value) {
  const number = parseNumeric(value);
  if (number === null) {
    return "--";
  }
  const thresholds = [
    { value: 1e9, suffix: "B" },
    { value: 1e6, suffix: "M" },
    { value: 1e3, suffix: "K" }
  ];
  const match = thresholds.find((threshold) => number >= threshold.value);
  if (match) {
    return (number / match.value).toFixed(1).replace(/\.0$/, "") + match.suffix;
  }
  return number.toLocaleString("en");
}
const { __ } = wp.i18n;
const CACHE_GROUP = "yearinreview";
const QUERY_PATH = "api/v3/reporting/query";
const CACHE_VERSION = "v2";
function extractResults(body, ids) {
  const data = body?.data?.data ?? body?.data ?? body;
  return Object.fromEntries(ids.map((id) => [id, data?.[id] ?? { rows: [] }]));
}
function fetchGroup(groupKey, range, errorLabel) {
  const chunks = chunkQueries(YIR_QUERY_GROUPS[groupKey].map((key) => YIR_QUERIES[key]));
  const merge = (parts) => Object.assign({}, ...parts);
  const idsOf = (chunk) => chunk.map((query) => query.id);
  return fetchCachedReportSection({
    cacheGroup: CACHE_GROUP,
    cacheKeyPrefix: `yir_${groupKey}`,
    extraKey: CACHE_VERSION,
    dateRange: range,
    errorLabel,
    onBearer: async ({ start, end }) => merge(
      await Promise.all(
        chunks.map(
          (chunk) => relayReportingQuery({ start, end, queries: chunk }).then((body) => extractResults(body, idsOf(chunk)))
        )
      )
    ),
    onFallback: async ({ start, end }) => merge(
      await Promise.all(
        chunks.map(
          (chunk) => relayFallbackFetch(QUERY_PATH, { start, end, queries: chunk }, (body) => extractResults(body, idsOf(chunk)), errorLabel)
        )
      )
    )
  });
}
function fetchSearchConsole(range, errorLabel) {
  const run = ({ start, end }) => fetchSearchConsoleData({ start, end });
  return fetchCachedReportSection({
    cacheGroup: CACHE_GROUP,
    cacheKeyPrefix: "yir_search_console",
    extraKey: CACHE_VERSION,
    dateRange: range,
    errorLabel,
    onBearer: run,
    onFallback: run
  });
}
function optional(enabled, label, run) {
  if (!enabled) {
    return Promise.resolve(null);
  }
  return run().catch((err) => {
    if (typeof console !== "undefined" && console.debug) {
      console.debug(`[yearInReview] ${label} section unavailable:`, err?.message || err, err);
    }
    return null;
  });
}
async function fetchYearInReviewData({ range, includeEcommerce = false, includeForms = false, includeSearchConsole = false }) {
  const errorLabel = __("Error loading Year in Review data", "google-analytics-for-wordpress");
  const [base, ecommerce, forms, searchConsole] = await Promise.all([
    fetchGroup("base", range, errorLabel),
    optional(includeEcommerce, "eCommerce", () => fetchGroup("ecommerce", range, errorLabel)),
    optional(includeForms, "Forms", () => fetchGroup("forms", range, errorLabel)),
    optional(includeSearchConsole, "Search Console", () => fetchSearchConsole(range, errorLabel))
  ]);
  return { base, ecommerce, forms, searchConsole };
}
function singlePageHeight(width, canvasWidth, canvasHeight) {
  if (!canvasWidth || !canvasHeight) {
    return width;
  }
  return Math.ceil(width * canvasHeight / canvasWidth) + 1;
}
function prepareSinglePageCopy(copy, hideSelectors) {
  const selectors = [...hideSelectors, "[data-html2canvas-ignore]"];
  selectors.forEach((selector) => {
    copy.querySelectorAll(selector).forEach((el) => {
      el.style.display = "none";
    });
  });
  copy.querySelectorAll("[data-html2canvas-class]").forEach((el) => {
    const extra = (el.getAttribute("data-html2canvas-class") || "").trim();
    if (extra) {
      el.className = `${el.className} ${extra}`.trim();
    }
  });
}
async function runSinglePagePdfExport({ container, filename, width = 980, hideSelectors = [], title = "" }) {
  const pageFormat = (height) => ({
    unit: "px",
    format: [width, height],
    orientation: height >= width ? "portrait" : "landscape"
  });
  const worker = html2pdf().set({
    margin: 0,
    filename,
    image: { type: "jpeg", quality: 0.98 },
    enableLinks: false,
    html2canvas: { scale: 2, useCORS: true, scrollX: 0, scrollY: 0 },
    // Square for now: html2pdf sizes its copy to the page width. The real
    // height is known only after the render.
    jsPDF: pageFormat(width)
  }).from(container);
  const copy = await worker.toContainer().get("container");
  prepareSinglePageCopy(copy, hideSelectors);
  const canvas = await worker.toCanvas().get("canvas");
  await worker.set({ jsPDF: pageFormat(singlePageHeight(width, canvas.width, canvas.height)) }).toPdf().get("pdf").then((pdf) => {
    if (title) {
      pdf.setProperties({ title });
      pdf.viewerPreferences({ DisplayDocTitle: true });
    }
  });
  await worker.save();
}
const _hoisted_1$d = {
  "data-html2canvas-ignore": "",
  class: "monsterinsights-export-button"
};
const _hoisted_2$d = ["aria-disabled", "textContent"];
const _sfc_main$e = {
  __name: "YirPdfExport",
  props: {
    /** Selector for the report element to render. */
    reportContainer: { type: String, default: ".monsterinsights-report-year-in-review" },
    filename: { type: String, default: "monsterinsights-report.pdf" },
    /** The report year, for the PDF title. */
    reportYear: { type: [Number, String], required: true }
  },
  setup(__props) {
    const props = __props;
    const HIDE_SELECTORS = [
      ".monsterinsights-yir-pdf-section",
      ".monsterinsights-header",
      ".monsterinsights-notices-area",
      ".monsterinsights-navigation-bar",
      ".monsterinsights-yir-thank-you",
      ".monsterinsights-yir-footer-section"
    ];
    const text_download = __$1("Download as PDF", "google-analytics-for-wordpress");
    const { showLoadingModal, showSuccessModal, showErrorModal, closeModal } = useModal();
    const exporting = ref(false);
    async function exportPdf() {
      if (exporting.value) {
        return;
      }
      const report = document.querySelector(props.reportContainer);
      if (!report) {
        showErrorModal({
          title: __$1("Download Failed", "google-analytics-for-wordpress"),
          message: __$1("Download Failed, no report found!", "google-analytics-for-wordpress")
        });
        return;
      }
      exporting.value = true;
      document.body.classList.add("monsterinsights-downloading-pdf-report");
      showLoadingModal({ title: __$1("Generating PDF Report", "google-analytics-for-wordpress") });
      try {
        await runSinglePagePdfExport({
          container: report,
          filename: props.filename,
          width: 980,
          hideSelectors: HIDE_SELECTORS,
          // Translators: %s is the report year.
          title: sprintf(__$1("Year In Review %s!", "google-analytics-for-wordpress"), props.reportYear)
        });
        closeModal();
        showSuccessModal({
          title: __$1("Downloaded PDF report successfully!", "google-analytics-for-wordpress"),
          confirmButtonText: __$1("Ok", "google-analytics-for-wordpress")
        });
      } catch (error) {
        console.error("[yearInReview] PDF export failed:", error);
        closeModal();
        showErrorModal({
          title: __$1("Download Failed", "google-analytics-for-wordpress"),
          message: __$1("Failed to generate PDF. See console for details.", "google-analytics-for-wordpress")
        });
      } finally {
        document.body.classList.remove("monsterinsights-downloading-pdf-report");
        exporting.value = false;
      }
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$d, [
        _cache[0] || (_cache[0] = createBaseVNode("svg", {
          "aria-hidden": "true",
          focusable: "false",
          width: "30",
          height: "30",
          viewBox: "-4 0 40 40",
          fill: "#2271b1",
          xmlns: "http://www.w3.org/2000/svg"
        }, [
          createBaseVNode("path", { d: "M25.6686 26.0962C25.1812 26.2401 24.4656 26.2563 23.6984 26.145C22.875 26.0256 22.0351 25.7739 21.2096 25.403C22.6817 25.1888 23.8237 25.2548 24.8005 25.6009C25.0319 25.6829 25.412 25.9021 25.6686 26.0962ZM17.4552 24.7459C17.3953 24.7622 17.3363 24.7776 17.2776 24.7939C16.8815 24.9017 16.4961 25.0069 16.1247 25.1005L15.6239 25.2275C14.6165 25.4824 13.5865 25.7428 12.5692 26.0529C12.9558 25.1206 13.315 24.178 13.6667 23.2564C13.9271 22.5742 14.193 21.8773 14.468 21.1894C14.6075 21.4198 14.7531 21.6503 14.9046 21.8814C15.5948 22.9326 16.4624 23.9045 17.4552 24.7459ZM14.8927 14.2326C14.958 15.383 14.7098 16.4897 14.3457 17.5514C13.8972 16.2386 13.6882 14.7889 14.2489 13.6185C14.3927 13.3185 14.5105 13.1581 14.5869 13.0744C14.7049 13.2566 14.8601 13.6642 14.8927 14.2326ZM9.63347 28.8054C9.38148 29.2562 9.12426 29.6782 8.86063 30.0767C8.22442 31.0355 7.18393 32.0621 6.64941 32.0621C6.59681 32.0621 6.53316 32.0536 6.44015 31.9554C6.38028 31.8926 6.37069 31.8476 6.37359 31.7862C6.39161 31.4337 6.85867 30.8059 7.53527 30.2238C8.14939 29.6957 8.84352 29.2262 9.63347 28.8054ZM27.3706 26.1461C27.2889 24.9719 25.3123 24.2186 25.2928 24.2116C24.5287 23.9407 23.6986 23.8091 22.7552 23.8091C21.7453 23.8091 20.6565 23.9552 19.2582 24.2819C18.014 23.3999 16.9392 22.2957 16.1362 21.0733C15.7816 20.5332 15.4628 19.9941 15.1849 19.4675C15.8633 17.8454 16.4742 16.1013 16.3632 14.1479C16.2737 12.5816 15.5674 11.5295 14.6069 11.5295C13.948 11.5295 13.3807 12.0175 12.9194 12.9813C12.0965 14.6987 12.3128 16.8962 13.562 19.5184C13.1121 20.5751 12.6941 21.6706 12.2895 22.7311C11.7861 24.0498 11.2674 25.4103 10.6828 26.7045C9.04334 27.3532 7.69648 28.1399 6.57402 29.1057C5.8387 29.7373 4.95223 30.7028 4.90163 31.7107C4.87693 32.1854 5.03969 32.6207 5.37044 32.9695C5.72183 33.3398 6.16329 33.5348 6.6487 33.5354C8.25189 33.5354 9.79489 31.3327 10.0876 30.8909C10.6767 30.0029 11.2281 29.0124 11.7684 27.8699C13.1292 27.3781 14.5794 27.011 15.985 26.6562L16.4884 26.5283C16.8668 26.4321 17.2601 26.3257 17.6635 26.2153C18.0904 26.0999 18.5296 25.9802 18.976 25.8665C20.4193 26.7844 21.9714 27.3831 23.4851 27.6028C24.7601 27.7883 25.8924 27.6807 26.6589 27.2811C27.3486 26.9219 27.3866 26.3676 27.3706 26.1461ZM30.4755 36.2428C30.4755 38.3932 28.5802 38.5258 28.1978 38.5301H3.74486C1.60224 38.5301 1.47322 36.6218 1.46913 36.2428L1.46884 3.75642C1.46884 1.6039 3.36763 1.4734 3.74457 1.46908H20.263L20.2718 1.4778V7.92396C20.2718 9.21763 21.0539 11.6669 24.0158 11.6669H30.4203L30.4753 11.7218L30.4755 36.2428ZM28.9572 10.1976H24.0169C21.8749 10.1976 21.7453 8.29969 21.7424 7.92417V2.95307L28.9572 10.1976ZM31.9447 36.2428V11.1157L21.7424 0.871022V0.823357H21.6936L20.8742 0H3.74491C2.44954 0 0 0.785336 0 3.75711V36.2435C0 37.5427 0.782956 40 3.74491 40H28.2001C29.4952 39.9997 31.9447 39.2143 31.9447 36.2428Z" })
        ], -1)),
        createBaseVNode("a", {
          class: "monsterinsights-yir-export-link",
          href: "#",
          "aria-disabled": exporting.value,
          onClick: withModifiers(exportPdf, ["prevent"]),
          textContent: toDisplayString(unref(text_download))
        }, null, 8, _hoisted_2$d)
      ]);
    };
  }
};
const _hoisted_1$c = { class: "monsterinsights-yir-top-header" };
const _hoisted_2$c = ["src"];
const _sfc_main$d = {
  __name: "YirBanner",
  setup(__props) {
    const heroImage = miHero;
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("header", _hoisted_1$c, [
        createBaseVNode("img", {
          src: unref(heroImage),
          alt: ""
        }, null, 8, _hoisted_2$c)
      ]);
    };
  }
};
let fullNames = null;
let shortNames = null;
let weekdayNames = null;
let weekdayShortNames = null;
function full() {
  if (!fullNames) {
    fullNames = {
      Jan: __$1("January", "google-analytics-for-wordpress"),
      Feb: __$1("February", "google-analytics-for-wordpress"),
      Mar: __$1("March", "google-analytics-for-wordpress"),
      Apr: __$1("April", "google-analytics-for-wordpress"),
      May: __$1("May", "google-analytics-for-wordpress"),
      Jun: __$1("June", "google-analytics-for-wordpress"),
      Jul: __$1("July", "google-analytics-for-wordpress"),
      Aug: __$1("August", "google-analytics-for-wordpress"),
      Sep: __$1("September", "google-analytics-for-wordpress"),
      Oct: __$1("October", "google-analytics-for-wordpress"),
      Nov: __$1("November", "google-analytics-for-wordpress"),
      Dec: __$1("December", "google-analytics-for-wordpress")
    };
  }
  return fullNames;
}
function short() {
  if (!shortNames) {
    shortNames = {
      Jan: __$1("Jan", "google-analytics-for-wordpress"),
      Feb: __$1("Feb", "google-analytics-for-wordpress"),
      Mar: __$1("Mar", "google-analytics-for-wordpress"),
      Apr: __$1("Apr", "google-analytics-for-wordpress"),
      May: __$1("May", "google-analytics-for-wordpress"),
      Jun: __$1("Jun", "google-analytics-for-wordpress"),
      Jul: __$1("Jul", "google-analytics-for-wordpress"),
      Aug: __$1("Aug", "google-analytics-for-wordpress"),
      Sep: __$1("Sep", "google-analytics-for-wordpress"),
      Oct: __$1("Oct", "google-analytics-for-wordpress"),
      Nov: __$1("Nov", "google-analytics-for-wordpress"),
      Dec: __$1("Dec", "google-analytics-for-wordpress")
    };
  }
  return shortNames;
}
function monthName(key) {
  return full()[key] || key || "";
}
function monthShortName(key) {
  return short()[key] || key || "";
}
function weekdays() {
  if (!weekdayNames) {
    weekdayNames = {
      Mon: __$1("Monday", "google-analytics-for-wordpress"),
      Tue: __$1("Tuesday", "google-analytics-for-wordpress"),
      Wed: __$1("Wednesday", "google-analytics-for-wordpress"),
      Thu: __$1("Thursday", "google-analytics-for-wordpress"),
      Fri: __$1("Friday", "google-analytics-for-wordpress"),
      Sat: __$1("Saturday", "google-analytics-for-wordpress"),
      Sun: __$1("Sunday", "google-analytics-for-wordpress")
    };
  }
  return weekdayNames;
}
function weekdaysShort() {
  if (!weekdayShortNames) {
    weekdayShortNames = {
      Mon: __$1("Mon", "google-analytics-for-wordpress"),
      Tue: __$1("Tue", "google-analytics-for-wordpress"),
      Wed: __$1("Wed", "google-analytics-for-wordpress"),
      Thu: __$1("Thu", "google-analytics-for-wordpress"),
      Fri: __$1("Fri", "google-analytics-for-wordpress"),
      Sat: __$1("Sat", "google-analytics-for-wordpress"),
      Sun: __$1("Sun", "google-analytics-for-wordpress")
    };
  }
  return weekdayShortNames;
}
function weekdayName(key) {
  return weekdays()[key] || key || "";
}
function weekdayShortName(key) {
  return weekdaysShort()[key] || key || "";
}
const _hoisted_1$b = { class: "monsterinsights-yir-annual-summary" };
const _hoisted_2$b = { class: "monsterinsights-yir-section-title" };
const _hoisted_3$a = ["textContent"];
const _hoisted_4$b = { class: "monsterinsights-yir-annual-summary-grid" };
const _hoisted_5$a = { class: "monsterinsights-yir-annual-summary-card is-lavender" };
const _hoisted_6$a = { class: "monsterinsights-yir-annual-summary-content" };
const _hoisted_7$9 = ["textContent"];
const _hoisted_8$9 = ["textContent"];
const _hoisted_9$9 = { class: "monsterinsights-yir-annual-summary-card is-blue" };
const _hoisted_10$9 = { class: "monsterinsights-yir-annual-summary-content" };
const _hoisted_11$8 = ["textContent"];
const _hoisted_12$8 = ["textContent"];
const _hoisted_13$7 = { class: "monsterinsights-yir-annual-summary-card is-seafoam" };
const _hoisted_14$7 = { class: "monsterinsights-yir-annual-summary-content" };
const _hoisted_15$6 = ["textContent"];
const _hoisted_16$6 = ["textContent"];
const _hoisted_17$6 = { class: "monsterinsights-yir-annual-summary-card is-rose" };
const _hoisted_18$6 = { class: "monsterinsights-yir-annual-summary-content" };
const _hoisted_19$6 = ["textContent"];
const _hoisted_20$6 = ["textContent"];
const _sfc_main$c = {
  __name: "YirAnnualSummary",
  props: {
    report: { type: Object, required: true }
  },
  setup(__props) {
    const props = __props;
    const text_annual_summary_title = __$1("Annual Summary", "google-analytics-for-wordpress");
    const text_annual_summary_subtitle = __$1("Let's take a look at how your website performed.", "google-analytics-for-wordpress");
    const text_total_visitors = __$1("Total Visitors", "google-analytics-for-wordpress");
    const text_total_pageviews = __$1("Total Page Views", "google-analytics-for-wordpress");
    const text_most_popular_month = __$1("Most Popular Month", "google-analytics-for-wordpress");
    const text_least_popular_month = __$1("Least Popular Month", "google-analytics-for-wordpress");
    const monthLabel = (key) => key ? monthName(key).toUpperCase() : "--";
    const totalVisitorsCompact = computed(() => formatCompactNumber(props.report.info.users.value));
    const totalPageviewsCompact = computed(() => formatCompactNumber(props.report.info.pageviews.value));
    const mostPopularMonthLabel = computed(() => monthLabel(props.report.usersgraph.bestmonth));
    const leastPopularMonthLabel = computed(() => monthLabel(props.report.usersgraph.leastmonth));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$b, [
        createBaseVNode("h2", _hoisted_2$b, [
          _cache[0] || (_cache[0] = createBaseVNode("svg", {
            width: "23",
            height: "23",
            viewBox: "0 0 23 23",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
          }, [
            createBaseVNode("path", {
              d: "M15.6421 8.34567L20.4294 9.51401C22.3137 9.97288 22.3137 12.6545 20.4294 13.1134L15.6421 14.2818C14.9717 14.4445 14.4477 14.9684 14.2818 15.6421L13.1134 20.4294C12.6545 22.3137 9.97289 22.3137 9.51402 20.4294L8.34568 15.6421C8.18296 14.9717 7.65899 14.4477 6.98533 14.2818L2.19806 13.1134C0.313739 12.6545 0.31374 9.97288 2.19806 9.51401L6.98533 8.34567C7.65574 8.18294 8.1797 7.65898 8.34568 6.98531L9.51402 2.19804C9.97289 0.313727 12.6545 0.313727 13.1134 2.19804L14.2818 6.98531C14.4445 7.65573 14.9684 8.17969 15.6421 8.34567Z",
              fill: "#605BFB"
            })
          ], -1)),
          createBaseVNode("span", null, toDisplayString(unref(text_annual_summary_title)), 1),
          _cache[1] || (_cache[1] = createBaseVNode("svg", {
            width: "23",
            height: "23",
            viewBox: "0 0 23 23",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
          }, [
            createBaseVNode("path", {
              d: "M15.6421 8.34567L20.4294 9.51401C22.3137 9.97288 22.3137 12.6545 20.4294 13.1134L15.6421 14.2818C14.9717 14.4445 14.4477 14.9684 14.2818 15.6421L13.1134 20.4294C12.6545 22.3137 9.97289 22.3137 9.51402 20.4294L8.34568 15.6421C8.18296 14.9717 7.65899 14.4477 6.98533 14.2818L2.19806 13.1134C0.313739 12.6545 0.31374 9.97288 2.19806 9.51401L6.98533 8.34567C7.65574 8.18294 8.1797 7.65898 8.34568 6.98531L9.51402 2.19804C9.97289 0.313727 12.6545 0.313727 13.1134 2.19804L14.2818 6.98531C14.4445 7.65573 14.9684 8.17969 15.6421 8.34567Z",
              fill: "#605BFB"
            })
          ], -1))
        ]),
        createBaseVNode("p", {
          class: "monsterinsights-yir-section-subtitle",
          textContent: toDisplayString(unref(text_annual_summary_subtitle))
        }, null, 8, _hoisted_3$a),
        createBaseVNode("div", _hoisted_4$b, [
          createBaseVNode("div", _hoisted_5$a, [
            _cache[2] || (_cache[2] = createStaticVNode('<div class="monsterinsights-yir-annual-summary-icon"><svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="32" fill="#fff"></circle><g clip-path="url(#a)"><path d="M24.5 20.333C21.333 20.333 18.667 23 18.667 26.167c0 3.166 2.666 5.833 5.833 5.833 3.167 0 5.834-2.667 5.834-5.833 0-3.167-2.667-5.834-5.834-5.834zm15 0c-3.167 0-5.833 2.667-5.833 5.834 0 3.166 2.666 5.833 5.833 5.833 3.167 0 5.833-2.667 5.833-5.833 0-3.167-2.666-5.834-5.833-5.834zm-15 15c-8.167 0-10.834 6.667-10.834 6.667v3.333h21.667v-3.333s-2.667-6.667-10.833-6.667zm15 0c-2.5 0-4.5.667-6 1.5 2.333 2 3.333 4.334 3.5 4.5l.167.333V45.333h13.333V42s-2.667-6.667-10.833-6.667z" fill="#BD8DD5"></path></g><defs><clipPath id="a"><rect width="40" height="40" fill="#fff" transform="translate(12 12)"></rect></clipPath></defs></svg></div>', 1)),
            createBaseVNode("div", _hoisted_6$a, [
              createBaseVNode("div", {
                class: "monsterinsights-yir-annual-summary-label",
                textContent: toDisplayString(unref(text_total_visitors))
              }, null, 8, _hoisted_7$9),
              createBaseVNode("div", {
                class: "monsterinsights-yir-annual-summary-value",
                textContent: toDisplayString(totalVisitorsCompact.value)
              }, null, 8, _hoisted_8$9)
            ])
          ]),
          createBaseVNode("div", _hoisted_9$9, [
            _cache[3] || (_cache[3] = createBaseVNode("div", { class: "monsterinsights-yir-annual-summary-icon" }, [
              createBaseVNode("svg", {
                width: "64",
                height: "64",
                viewBox: "0 0 64 64",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg"
              }, [
                createBaseVNode("circle", {
                  cx: "32",
                  cy: "32",
                  r: "32",
                  fill: "white"
                }),
                createBaseVNode("path", {
                  d: "M14 32C14.048 32.096 14.108 32.228 14.18 32.396C14.252 32.564 14.432 32.912 14.72 33.44C15.008 33.968 15.32 34.472 15.656 34.952C15.992 35.432 16.46 36.008 17.06 36.68C17.66 37.352 18.284 37.988 18.932 38.588C19.58 39.188 20.384 39.776 21.344 40.352C22.304 40.928 23.288 41.432 24.296 41.864C25.304 42.296 26.48 42.632 27.824 42.872C29.168 43.112 30.56 43.244 32 43.268C33.44 43.292 34.832 43.16 36.176 42.872C37.52 42.584 38.708 42.236 39.74 41.828C40.772 41.42 41.744 40.928 42.656 40.352C43.568 39.776 44.372 39.176 45.068 38.552C45.764 37.928 46.388 37.316 46.94 36.716C47.492 36.116 47.96 35.516 48.344 34.916C48.728 34.316 49.04 33.824 49.28 33.44C49.52 33.056 49.7 32.708 49.82 32.396L50 32C49.976 31.904 49.916 31.772 49.82 31.604C49.724 31.436 49.544 31.1 49.28 30.596C49.016 30.092 48.704 29.588 48.344 29.084C47.984 28.58 47.516 27.992 46.94 27.32C46.364 26.648 45.74 26.024 45.068 25.448C44.396 24.872 43.592 24.284 42.656 23.684C41.72 23.084 40.736 22.58 39.704 22.172C38.672 21.764 37.496 21.428 36.176 21.164C34.856 20.9 33.464 20.768 32 20.768C30.536 20.768 29.144 20.9 27.824 21.164C26.504 21.428 25.316 21.764 24.26 22.172C23.204 22.58 22.232 23.084 21.344 23.684C20.456 24.284 19.652 24.872 18.932 25.448C18.212 26.024 17.588 26.648 17.06 27.32C16.532 27.992 16.064 28.58 15.656 29.084C15.248 29.588 14.936 30.092 14.72 30.596C14.504 31.1 14.324 31.448 14.18 31.64L14 32ZM25.268 32C25.268 30.152 25.916 28.568 27.212 27.248C28.508 25.928 30.104 25.268 32 25.268C33.896 25.268 35.492 25.928 36.788 27.248C38.084 28.568 38.744 30.152 38.768 32C38.792 33.848 38.132 35.444 36.788 36.788C35.444 38.132 33.848 38.792 32 38.768C30.152 38.744 28.556 38.084 27.212 36.788C25.868 35.492 25.22 33.896 25.268 32ZM27.5 32C27.5 33.248 27.944 34.316 28.832 35.204C29.72 36.092 30.776 36.524 32 36.5C33.224 36.476 34.28 36.044 35.168 35.204C36.056 34.364 36.5 33.296 36.5 32C36.5 30.704 36.056 29.648 35.168 28.832C34.28 28.016 33.224 27.572 32 27.5C30.776 27.428 29.72 27.872 28.832 28.832L32 32H27.5Z",
                  fill: "#3A63ED"
                })
              ])
            ], -1)),
            createBaseVNode("div", _hoisted_10$9, [
              createBaseVNode("div", {
                class: "monsterinsights-yir-annual-summary-label",
                textContent: toDisplayString(unref(text_total_pageviews))
              }, null, 8, _hoisted_11$8),
              createBaseVNode("div", {
                class: "monsterinsights-yir-annual-summary-value",
                textContent: toDisplayString(totalPageviewsCompact.value)
              }, null, 8, _hoisted_12$8)
            ])
          ]),
          createBaseVNode("div", _hoisted_13$7, [
            _cache[4] || (_cache[4] = createBaseVNode("div", { class: "monsterinsights-yir-annual-summary-icon" }, [
              createBaseVNode("svg", {
                width: "64",
                height: "64",
                viewBox: "0 0 64 64",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg"
              }, [
                createBaseVNode("circle", {
                  cx: "32",
                  cy: "32",
                  r: "32",
                  fill: "white"
                }),
                createBaseVNode("path", {
                  d: "M18 27.3333H46M24.2222 18V21.1111M39.7778 18V21.1111M28.8889 35.1111L32 32M32 32L35.1111 35.1111M32 32V41.3333M22.9778 46H41.0222C42.7646 46 43.6359 46 44.3013 45.6609C44.8867 45.3627 45.3627 44.8867 45.6609 44.3013C46 43.6359 46 42.7646 46 41.0222V26.0889C46 24.3465 46 23.4753 45.6609 22.8098C45.3627 22.2244 44.8867 21.7485 44.3013 21.4502C43.6359 21.1111 42.7646 21.1111 41.0222 21.1111H22.9778C21.2354 21.1111 20.3642 21.1111 19.6987 21.4502C19.1133 21.7485 18.6374 22.2244 18.3391 22.8098C18 23.4753 18 24.3465 18 26.0889V41.0222C18 42.7646 18 43.6359 18.3391 44.3013C18.6374 44.8867 19.1133 45.3627 19.6987 45.6609C20.3642 46 21.2354 46 22.9778 46Z",
                  stroke: "#31C281",
                  "stroke-width": "4",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                })
              ])
            ], -1)),
            createBaseVNode("div", _hoisted_14$7, [
              createBaseVNode("div", {
                class: "monsterinsights-yir-annual-summary-label",
                textContent: toDisplayString(unref(text_most_popular_month))
              }, null, 8, _hoisted_15$6),
              createBaseVNode("div", {
                class: "monsterinsights-yir-annual-summary-value",
                textContent: toDisplayString(mostPopularMonthLabel.value)
              }, null, 8, _hoisted_16$6)
            ])
          ]),
          createBaseVNode("div", _hoisted_17$6, [
            _cache[5] || (_cache[5] = createBaseVNode("div", { class: "monsterinsights-yir-annual-summary-icon" }, [
              createBaseVNode("svg", {
                width: "64",
                height: "64",
                viewBox: "0 0 64 64",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg"
              }, [
                createBaseVNode("circle", {
                  cx: "32",
                  cy: "32",
                  r: "32",
                  fill: "white"
                }),
                createBaseVNode("path", {
                  d: "M18.5 28H45.5M24.5 19V22M39.5 19V22M29 38.5L32 41.5M32 41.5L35 38.5M32 41.5V32.5M23.3 46H40.7C42.3801 46 43.2203 46 43.862 45.673C44.4265 45.3854 44.8854 44.9265 45.173 44.362C45.5 43.7203 45.5 42.8801 45.5 41.2V26.8C45.5 25.1198 45.5 24.2798 45.173 23.638C44.8854 23.0735 44.4265 22.6146 43.862 22.327C43.2203 22 42.3801 22 40.7 22H23.3C21.6198 22 20.7798 22 20.138 22.327C19.5735 22.6146 19.1146 23.0735 18.827 23.638C18.5 24.2798 18.5 25.1198 18.5 26.8V41.2C18.5 42.8801 18.5 43.7203 18.827 44.362C19.1146 44.9265 19.5735 45.3854 20.138 45.673C20.7798 46 21.6198 46 23.3 46Z",
                  stroke: "#EA4E64",
                  "stroke-width": "4",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                })
              ])
            ], -1)),
            createBaseVNode("div", _hoisted_18$6, [
              createBaseVNode("div", {
                class: "monsterinsights-yir-annual-summary-label",
                textContent: toDisplayString(unref(text_least_popular_month))
              }, null, 8, _hoisted_19$6),
              createBaseVNode("div", {
                class: "monsterinsights-yir-annual-summary-value",
                textContent: toDisplayString(leastPopularMonthLabel.value)
              }, null, 8, _hoisted_20$6)
            ])
          ])
        ])
      ]);
    };
  }
};
function useApexA11yTitle(wrapperRef) {
  let observer = null;
  function stripA11yTitle(root) {
    for (const titleEl of root.querySelectorAll(".apexcharts-svg > title")) {
      titleEl.remove();
    }
  }
  function attach(el) {
    observer?.disconnect();
    observer = null;
    if (!el) {
      return;
    }
    stripA11yTitle(el);
    observer = new MutationObserver(() => stripA11yTitle(el));
    observer.observe(el, { childList: true, subtree: true });
  }
  watch(wrapperRef, attach, { immediate: true });
  onBeforeUnmount(() => {
    observer?.disconnect();
    observer = null;
  });
}
const COLOR_DEFAULT = "#8491AC";
const COLOR_MAX = "#4BDE8B";
const COLOR_MIN = "#EA4E64";
const _sfc_main$b = {
  __name: "YirBarChart",
  props: {
    /** { labels: ['Jan', …], datapoints: number[], max: number, min: number } */
    series: { type: Object, required: true },
    height: { type: [String, Number], default: 280 },
    /** Series name shown by ApexCharts' accessibility label. */
    name: { type: String, default: "" },
    /** Turns a label key into the axis label. Months by default; the eCommerce panel passes weekdays. */
    labelFormat: { type: Function, default: monthShortName }
  },
  setup(__props) {
    const apexchart = m;
    const props = __props;
    const chartWrapperRef = ref(null);
    useApexA11yTitle(chartWrapperRef);
    const chartSeries = computed(() => [{ name: props.name, data: props.series.datapoints || [] }]);
    const chartOptions = computed(() => {
      const { max, min } = props.series;
      return {
        chart: { type: "bar", toolbar: { show: false } },
        plotOptions: { bar: { horizontal: false } },
        xaxis: { categories: (props.series.labels || []).map((key) => props.labelFormat(key)) },
        yaxis: { decimalsInFloat: 0 },
        colors: [
          ({ value }) => {
            if (value > 0 && value === max) {
              return COLOR_MAX;
            }
            if (value > 0 && value === min) {
              return COLOR_MIN;
            }
            return COLOR_DEFAULT;
          }
        ],
        dataLabels: { enabled: false },
        tooltip: {
          y: {
            formatter: (value) => Number.isInteger(value) ? String(value) : Number(value).toFixed(2),
            title: { formatter: () => "" }
          }
        },
        fill: { opacity: 1 }
      };
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        ref_key: "chartWrapperRef",
        ref: chartWrapperRef,
        class: "monsterinsights-yir-bar-chart"
      }, [
        createVNode(unref(apexchart), {
          class: "mi-apexcharts-scope",
          type: "bar",
          width: "100%",
          height: __props.height,
          options: chartOptions.value,
          series: chartSeries.value
        }, null, 8, ["height", "options", "series"])
      ], 512);
    };
  }
};
const _hoisted_1$a = { class: "monsterinsights-yir-measurescale-copy" };
const _hoisted_2$a = ["src"];
const _hoisted_3$9 = ["textContent"];
const _hoisted_4$a = ["textContent"];
const _hoisted_5$9 = ["href"];
const _hoisted_6$9 = ["textContent"];
const _sfc_main$a = {
  __name: "YirMeasureScalePromo",
  props: {
    /** 'callout' (under a chart) or 'end' (the larger promo before Thank You). */
    variant: { type: String, default: "callout" },
    heading: { type: String, required: true },
    body: { type: String, required: true },
    buttonText: { type: String, required: true },
    href: { type: String, required: true }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["monsterinsights-yir-measurescale", { "monsterinsights-yir-measurescale--end": __props.variant === "end" }]),
        "data-html2canvas-ignore": ""
      }, [
        createBaseVNode("div", _hoisted_1$a, [
          createBaseVNode("img", {
            class: "monsterinsights-yir-measurescale-logo",
            src: unref(logo),
            alt: "MeasureScale"
          }, null, 8, _hoisted_2$a),
          createBaseVNode("strong", {
            class: "monsterinsights-yir-measurescale-heading",
            textContent: toDisplayString(__props.heading)
          }, null, 8, _hoisted_3$9),
          createBaseVNode("p", {
            class: "monsterinsights-yir-measurescale-body",
            textContent: toDisplayString(__props.body)
          }, null, 8, _hoisted_4$a)
        ]),
        createBaseVNode("a", {
          class: "monsterinsights-yir-measurescale-button",
          href: __props.href,
          target: "_blank",
          rel: "noopener noreferrer"
        }, [
          createBaseVNode("span", {
            textContent: toDisplayString(__props.buttonText)
          }, null, 8, _hoisted_6$9),
          _cache[0] || (_cache[0] = createBaseVNode("span", { "aria-hidden": "true" }, "→", -1))
        ], 8, _hoisted_5$9)
      ], 2);
    };
  }
};
const YirMeasureScalePromo = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["__scopeId", "data-v-b3df44fd"]]);
const _hoisted_1$9 = { class: "monsterinsights-yir-visitors-by-month" };
const _hoisted_2$9 = { class: "monsterinsights-yir-section-title" };
const _hoisted_3$8 = ["textContent"];
const _hoisted_4$9 = { class: "monsterinsights-yir-visitors-by-month-chart" };
const _sfc_main$9 = {
  __name: "YirVisitorsByMonth",
  props: {
    report: { type: Object, required: true },
    /** "January 1, 2026 - December 31, 2026". */
    rangeLabel: { type: String, default: "" },
    /** For the promo's utm_campaign. */
    reportYear: { type: Number, required: true }
  },
  setup(__props) {
    const props = __props;
    const text_visitors_by_month = __$1("Visitors by Month", "google-analytics-for-wordpress");
    const text_find_out_why = __$1("Find out why", "google-analytics-for-wordpress");
    const peak = computed(() => props.report.peak_month ? monthName(props.report.peak_month) : "");
    const promoHeading = computed(
      () => peak.value ? sprintf(
        // Translators: %s is a month name, e.g. "April".
        __$1("Your traffic peaked in %s. What made that happen?", "google-analytics-for-wordpress"),
        peak.value
      ) : __$1("Want to know what drives your traffic?", "google-analytics-for-wordpress")
    );
    const promoBody = computed(
      () => peak.value ? sprintf(
        // Translators: %s is a month name, e.g. "April".
        __$1(
          "MonsterInsights shows you the peak. MeasureScale helps you find the cause. Connect your Google data to Claude or ChatGPT and ask it to compare %s with your other months, then see which pages and searches brought the extra visitors.",
          "google-analytics-for-wordpress"
        ),
        peak.value
      ) : __$1(
        "MonsterInsights shows you what happened. MeasureScale helps you find the cause. Connect your Google data to Claude or ChatGPT and ask which pages and searches brought your visitors.",
        "google-analytics-for-wordpress"
      )
    );
    const promoHref = yirPromoUrl(MEASURESCALE_URL, "chart-callout", props.reportYear);
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$9, [
        createBaseVNode("h2", _hoisted_2$9, [
          _cache[0] || (_cache[0] = createBaseVNode("svg", {
            width: "23",
            height: "23",
            viewBox: "0 0 23 23",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
          }, [
            createBaseVNode("path", {
              d: "M15.6421 8.34567L20.4294 9.51401C22.3137 9.97288 22.3137 12.6545 20.4294 13.1134L15.6421 14.2818C14.9717 14.4445 14.4477 14.9684 14.2818 15.6421L13.1134 20.4294C12.6545 22.3137 9.97289 22.3137 9.51402 20.4294L8.34568 15.6421C8.18296 14.9717 7.65899 14.4477 6.98533 14.2818L2.19806 13.1134C0.313739 12.6545 0.31374 9.97288 2.19806 9.51401L6.98533 8.34567C7.65574 8.18294 8.1797 7.65898 8.34568 6.98531L9.51402 2.19804C9.97289 0.313727 12.6545 0.313727 13.1134 2.19804L14.2818 6.98531C14.4445 7.65573 14.9684 8.17969 15.6421 8.34567Z",
              fill: "#605BFB"
            })
          ], -1)),
          createBaseVNode("span", null, toDisplayString(unref(text_visitors_by_month)), 1),
          _cache[1] || (_cache[1] = createBaseVNode("svg", {
            width: "23",
            height: "23",
            viewBox: "0 0 23 23",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
          }, [
            createBaseVNode("path", {
              d: "M15.6421 8.34567L20.4294 9.51401C22.3137 9.97288 22.3137 12.6545 20.4294 13.1134L15.6421 14.2818C14.9717 14.4445 14.4477 14.9684 14.2818 15.6421L13.1134 20.4294C12.6545 22.3137 9.97289 22.3137 9.51402 20.4294L8.34568 15.6421C8.18296 14.9717 7.65899 14.4477 6.98533 14.2818L2.19806 13.1134C0.313739 12.6545 0.31374 9.97288 2.19806 9.51401L6.98533 8.34567C7.65574 8.18294 8.1797 7.65898 8.34568 6.98531L9.51402 2.19804C9.97289 0.313727 12.6545 0.313727 13.1134 2.19804L14.2818 6.98531C14.4445 7.65573 14.9684 8.17969 15.6421 8.34567Z",
              fill: "#605BFB"
            })
          ], -1))
        ]),
        createBaseVNode("p", {
          class: "monsterinsights-yir-section-subtitle",
          textContent: toDisplayString(__props.rangeLabel)
        }, null, 8, _hoisted_3$8),
        createBaseVNode("div", _hoisted_4$9, [
          createVNode(_sfc_main$b, {
            series: __props.report.usersgraph,
            height: "270"
          }, null, 8, ["series"])
        ]),
        createVNode(YirMeasureScalePromo, {
          heading: promoHeading.value,
          body: promoBody.value,
          "button-text": unref(text_find_out_why),
          href: unref(promoHref)
        }, null, 8, ["heading", "body", "button-text", "href"])
      ]);
    };
  }
};
const _hoisted_1$8 = { class: "monsterinsights-yir-demographics-summary" };
const _hoisted_2$8 = { class: "monsterinsights-yir-section-title" };
const _hoisted_3$7 = ["textContent"];
const _hoisted_4$8 = { class: "monsterinsights-yir-demographics-summary-visitors-wrapper" };
const _hoisted_5$8 = { class: "monsterinsights-yir-demographics-summary-visitors-inner" };
const _hoisted_6$8 = { class: "monsterinsights-yir-demographics-summary-visitors-inner-row" };
const _hoisted_7$8 = { class: "monsterinsights-yir-demographics-summary-visitors-inner-item" };
const _hoisted_8$8 = { class: "monsterinsights-yir-demographics-summary-visitors-content" };
const _hoisted_9$8 = ["textContent"];
const _hoisted_10$8 = ["textContent"];
const _hoisted_11$7 = { class: "monsterinsights-yir-demographics-summary-visitors-inner-item" };
const _hoisted_12$7 = { class: "monsterinsights-yir-demographics-summary-visitors-content" };
const _hoisted_13$6 = ["textContent"];
const _hoisted_14$6 = ["textContent"];
const _hoisted_15$5 = {
  key: 0,
  class: "monsterinsights-yir-demographics-summary-visitors-inner-row is-green"
};
const _hoisted_16$5 = { class: "monsterinsights-yir-demographics-summary-visitors-inner-item" };
const _hoisted_17$5 = { class: "monsterinsights-yir-demographics-summary-visitors-content" };
const _hoisted_18$5 = ["textContent"];
const _hoisted_19$5 = ["textContent"];
const _hoisted_20$5 = { class: "monsterinsights-yir-demographics-summary-visitors-inner-item" };
const _hoisted_21$5 = { class: "monsterinsights-yir-demographics-summary-visitors-icon" };
const _hoisted_22$5 = { class: "monsterinsights-yir-demographics-summary-visitors-content" };
const _hoisted_23$5 = ["textContent"];
const _hoisted_24$4 = ["textContent"];
const _hoisted_25$3 = { class: "monsterinsights-yir-big-table" };
const _hoisted_26$3 = ["textContent"];
const _hoisted_27$3 = { class: "monsterinsights-yir-big-table-wrapper" };
const _hoisted_28$3 = { class: "monsterinsights-yir-big-table-header" };
const _hoisted_29$3 = ["textContent"];
const _hoisted_30$3 = ["textContent"];
const _hoisted_31$3 = ["textContent"];
const _hoisted_32$3 = { class: "monsterinsights-yir-big-table-column monsterinsights-yir-big-table-first-column" };
const _hoisted_33$3 = { class: "monsterinsights-yir-big-table-row-count" };
const _hoisted_34$3 = ["textContent"];
const _hoisted_35$3 = { class: "monsterinsights-yir-big-table-column monsterinsights-yir-big-table-middle-column" };
const _hoisted_36$3 = ["textContent"];
const _hoisted_37$2 = { class: "monsterinsights-yir-big-table-column monsterinsights-yir-big-table-last-column" };
const _hoisted_38$2 = ["textContent"];
const _hoisted_39$2 = { class: "monsterinsights-yir-demographics-summary-row-2-columns" };
const _hoisted_40$1 = { class: "monsterinsights-yir-small-table" };
const _hoisted_41$1 = ["textContent"];
const _hoisted_42$1 = { class: "monsterinsights-yir-small-table-wrapper" };
const _hoisted_43$1 = { class: "monsterinsights-yir-small-table-header" };
const _hoisted_44$1 = ["textContent"];
const _hoisted_45$1 = ["textContent"];
const _hoisted_46$1 = { class: "monsterinsights-yir-small-table-column monsterinsights-yir-small-table-first-column" };
const _hoisted_47$1 = { class: "monsterinsights-yir-small-table-row-count" };
const _hoisted_48$1 = ["textContent"];
const _hoisted_49$1 = { class: "monsterinsights-yir-small-table-column monsterinsights-yir-small-table-last-column" };
const _hoisted_50$1 = { class: "monsterinsights-yir-small-table" };
const _hoisted_51$1 = ["textContent"];
const _hoisted_52$1 = { class: "monsterinsights-yir-small-table-wrapper" };
const _hoisted_53$1 = { class: "monsterinsights-yir-small-table-header" };
const _hoisted_54$1 = ["textContent"];
const _hoisted_55$1 = ["textContent"];
const _hoisted_56$1 = { class: "monsterinsights-yir-small-table-column monsterinsights-yir-small-table-first-column" };
const _hoisted_57$1 = { class: "monsterinsights-yir-small-table-row-count" };
const _hoisted_58$1 = ["textContent"];
const _hoisted_59$1 = { class: "monsterinsights-yir-small-table-column monsterinsights-yir-small-table-last-column" };
const _hoisted_60$1 = ["textContent"];
const _hoisted_61$1 = { class: "monsterinsights-yir-demographics-summary-row-3-columns" };
const _hoisted_62$1 = { class: "monsterinsights-yir-demographics-summary-card" };
const _hoisted_63$1 = { class: "monsterinsights-yir-demographics-summary-card-text" };
const _hoisted_64 = { class: "monsterinsights-yir-demographics-summary-card-value" };
const _hoisted_65 = { class: "monsterinsights-yir-demographics-summary-card-text" };
const _hoisted_66 = { class: "monsterinsights-yir-demographics-summary-card" };
const _hoisted_67 = { class: "monsterinsights-yir-demographics-summary-card-text" };
const _hoisted_68 = { class: "monsterinsights-yir-demographics-summary-card-value" };
const _hoisted_69 = { class: "monsterinsights-yir-demographics-summary-card-text" };
const _hoisted_70 = { class: "monsterinsights-yir-demographics-summary-card" };
const _hoisted_71 = { class: "monsterinsights-yir-demographics-summary-card-text" };
const _hoisted_72 = { class: "monsterinsights-yir-demographics-summary-card-value" };
const _hoisted_73 = { class: "monsterinsights-yir-demographics-summary-card-text" };
const _sfc_main$8 = {
  __name: "YirDemographics",
  props: {
    report: { type: Object, required: true }
  },
  setup(__props) {
    const props = __props;
    const text_demographics_title = __$1("Demographics", "google-analytics-for-wordpress");
    const text_demographics_subtitle = __$1("How did visitors find your website?", "google-analytics-for-wordpress");
    const text_visitors = __$1("Visitors", "google-analytics-for-wordpress");
    const text_countries = __$1("Countries", "google-analytics-for-wordpress");
    const text_top_5_countries = __$1("Top 5 Countries", "google-analytics-for-wordpress");
    const text_top_country = __$1("Top Country", "google-analytics-for-wordpress");
    const text_pageviews = __$1("Pageviews", "google-analytics-for-wordpress");
    const text_where_users_came = __$1("Where Users Came From", "google-analytics-for-wordpress");
    const text_top_5_referrals = __$1("Top 5 referrals", "google-analytics-for-wordpress");
    const text_referral_source = __$1("Referral Source", "google-analytics-for-wordpress");
    const text_channel = __$1("Channel", "google-analytics-for-wordpress");
    const text_of_visitors = __$1("% of Visitors", "google-analytics-for-wordpress");
    const text_llm_visits = __$1("LLM Visits", "google-analytics-for-wordpress");
    const text_aipowered_referral = __$1("AI-powered referral sources", "google-analytics-for-wordpress");
    const text_social_media_visits = __$1("Social Media Visits", "google-analytics-for-wordpress");
    const text_traffic_coming_from = __$1("Traffic coming from Social Media platforms", "google-analytics-for-wordpress");
    const text_organic_search = __$1("Organic Search", "google-analytics-for-wordpress");
    const text_organic_search_referral = __$1("Organic Search referral sources", "google-analytics-for-wordpress");
    const totalVisitors = computed(() => commaNumber(props.report.info.users.value));
    const totalCountries = computed(() => commaNumber(props.report.info.total_countries));
    const topCountry = computed(() => props.report.countries[0] || null);
    const topCountryVisitors = computed(() => commaNumber(topCountry.value?.visitors));
    const topCountryFlagClass = computed(() => topCountry.value?.iso ? `monsterinsights-flag-${topCountry.value.iso.toLowerCase()}` : "");
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$8, [
        createBaseVNode("h2", _hoisted_2$8, [
          _cache[0] || (_cache[0] = createBaseVNode("svg", {
            width: "23",
            height: "23",
            viewBox: "0 0 23 23",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
          }, [
            createBaseVNode("path", {
              d: "M15.6421 8.34567L20.4294 9.51401C22.3137 9.97288 22.3137 12.6545 20.4294 13.1134L15.6421 14.2818C14.9717 14.4445 14.4477 14.9684 14.2818 15.6421L13.1134 20.4294C12.6545 22.3137 9.97289 22.3137 9.51402 20.4294L8.34568 15.6421C8.18296 14.9717 7.65899 14.4477 6.98533 14.2818L2.19806 13.1134C0.313739 12.6545 0.31374 9.97288 2.19806 9.51401L6.98533 8.34567C7.65574 8.18294 8.1797 7.65898 8.34568 6.98531L9.51402 2.19804C9.97289 0.313727 12.6545 0.313727 13.1134 2.19804L14.2818 6.98531C14.4445 7.65573 14.9684 8.17969 15.6421 8.34567Z",
              fill: "#605BFB"
            })
          ], -1)),
          createBaseVNode("span", null, toDisplayString(unref(text_demographics_title)), 1),
          _cache[1] || (_cache[1] = createBaseVNode("svg", {
            width: "23",
            height: "23",
            viewBox: "0 0 23 23",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
          }, [
            createBaseVNode("path", {
              d: "M15.6421 8.34567L20.4294 9.51401C22.3137 9.97288 22.3137 12.6545 20.4294 13.1134L15.6421 14.2818C14.9717 14.4445 14.4477 14.9684 14.2818 15.6421L13.1134 20.4294C12.6545 22.3137 9.97289 22.3137 9.51402 20.4294L8.34568 15.6421C8.18296 14.9717 7.65899 14.4477 6.98533 14.2818L2.19806 13.1134C0.313739 12.6545 0.31374 9.97288 2.19806 9.51401L6.98533 8.34567C7.65574 8.18294 8.1797 7.65898 8.34568 6.98531L9.51402 2.19804C9.97289 0.313727 12.6545 0.313727 13.1134 2.19804L14.2818 6.98531C14.4445 7.65573 14.9684 8.17969 15.6421 8.34567Z",
              fill: "#605BFB"
            })
          ], -1))
        ]),
        createBaseVNode("p", {
          class: "monsterinsights-yir-section-subtitle",
          textContent: toDisplayString(unref(text_demographics_subtitle))
        }, null, 8, _hoisted_3$7),
        createBaseVNode("div", _hoisted_4$8, [
          createBaseVNode("div", _hoisted_5$8, [
            createBaseVNode("div", _hoisted_6$8, [
              createBaseVNode("div", _hoisted_7$8, [
                _cache[2] || (_cache[2] = createStaticVNode('<div class="monsterinsights-yir-demographics-summary-visitors-icon"><svg width="35" height="40" viewBox="0 0 35 40" fill="none" xmlns="http://www.w3.org/2000/svg"><mask id="path-1-inside-1_3214_17846" fill="white"><path d="M17.5 21.3311C27.1494 21.3315 35.0009 29.1068 35.001 38.666C35.001 39.4027 34.3972 40 33.6553 40H1.3457C0.603792 40 0 39.4027 0 38.666C9.10644e-05 29.107 7.84843 21.332 17.5 21.3311ZM17.502 0C17.8112 1.02481e-05 18.1181 0.0150662 18.4248 0.0449219C18.7315 0.0747791 19.0357 0.119019 19.3398 0.178711C19.6442 0.238443 19.9415 0.313722 20.2383 0.40332C20.5324 0.490403 20.8244 0.594997 21.1084 0.711914C21.3925 0.828848 21.6719 0.958252 21.9434 1.10254C22.2147 1.24674 22.481 1.40323 22.7373 1.57227C22.9938 1.74151 23.2431 1.92652 23.4795 2.11816C23.7184 2.31228 23.9453 2.51591 24.1641 2.73242C24.3803 2.94892 24.589 3.17571 24.7852 3.41211C24.9813 3.64849 25.165 3.89269 25.3359 4.14648C25.5069 4.40025 25.6657 4.66144 25.8115 4.93262C25.9574 5.20136 26.0879 5.47805 26.2061 5.76172C26.3242 6.04535 26.4296 6.33196 26.5176 6.62305C26.608 6.9165 26.6838 7.21232 26.7441 7.51074C26.8045 7.80939 26.8497 8.11336 26.8799 8.41699C26.9101 8.72063 26.9248 9.02688 26.9248 9.33301C26.9248 9.6391 26.9101 9.94293 26.8799 10.249C26.8497 10.5524 26.8044 10.8534 26.7441 11.1543C26.6838 11.4529 26.6081 11.7494 26.5176 12.043C26.4296 12.3366 26.3242 12.6231 26.2061 12.9043C26.0879 13.188 25.9574 13.4621 25.8115 13.7334C25.6657 14.0021 25.5069 14.2657 25.3359 14.5195C25.165 14.7733 24.9787 15.0195 24.7852 15.2559C24.589 15.4923 24.3829 15.7196 24.1641 15.9336C23.9453 16.1476 23.7159 16.3537 23.4795 16.5479C23.2431 16.742 22.9913 16.9235 22.7373 17.0928C22.4809 17.2619 22.2173 17.4192 21.9434 17.5635C21.6693 17.7078 21.3925 17.8372 21.1084 17.9541C20.8218 18.071 20.5324 18.1756 20.2383 18.2627C19.9415 18.3498 19.6442 18.4246 19.3398 18.4844C19.0357 18.5441 18.7315 18.5893 18.4248 18.6191C18.1181 18.649 17.8087 18.6631 17.502 18.6631C17.1952 18.6631 16.8855 18.649 16.5762 18.6191C16.2695 18.5893 15.9653 18.5441 15.6611 18.4844C15.3568 18.4246 15.0595 18.3498 14.7627 18.2627C14.4685 18.1731 14.1767 18.0711 13.8926 17.9541C13.6084 17.8371 13.3292 17.7078 13.0576 17.5635C12.786 17.4191 12.5192 17.262 12.2627 17.0928C12.0064 16.9236 11.7602 16.7418 11.5215 16.5479C11.2826 16.3538 11.0557 16.1501 10.8369 15.9336C10.6181 15.7171 10.412 15.4898 10.2158 15.2559C10.0197 15.0195 9.83599 14.7733 9.66504 14.5195C9.49406 14.2657 9.3353 14.0046 9.18945 13.7334C9.04359 13.4646 8.91313 13.188 8.79492 12.9043C8.67673 12.6206 8.57142 12.3341 8.4834 12.043C8.39288 11.7493 8.31719 11.4554 8.25684 11.1543C8.19653 10.8534 8.15126 10.5524 8.12109 10.249C8.09092 9.94542 8.0752 9.6391 8.0752 9.33301C8.0752 9.02688 8.09091 8.72312 8.12109 8.41699C8.15127 8.11088 8.19648 7.80939 8.25684 7.51074C8.31716 7.21231 8.39294 6.91402 8.4834 6.62305C8.5714 6.33193 8.67676 6.04289 8.79492 5.76172C8.91311 5.47802 9.0436 5.20387 9.18945 4.93262C9.33528 4.6639 9.49407 4.40028 9.66504 4.14648C9.83604 3.89265 10.0197 3.64604 10.2158 3.41211C10.412 3.17567 10.6181 2.94895 10.8369 2.73242C11.0557 2.5159 11.2851 2.31229 11.5215 2.11816C11.7604 1.92406 12.0087 1.74149 12.2627 1.57227C12.5192 1.40306 12.7835 1.24687 13.0576 1.10254C13.3317 0.958219 13.6085 0.828868 13.8926 0.711914C14.1792 0.59497 14.4685 0.490416 14.7627 0.40332C15.0595 0.313722 15.3568 0.238443 15.6611 0.178711C15.9653 0.119026 16.2695 0.0747721 16.5762 0.0449219C16.883 0.0125676 17.1926 0 17.502 0Z"></path></mask><path d="M17.5 21.3311L17.5001 19.3311H17.4998L17.5 21.3311ZM35.001 38.666H37.001V38.666L35.001 38.666ZM33.6553 40V42H33.6553L33.6553 40ZM0 38.666L-2 38.666V38.666H0ZM17.502 0L17.502 -2H17.502V0ZM18.4248 0.0449219L18.6186 -1.94567L18.6186 -1.94567L18.4248 0.0449219ZM19.3398 0.178711L19.7251 -1.78384L19.725 -1.78385L19.3398 0.178711ZM20.2383 0.40332L19.6602 2.31799L19.6705 2.32102L20.2383 0.40332ZM21.1084 0.711914L21.8697 -1.13751L21.8697 -1.13754L21.1084 0.711914ZM21.9434 1.10254L22.882 -0.663507L22.882 -0.66354L21.9434 1.10254ZM22.7373 1.57227L23.8387 -0.0971515L23.8386 -0.0972314L22.7373 1.57227ZM23.4795 2.11816L24.7407 0.565965L24.7389 0.564523L23.4795 2.11816ZM24.1641 2.73242L25.5791 1.31899L25.5709 1.31084L24.1641 2.73242ZM24.7852 3.41211L26.3244 2.13511L26.3244 2.13507L24.7852 3.41211ZM25.3359 4.14648L26.9947 3.02912L26.9947 3.02906L25.3359 4.14648ZM25.8115 4.93262L24.05 5.87978L24.0537 5.88651L25.8115 4.93262ZM26.2061 5.76172L28.0523 4.99263L28.0522 4.99258L26.2061 5.76172ZM26.5176 6.62305L24.6031 7.20176L24.6063 7.21217L26.5176 6.62305ZM26.7441 7.51074L28.7045 7.11455L28.7045 7.11448L26.7441 7.51074ZM26.8799 8.41699L28.8701 8.21918L28.8701 8.21917L26.8799 8.41699ZM26.9248 9.33301L28.9248 9.33303V9.33301H26.9248ZM26.8799 10.249L28.8701 10.4469L28.8702 10.4452L26.8799 10.249ZM26.7441 11.1543L28.7045 11.5505L28.7052 11.5472L26.7441 11.1543ZM26.5176 12.043L24.6063 11.4538L24.604 11.4613L24.6018 11.4688L26.5176 12.043ZM26.2061 12.9043L24.3623 12.1294L24.3599 12.1352L26.2061 12.9043ZM25.8115 13.7334L27.5694 14.6873L27.573 14.6805L25.8115 13.7334ZM25.3359 14.5195L26.9947 15.637L26.9947 15.6369L25.3359 14.5195ZM24.7852 15.2559L26.3244 16.5329L26.3325 16.5231L24.7852 15.2559ZM24.1641 15.9336L25.5626 17.3633L25.5626 17.3633L24.1641 15.9336ZM23.4795 16.5479L24.7487 18.0935L24.7487 18.0935L23.4795 16.5479ZM22.7373 17.0928L23.8387 18.7622L23.8463 18.7572L22.7373 17.0928ZM21.9434 17.5635L22.8752 19.3331L22.8753 19.3331L21.9434 17.5635ZM21.1084 17.9541L21.8639 19.8059L21.8697 19.8035L21.1084 17.9541ZM20.2383 18.2627L20.8016 20.1817L20.8061 20.1804L20.2383 18.2627ZM19.3398 18.4844L19.725 20.4469L19.7251 20.4469L19.3398 18.4844ZM18.4248 18.6191L18.6186 20.6097L18.6186 20.6097L18.4248 18.6191ZM17.502 18.6631V20.6631H17.502L17.502 18.6631ZM16.5762 18.6191L16.3824 20.6097L16.384 20.6099L16.5762 18.6191ZM15.6611 18.4844L15.2759 20.4469L15.276 20.4469L15.6611 18.4844ZM14.7627 18.2627L14.1801 20.176L14.1897 20.1789L14.1994 20.1817L14.7627 18.2627ZM13.8926 17.9541L13.1313 19.8036L13.1313 19.8036L13.8926 17.9541ZM13.0576 17.5635L12.119 19.3295L12.119 19.3296L13.0576 17.5635ZM12.2627 17.0928L11.1612 18.7621L11.1613 18.7622L12.2627 17.0928ZM11.5215 16.5479L10.2603 18.1001L10.2603 18.1001L11.5215 16.5479ZM10.8369 15.9336L9.4301 17.3552L9.43013 17.3552L10.8369 15.9336ZM10.2158 15.2559L8.67654 16.5329L8.68328 16.5409L10.2158 15.2559ZM9.66504 14.5195L8.00631 15.6369L8.00632 15.637L9.66504 14.5195ZM9.18945 13.7334L10.951 12.7862L10.9473 12.7795L9.18945 13.7334ZM8.79492 12.9043L6.94873 13.6734L6.94873 13.6734L8.79492 12.9043ZM8.4834 12.043L10.3979 11.4643L10.3946 11.4538L8.4834 12.043ZM8.25684 11.1543L6.29582 11.5473L6.29584 11.5473L8.25684 11.1543ZM8.12109 10.249L6.1309 10.4468L6.13091 10.4469L8.12109 10.249ZM8.0752 9.33301H6.0752V9.33303L8.0752 9.33301ZM8.12109 8.41699L6.13074 8.22076L6.13074 8.22077L8.12109 8.41699ZM8.25684 7.51074L6.29649 7.11448L6.29647 7.11455L8.25684 7.51074ZM8.4834 6.62305L10.3932 7.21677L10.3956 7.20927L10.3978 7.20176L8.4834 6.62305ZM8.79492 5.76172L10.6387 6.5366L10.6411 6.53086L8.79492 5.76172ZM9.18945 4.93262L7.4316 3.97867L7.42794 3.98548L9.18945 4.93262ZM9.66504 4.14648L8.00632 3.02906L8.00628 3.02911L9.66504 4.14648ZM10.2158 3.41211L11.7484 4.69714L11.755 4.68915L10.2158 3.41211ZM10.8369 2.73242L9.43011 1.31084L9.4301 1.31084L10.8369 2.73242ZM11.5215 2.11816L10.2603 0.565921L10.2522 0.572514L11.5215 2.11816ZM12.2627 1.57227L11.1613 -0.0971707L11.1537 -0.0921368L12.2627 1.57227ZM13.0576 1.10254L12.1258 -0.667103L12.1257 -0.667085L13.0576 1.10254ZM13.8926 0.711914L13.137 -1.1399L13.1313 -1.13753L13.8926 0.711914ZM14.7627 0.40332L15.3305 2.32106L15.3408 2.31796L14.7627 0.40332ZM15.6611 0.178711L15.276 -1.78386L15.2759 -1.78384L15.6611 0.178711ZM16.5762 0.0449219L16.7699 2.03551L16.7779 2.03474L16.7859 2.03389L16.5762 0.0449219ZM17.5 21.3311L17.4999 23.3311C26.063 23.3315 33.0009 30.2294 33.001 38.666L35.001 38.666L37.001 38.666C37.0009 27.9841 28.2358 19.3316 17.5001 19.3311L17.5 21.3311ZM35.001 38.666H33.001C33.001 38.2804 33.3104 38 33.6552 38L33.6553 40L33.6553 42C35.4839 41.9999 37.001 40.525 37.001 38.666H35.001ZM33.6553 40V38H1.3457V40V42H33.6553V40ZM1.3457 40V38C1.69061 38 2 38.2805 2 38.666H0H-2C-2 40.5249 -0.483031 42 1.3457 42V40ZM0 38.666L2 38.666C2.00008 30.2295 8.93509 23.3319 17.5002 23.3311L17.5 21.3311L17.4998 19.3311C6.76176 19.3321 -1.9999 27.9846 -2 38.666L0 38.666ZM17.502 0L17.5019 2C17.7459 2.00001 17.9882 2.01187 18.231 2.03551L18.4248 0.0449219L18.6186 -1.94567C18.248 -1.98174 17.8765 -1.99999 17.502 -2L17.502 0ZM18.4248 0.0449219L18.231 2.03551C18.4746 2.05923 18.715 2.09423 18.9547 2.14127L19.3398 0.178711L19.725 -1.78385C19.3564 -1.85619 18.9883 -1.90967 18.6186 -1.94567L18.4248 0.0449219ZM19.3398 0.178711L18.9546 2.14126C19.1883 2.18712 19.4212 2.24578 19.6602 2.31796L20.2383 0.40332L20.8163 -1.51132C20.4619 -1.61834 20.1 -1.71024 19.7251 -1.78384L19.3398 0.178711ZM20.2383 0.40332L19.6705 2.32102C19.8928 2.38687 20.1202 2.46795 20.3471 2.56137L21.1084 0.711914L21.8697 -1.13754C21.5285 -1.27796 21.1719 -1.40606 20.8061 -1.51438L20.2383 0.40332ZM21.1084 0.711914L20.3471 2.56134C20.578 2.65642 20.7976 2.7585 21.0048 2.86862L21.9434 1.10254L22.882 -0.66354C22.5462 -0.841998 22.2069 -0.998728 21.8697 -1.13751L21.1084 0.711914ZM21.9434 1.10254L21.0047 2.86859C21.226 2.98621 21.4376 3.11083 21.636 3.24176L22.7373 1.57227L23.8386 -0.0972314C23.5245 -0.304374 23.2033 -0.492727 22.882 -0.663507L21.9434 1.10254ZM22.7373 1.57227L21.6359 3.24168C21.8313 3.37055 22.0278 3.51597 22.22 3.67181L23.4795 2.11816L24.7389 0.564523C24.4584 0.337073 24.1564 0.112462 23.8387 -0.0971515L22.7373 1.57227ZM23.4795 2.11816L22.2183 3.67036C22.4064 3.82319 22.5847 3.98322 22.7573 4.154L24.1641 2.73242L25.5709 1.31084C25.3059 1.04861 25.0304 0.801362 24.7407 0.565966L23.4795 2.11816ZM24.1641 2.73242L22.749 4.14583C22.9268 4.32379 23.0933 4.50522 23.2459 4.68915L24.7852 3.41211L26.3244 2.13507C26.0847 1.8462 25.8338 1.57405 25.5791 1.31902L24.1641 2.73242ZM24.7852 3.41211L23.2459 4.68911C23.4016 4.87675 23.5451 5.06782 23.6772 5.26391L25.3359 4.14648L26.9947 3.02906C26.7848 2.71756 26.5609 2.42023 26.3244 2.13511L24.7852 3.41211ZM25.3359 4.14648L23.6772 5.26384C23.8134 5.46614 23.9376 5.67064 24.05 5.87977L25.8115 4.93262L27.573 3.98546C27.3939 3.65225 27.2003 3.33435 26.9947 3.02912L25.3359 4.14648ZM25.8115 4.93262L24.0537 5.88651C24.1636 6.08914 24.2652 6.30352 24.3599 6.53086L26.2061 5.76172L28.0522 4.99258C27.9106 4.65258 27.7511 4.31358 27.5694 3.97872L25.8115 4.93262ZM26.2061 5.76172L24.3598 6.5308C24.4566 6.76303 24.5378 6.9856 24.6031 7.20176L26.5176 6.62305L28.432 6.04434C28.3214 5.67832 28.1918 5.32767 28.0523 4.99263L26.2061 5.76172ZM26.5176 6.62305L24.6063 7.21217C24.6779 7.44449 24.7371 7.67596 24.7838 7.907L26.7441 7.51074L28.7045 7.11448C28.6306 6.74868 28.5381 6.3885 28.4288 6.03392L26.5176 6.62305ZM26.7441 7.51074L24.7838 7.90693C24.8304 8.13786 24.8659 8.37555 24.8897 8.61481L26.8799 8.41699L28.8701 8.21917C28.8335 7.85118 28.7786 7.48093 28.7045 7.11455L26.7441 7.51074ZM26.8799 8.41699L24.8897 8.6148C24.9131 8.85071 24.9248 9.0909 24.9248 9.33301H26.9248H28.9248C28.9248 8.96286 28.907 8.59055 28.8701 8.21918L26.8799 8.41699ZM26.9248 9.33301L24.9248 9.33299C24.9248 9.57428 24.9132 9.81262 24.8895 10.0528L26.8799 10.249L28.8702 10.4452C28.9069 10.0732 28.9248 9.70393 28.9248 9.33303L26.9248 9.33301ZM26.8799 10.249L24.8897 10.0512C24.8662 10.2877 24.8308 10.5235 24.7831 10.7613L26.7441 11.1543L28.7052 11.5472C28.7781 11.1832 28.8333 10.8172 28.8701 10.4469L26.8799 10.249ZM26.7441 11.1543L24.7838 10.7581C24.7369 10.9903 24.6777 11.2224 24.6063 11.4538L26.5176 12.043L28.4288 12.6321C28.5385 12.2764 28.6307 11.9155 28.7045 11.5505L26.7441 11.1543ZM26.5176 12.043L24.6018 11.4688C24.537 11.6848 24.457 11.904 24.3623 12.1294L26.2061 12.9043L28.0498 13.6792C28.1915 13.3422 28.3221 12.9884 28.4334 12.6172L26.5176 12.043ZM26.2061 12.9043L24.3599 12.1352C24.2671 12.3579 24.1649 12.5726 24.05 12.7862L25.8115 13.7334L27.573 14.6805C27.7499 14.3517 27.9086 14.0182 28.0522 13.6734L26.2061 12.9043ZM25.8115 13.7334L24.0537 12.7795C23.9364 12.9955 23.8105 13.2043 23.6772 13.4021L25.3359 14.5195L26.9947 15.6369C27.2034 15.3271 27.395 15.0087 27.5694 14.6873L25.8115 13.7334ZM25.3359 14.5195L23.6772 13.4021C23.5469 13.5956 23.3991 13.7917 23.2378 13.9887L24.7852 15.2559L26.3325 16.5231C26.5583 16.2474 26.7831 15.9509 26.9947 15.637L25.3359 14.5195ZM24.7852 15.2559L23.2459 13.9788C23.087 14.1704 22.9275 14.3454 22.7655 14.5039L24.1641 15.9336L25.5626 17.3633C25.8382 17.0937 26.091 16.8142 26.3244 16.5329L24.7852 15.2559ZM24.1641 15.9336L22.7655 14.5039C22.5871 14.6784 22.4008 14.8457 22.2103 15.0022L23.4795 16.5479L24.7487 18.0935C25.031 17.8617 25.3034 17.6168 25.5626 17.3633L24.1641 15.9336ZM23.4795 16.5479L22.2103 15.0022C22.0378 15.1439 21.8423 15.2858 21.6284 15.4284L22.7373 17.0928L23.8463 18.7572C24.1403 18.5612 24.4484 18.3401 24.7487 18.0935L23.4795 16.5479ZM22.7373 17.0928L21.636 15.4233C21.43 15.5592 21.2229 15.6825 21.0114 15.7939L21.9434 17.5635L22.8753 19.3331C23.2118 19.1559 23.5318 18.9646 23.8387 18.7622L22.7373 17.0928ZM21.9434 17.5635L21.0115 15.7938C20.7933 15.9087 20.5734 16.0115 20.3471 16.1047L21.1084 17.9541L21.8697 19.8035C22.2116 19.6628 22.5454 19.5068 22.8752 19.3331L21.9434 17.5635ZM21.1084 17.9541L20.3529 16.1023C20.1156 16.1991 19.8895 16.2801 19.6705 16.345L20.2383 18.2627L20.8061 20.1804C21.1753 20.0711 21.528 19.943 21.8639 19.8059L21.1084 17.9541ZM20.2383 18.2627L19.675 16.3437C19.4279 16.4162 19.1904 16.4755 18.9546 16.5218L19.3398 18.4844L19.7251 20.4469C20.0979 20.3737 20.4552 20.2834 20.8016 20.1817L20.2383 18.2627ZM19.3398 18.4844L18.9547 16.5218C18.7108 16.5697 18.4705 16.6052 18.231 16.6286L18.4248 18.6191L18.6186 20.6097C18.9925 20.5733 19.3605 20.5185 19.725 20.4469L19.3398 18.4844ZM18.4248 18.6191L18.231 16.6285C17.9926 16.6518 17.7479 16.6631 17.5019 16.6631L17.502 18.6631L17.502 20.6631C17.8694 20.6631 18.2436 20.6462 18.6186 20.6097L18.4248 18.6191ZM17.502 18.6631V16.6631C17.2561 16.6631 17.0107 16.6518 16.7684 16.6284L16.5762 18.6191L16.384 20.6099C16.7603 20.6462 17.1342 20.6631 17.502 20.6631V18.6631ZM16.5762 18.6191L16.7699 16.6285C16.5305 16.6052 16.2902 16.5697 16.0463 16.5218L15.6611 18.4844L15.276 20.4469C15.6404 20.5184 16.0085 20.5733 16.3824 20.6097L16.5762 18.6191ZM15.6611 18.4844L16.0464 16.5218C15.8106 16.4755 15.5731 16.4162 15.326 16.3437L14.7627 18.2627L14.1994 20.1817C14.5458 20.2834 14.903 20.3737 15.2759 20.4469L15.6611 18.4844ZM14.7627 18.2627L15.3453 16.3494C15.1029 16.2756 14.8716 16.1943 14.6538 16.1046L13.8926 17.9541L13.1313 19.8036C13.4818 19.9478 13.8341 20.0706 14.1801 20.176L14.7627 18.2627ZM13.8926 17.9541L14.6539 16.1047C14.4229 16.0096 14.2035 15.9076 13.9962 15.7974L13.0576 17.5635L12.119 19.3296C12.4549 19.508 12.794 19.6647 13.1313 19.8036L13.8926 17.9541ZM13.0576 17.5635L13.9962 15.7974C13.776 15.6804 13.5639 15.5552 13.3641 15.4234L12.2627 17.0928L11.1613 18.7622C11.4745 18.9688 11.7961 19.1579 12.119 19.3295L13.0576 17.5635ZM12.2627 17.0928L13.3642 15.4234C13.1668 15.2932 12.9738 15.1509 12.7827 14.9956L11.5215 16.5479L10.2603 18.1001C10.5467 18.3328 10.8459 18.5541 11.1612 18.7621L12.2627 17.0928ZM11.5215 16.5479L12.7827 14.9956C12.5947 14.8429 12.4163 14.6828 12.2437 14.512L10.8369 15.9336L9.43013 17.3552C9.69506 17.6174 9.97055 17.8647 10.2603 18.1001L11.5215 16.5479ZM10.8369 15.9336L12.2437 14.512C12.0756 14.3456 11.9113 14.1651 11.7484 13.9708L10.2158 15.2559L8.68328 16.5409C8.91268 16.8145 9.16062 17.0885 9.4301 17.3552L10.8369 15.9336ZM10.2158 15.2559L11.7551 13.9789C11.6027 13.7952 11.4587 13.6024 11.3238 13.4021L9.66504 14.5195L8.00632 15.637C8.21332 15.9442 8.4368 16.2438 8.67656 16.5328L10.2158 15.2559ZM9.66504 14.5195L11.3238 13.4021C11.1875 13.1998 11.0635 12.9955 10.9509 12.7862L9.18945 13.7334L7.42796 14.6806C7.60713 15.0138 7.8006 15.3316 8.00631 15.6369L9.66504 14.5195ZM9.18945 13.7334L10.9473 12.7795C10.8373 12.5768 10.7359 12.3626 10.6411 12.1352L8.79492 12.9043L6.94873 13.6734C7.09039 14.0135 7.24984 14.3524 7.43161 14.6873L9.18945 13.7334ZM8.79492 12.9043L10.6411 12.1352C10.5444 11.9029 10.4632 11.6805 10.3978 11.4643L8.4834 12.043L6.56895 12.6217C6.67962 12.9878 6.80909 13.3383 6.94873 13.6734L8.79492 12.9043ZM8.4834 12.043L10.3946 11.4538C10.3226 11.2199 10.264 10.9915 10.2178 10.7613L8.25684 11.1543L6.29584 11.5473C6.37038 11.9193 6.4632 12.2787 6.57215 12.6321L8.4834 12.043ZM8.25684 11.1543L10.2179 10.7613C10.1702 10.5235 10.1348 10.2877 10.1113 10.0512L8.12109 10.249L6.13091 10.4469C6.16772 10.8172 6.22287 11.1832 6.29582 11.5473L8.25684 11.1543ZM8.12109 10.249L10.1113 10.0512C10.0874 9.81112 10.0752 9.57084 10.0752 9.33299L8.0752 9.33301L6.0752 9.33303C6.0752 9.70737 6.09441 10.0797 6.1309 10.4468L8.12109 10.249ZM8.0752 9.33301H10.0752C10.0752 9.09593 10.0873 8.85773 10.1114 8.61321L8.12109 8.41699L6.13074 8.22077C6.09449 8.5885 6.0752 8.95783 6.0752 9.33301H8.0752ZM8.12109 8.41699L10.1114 8.61322C10.135 8.37389 10.1703 8.13914 10.2172 7.90693L8.25684 7.51074L6.29647 7.11455C6.22269 7.47963 6.16751 7.84787 6.13074 8.22076L8.12109 8.41699ZM8.25684 7.51074L10.2172 7.90701C10.2645 7.67306 10.3236 7.44076 10.3932 7.21677L8.4834 6.62305L6.57356 6.02932C6.46228 6.38728 6.36984 6.75157 6.29649 7.11448L8.25684 7.51074ZM8.4834 6.62305L10.3978 7.20176C10.4642 6.98214 10.5454 6.75858 10.6387 6.5366L8.79492 5.76172L6.95113 4.98684C6.80809 5.3272 6.67857 5.68172 6.56895 6.04434L8.4834 6.62305ZM8.79492 5.76172L10.6411 6.53086C10.7339 6.30817 10.8361 6.09342 10.951 5.87976L9.18945 4.93262L7.42794 3.98548C7.25112 4.31433 7.09234 4.64787 6.94873 4.99258L8.79492 5.76172ZM9.18945 4.93262L10.9473 5.88655C11.0645 5.67049 11.1905 5.4617 11.3238 5.26386L9.66504 4.14648L8.00628 3.02911C7.79763 3.33886 7.60602 3.6573 7.43161 3.97868L9.18945 4.93262ZM9.66504 4.14648L11.3238 5.26391C11.4597 5.06206 11.6016 4.87213 11.7484 4.69712L10.2158 3.41211L8.68326 2.12709C8.43771 2.41995 8.21234 2.72323 8.00632 3.02906L9.66504 4.14648ZM10.2158 3.41211L11.755 4.68915C11.9127 4.49916 12.0748 4.32114 12.2437 4.154L10.8369 2.73242L9.4301 1.31084C9.1614 1.57676 8.91132 1.85218 8.67661 2.13507L10.2158 3.41211ZM10.8369 2.73242L12.2437 4.154C12.4116 3.9879 12.5938 3.82556 12.7907 3.66381L11.5215 2.11816L10.2522 0.572514C9.97641 0.799024 9.69985 1.0439 9.43011 1.31084L10.8369 2.73242ZM11.5215 2.11816L12.7827 3.67039C12.9717 3.51678 13.1692 3.37157 13.3716 3.23667L12.2627 1.57227L11.1537 -0.0921368C10.8482 0.111411 10.549 0.331329 10.2603 0.565942L11.5215 2.11816ZM12.2627 1.57227L13.3641 3.24168C13.5652 3.10903 13.7729 2.98622 13.9895 2.87216L13.0576 1.10254L12.1257 -0.667085C11.7942 -0.492484 11.4732 -0.302906 11.1613 -0.0971535L12.2627 1.57227ZM13.0576 1.10254L13.9895 2.87218C14.2077 2.75725 14.4276 2.65451 14.6539 2.56136L13.8926 0.711914L13.1313 -1.13753C12.7893 -0.996769 12.4556 -0.840811 12.1258 -0.667103L13.0576 1.10254ZM13.8926 0.711914L14.6481 2.56372C14.8854 2.46689 15.1114 2.3859 15.3305 2.32103L14.7627 0.40332L14.1949 -1.51439C13.8257 -1.40507 13.473 -1.27695 13.137 -1.13989L13.8926 0.711914ZM14.7627 0.40332L15.3408 2.31796C15.5798 2.24578 15.8127 2.18712 16.0464 2.14126L15.6611 0.178711L15.2759 -1.78384C14.9009 -1.71024 14.5391 -1.61834 14.1846 -1.51132L14.7627 0.40332ZM15.6611 0.178711L16.0463 2.14128C16.2861 2.09422 16.5264 2.05922 16.7699 2.03551L16.5762 0.0449219L16.3824 -1.94567C16.0126 -1.90968 15.6445 -1.85617 15.276 -1.78386L15.6611 0.178711ZM16.5762 0.0449219L16.7859 2.03389C17.008 2.01048 17.2456 2 17.502 2V0V-2C17.1396 -2 16.758 -1.98534 16.3664 -1.94405L16.5762 0.0449219Z" fill="#393F4C" mask="url(#path-1-inside-1_3214_17846)"></path></svg></div>', 1)),
                createBaseVNode("div", _hoisted_8$8, [
                  createBaseVNode("div", {
                    class: "monsterinsights-yir-demographics-summary-visitors-value",
                    textContent: toDisplayString(totalVisitors.value)
                  }, null, 8, _hoisted_9$8),
                  createBaseVNode("div", {
                    class: "monsterinsights-yir-demographics-summary-visitors-label",
                    textContent: toDisplayString(unref(text_visitors))
                  }, null, 8, _hoisted_10$8)
                ])
              ]),
              createBaseVNode("div", _hoisted_11$7, [
                _cache[3] || (_cache[3] = createBaseVNode("div", { class: "monsterinsights-yir-demographics-summary-visitors-icon" }, [
                  createBaseVNode("svg", {
                    width: "40",
                    height: "40",
                    viewBox: "0 0 40 40",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg"
                  }, [
                    createBaseVNode("path", {
                      d: "M19.9988 0C8.97157 0 0 8.97157 0 19.9988C0 31.0259 8.97157 39.9975 19.9988 39.9975C31.0259 39.9975 39.9975 31.0259 39.9975 19.9988C39.9975 8.97157 31.0259 0 19.9988 0ZM1.19953 19.9988C1.19953 16.338 2.25222 12.9161 4.07142 10.0243C2.98637 12.6946 3.45424 13.812 3.58614 14.0882C3.90717 14.7676 4.20083 14.6631 4.97729 15.676C5.28091 16.0692 6.35102 17.4977 6.58744 19.3691C6.7716 20.8374 6.21913 20.7777 6.32863 22.5621C6.36098 23.0971 6.46799 24.5878 7.28427 26.1731C7.8467 27.2656 8.20506 27.3577 8.54352 28.3432C8.84465 29.2291 8.7675 29.7766 8.7899 30.9264C8.81727 32.4519 8.8546 34.3358 9.3598 35.4906C4.43477 32.0986 1.19953 26.4195 1.19953 20.0012V19.9988ZM11.0222 36.5109C11.1392 36.491 11.2537 36.4611 11.3607 36.4263C12.1595 36.1575 12.1272 34.7863 12.5328 34.1193C13.0878 33.2035 13.9837 32.4793 15.0289 32.2056C15.6411 32.0438 16.338 31.999 16.7784 31.5436C17.4429 30.8567 17.1916 29.5626 17.9506 28.9828C18.421 28.6244 19.1228 28.6816 19.5632 28.2884C19.9913 27.9102 20.0162 27.2208 19.7723 26.7007C19.4886 26.0934 19.068 25.755 18.6474 25.424C17.102 24.2071 17.6246 23.443 15.8004 21.5766C14.907 20.6607 14.0808 20.1257 13.7323 19.9117C12.9982 19.4637 12.3785 19.2099 11.943 19.0332C11.2985 18.7743 10.4001 18.4682 9.28016 18.2517L9.09351 16.6963C9.57382 17.0821 10.0715 17.4778 10.6589 17.6644C11.2462 17.8511 11.9579 17.7864 12.3885 17.3459C12.819 16.9054 12.7941 16.0468 12.2516 15.7506C11.841 15.5267 11.5622 15.6834 10.7037 15.6113C9.5564 15.5117 9.49916 15.019 7.62521 14.4391C6.71685 14.1554 6.51776 14.2077 6.32863 13.9464C5.71393 13.0953 6.67952 10.9351 7.62521 10.8729C8.60325 10.8082 9.21545 13.0106 9.96703 12.8414C10.5867 12.702 10.303 11.184 11.2985 10.5568C12.0426 10.089 12.5527 10.7186 13.7323 10.5021C15.5018 10.1786 15.788 8.26479 17.2737 8.16525C17.9282 8.12045 18.5006 8.43402 18.9262 8.76252C19.2447 8.73017 19.7449 8.62813 20.2252 8.28719C21.482 7.39377 21.3999 5.699 21.3924 5.55466C21.0291 5.1291 20.9071 4.51191 21.0788 3.97934C21.2157 3.56374 21.5069 3.22031 21.6985 2.82461C21.8876 2.43141 21.9548 1.91377 21.6612 1.59024C21.3675 1.26672 20.6682 1.44093 20.708 1.87644C20.4392 1.38866 19.6703 1.28414 19.282 1.68232C19.6155 2.13277 19.6951 2.70018 19.4687 3.12076C19.1476 3.71555 18.2268 3.97934 17.4429 3.51646C17.8087 2.78728 18.1746 2.05811 18.5379 1.32894C18.411 1.314 18.2741 1.29658 18.1298 1.28414C18.742 1.22441 19.3642 1.19206 19.9913 1.19206C20.9644 1.19206 21.92 1.26672 22.8557 1.41106C22.5397 1.61513 22.3032 1.94861 22.1863 2.45132C22.032 3.10832 22.2336 3.83749 22.6989 4.32527C22.6666 4.6687 22.5322 5.00218 22.3182 5.27344C22.6218 5.45262 22.9403 5.63927 23.2937 5.66416C23.6471 5.69153 24.0428 5.50737 24.1349 5.16394C24.1847 4.98227 24.1523 4.76078 24.2842 4.62639C24.4211 4.48454 24.65 4.51938 24.8417 4.56666L28.1242 5.34561C28.3158 5.39041 28.5373 5.43022 28.6941 5.30828C28.831 5.20127 28.8633 5.00964 28.8658 4.83544C28.8733 4.39744 28.7613 3.96192 28.5448 3.58365C28.4353 3.39202 28.3009 3.21782 28.1516 3.05855C30.2968 4.09631 32.213 5.52728 33.8107 7.26187C33.308 7.09015 32.8178 7.12997 32.3623 7.48833C31.8845 7.86661 31.6382 8.51614 31.7452 9.11342C30.9762 8.78243 29.9683 9.23785 29.707 10.0342C29.4457 10.8306 29.9907 11.7937 30.8069 11.9803C30.6278 11.3781 31.2051 10.7908 31.8099 10.6191C32.4146 10.4448 33.0641 10.522 33.6764 10.3801C33.9053 10.3279 34.1641 10.2458 34.3607 10.3727C34.6619 10.5693 34.5125 11.0819 34.194 11.2512C33.8754 11.4179 33.4947 11.3632 33.1338 11.3557C32.7531 11.3457 32.3499 11.4055 32.0637 11.6543C31.775 11.9032 31.673 12.3885 31.9318 12.6647L30.9239 12.7269C30.9563 13.0455 30.9836 13.364 31.016 13.6826C30.8269 13.695 30.6402 13.7075 30.4536 13.7224C30.145 14.3595 30.0106 15.0812 30.0703 15.788C30.466 16.0742 30.9438 16.2484 31.4316 16.2807C31.8248 15.1335 33.1065 14.3645 34.306 14.5536C35.4234 14.7303 36.3293 15.6436 36.7548 16.6913C36.8768 16.9925 37.0087 17.3483 37.3197 17.4429C37.581 17.5226 37.8598 17.3707 38.0613 17.1866C38.2355 17.0298 38.3774 16.8456 38.4944 16.6466C38.5267 16.8257 38.5566 17.0074 38.584 17.1891C37.6233 18.1895 36.8618 18.3786 36.3292 18.3488C35.1173 18.2791 35.0103 17.0771 33.2782 16.7137C32.1334 16.4723 31.7153 16.9029 30.5431 16.4649C30.2893 16.3703 29.9359 16.211 29.6423 16.3703C29.3038 16.5545 29.3984 16.9701 29.147 17.4653C28.7289 18.2915 27.9375 18.1771 27.3552 18.8789C27.069 19.2248 26.7952 19.8146 26.8948 20.8847C26.6484 21.1261 26.0213 21.8105 25.979 22.786C25.9242 24.0403 26.8649 25.0756 27.6936 25.5683C29.0375 26.3622 29.9334 25.7127 30.8045 26.5688C31.2972 27.0541 31.5063 27.7608 31.3918 28.4427C31.2499 29.2889 31.1927 29.3038 30.354 30.909C29.5377 32.4694 28.4801 32.5291 27.9649 33.4225C27.7409 33.8083 27.614 34.2935 27.3452 34.8386C27.069 35.3985 27.4124 36.0679 28.0271 36.1725C28.383 36.2322 28.7389 36.2795 29.0052 36.3044C29.1097 36.3143 29.2142 36.3168 29.3162 36.3168C26.5663 37.8946 23.3833 38.798 19.9913 38.798C16.5993 38.798 13.6826 37.9693 11.0123 36.5109H11.0222Z",
                      fill: "#393F4C"
                    })
                  ])
                ], -1)),
                createBaseVNode("div", _hoisted_12$7, [
                  createBaseVNode("div", {
                    class: "monsterinsights-yir-demographics-summary-visitors-value",
                    textContent: toDisplayString(totalCountries.value)
                  }, null, 8, _hoisted_13$6),
                  createBaseVNode("div", {
                    class: "monsterinsights-yir-demographics-summary-visitors-label",
                    textContent: toDisplayString(unref(text_countries))
                  }, null, 8, _hoisted_14$6)
                ])
              ])
            ]),
            topCountry.value ? (openBlock(), createElementBlock("div", _hoisted_15$5, [
              createBaseVNode("div", _hoisted_16$5, [
                _cache[4] || (_cache[4] = createBaseVNode("div", { class: "monsterinsights-yir-demographics-summary-visitors-icon" }, [
                  createBaseVNode("svg", {
                    width: "48",
                    height: "48",
                    viewBox: "0 0 48 48",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg"
                  }, [
                    createBaseVNode("path", {
                      d: "M23.9985 0C10.7659 0 0 10.7659 0 23.9985C0 37.2311 10.7659 47.997 23.9985 47.997C37.2311 47.997 47.997 37.2311 47.997 23.9985C47.997 10.7659 37.2311 0 23.9985 0ZM1.43943 23.9985C1.43943 19.6056 2.70267 15.4993 4.88571 12.0291C3.58365 15.2335 4.14509 16.5744 4.30337 16.9059C4.68861 17.7211 5.041 17.5957 5.97275 18.8112C6.33709 19.283 7.62123 20.9972 7.90493 23.243C8.12593 25.0049 7.46295 24.9332 7.59435 27.0745C7.63317 27.7165 7.76159 29.5054 8.74112 31.4077C9.41604 32.7187 9.84608 32.8292 10.2522 34.0118C10.6136 35.075 10.521 35.732 10.5479 37.1117C10.5807 38.9423 10.6255 41.203 11.2318 42.5887C5.32172 38.5183 1.43943 31.7034 1.43943 24.0015V23.9985ZM13.2267 43.8131C13.367 43.7892 13.5044 43.7534 13.6328 43.7116C14.5914 43.389 14.5526 41.7435 15.0394 40.9432C15.7053 39.8442 16.7804 38.9752 18.0347 38.6467C18.7694 38.4526 19.6056 38.3988 20.1341 37.8523C20.9315 37.0281 20.6299 35.4751 21.5407 34.7793C22.1051 34.3493 22.9473 34.418 23.4759 33.9461C23.9895 33.4922 24.0194 32.665 23.7267 32.0408C23.3863 31.3121 22.8816 30.906 22.3769 30.5088C20.5224 29.0485 21.1495 28.1316 18.9605 25.8919C17.8884 24.7929 16.8969 24.1508 16.4788 23.894C15.5978 23.3564 14.8542 23.0518 14.3316 22.8398C13.5581 22.5292 12.4801 22.1619 11.1362 21.9021L10.9122 20.0356C11.4886 20.4985 12.0859 20.9733 12.7906 21.1973C13.4954 21.4213 14.3495 21.3436 14.8662 20.815C15.3828 20.2864 15.353 19.2561 14.7019 18.9008C14.2092 18.632 13.8747 18.8201 12.8444 18.7335C11.4677 18.6141 11.399 18.0228 9.15025 17.3269C8.06023 16.9865 7.82132 17.0492 7.59435 16.7356C6.85672 15.7143 8.01543 13.1221 9.15025 13.0475C10.3239 12.9698 11.0585 15.6128 11.9604 15.4097C12.704 15.2425 12.3636 13.4208 13.5581 12.6682C14.4511 12.1068 15.0633 12.8623 16.4788 12.6025C18.6021 12.2143 18.9456 9.91775 20.7284 9.7983C21.5138 9.74454 22.2007 10.1208 22.7114 10.515C23.0936 10.4762 23.6939 10.3538 24.2703 9.94463C25.7784 8.87252 25.6798 6.8388 25.6709 6.66559C25.2349 6.15492 25.0885 5.4143 25.2946 4.77521C25.4588 4.27649 25.8083 3.86437 26.0382 3.38954C26.2652 2.91769 26.3458 2.29652 25.9934 1.90829C25.641 1.52006 24.8018 1.72911 24.8496 2.25173C24.5271 1.6664 23.6043 1.54097 23.1384 2.01879C23.5386 2.55932 23.6342 3.24022 23.3624 3.74491C22.9772 4.45866 21.8722 4.77521 20.9315 4.21975C21.3705 3.34474 21.8095 2.46973 22.2455 1.59472C22.0932 1.57681 21.9289 1.5559 21.7557 1.54097C22.4904 1.4693 23.237 1.43047 23.9895 1.43047C25.1572 1.43047 26.304 1.52006 27.4269 1.69327C27.0476 1.93816 26.7639 2.33833 26.6235 2.94158C26.4384 3.72998 26.6803 4.60499 27.2387 5.19032C27.1999 5.60244 27.0386 6.00261 26.7818 6.32813C27.1461 6.54315 27.5284 6.76713 27.9525 6.79699C28.3765 6.82984 28.8514 6.60885 28.9619 6.19673C29.0216 5.97872 28.9828 5.71293 29.141 5.55167C29.3053 5.38145 29.58 5.42326 29.81 5.48L33.749 6.41473C33.979 6.46849 34.2448 6.51627 34.4329 6.36994C34.5972 6.24152 34.636 6.01157 34.639 5.80253C34.6479 5.27692 34.5135 4.75431 34.2537 4.30038C34.1223 4.07043 33.9611 3.86138 33.7819 3.67025C36.3561 4.91557 38.6556 6.63274 40.5729 8.71424C39.9696 8.50818 39.3813 8.55596 38.8348 8.986C38.2614 9.43993 37.9658 10.2194 38.0942 10.9361C37.1714 10.5389 35.9619 11.0854 35.6484 12.0411C35.3348 12.9967 35.9888 14.1524 36.9683 14.3764C36.7533 13.6537 37.4462 12.9489 38.1718 12.7429C38.8975 12.5338 39.677 12.6264 40.4116 12.4562C40.6864 12.3935 40.997 12.2949 41.2329 12.4472C41.5942 12.6831 41.415 13.2983 41.0328 13.5014C40.6505 13.7015 40.1936 13.6358 39.7606 13.6268C39.3037 13.6149 38.8199 13.6866 38.4765 13.9852C38.13 14.2838 38.0076 14.8662 38.3182 15.1977L37.1087 15.2723C37.1475 15.6546 37.1804 16.0368 37.2192 16.4191C36.9922 16.434 36.7682 16.449 36.5443 16.4669C36.174 17.2314 36.0127 18.0974 36.0844 18.9456C36.5592 19.289 37.1326 19.498 37.7179 19.5369C38.1898 18.1601 39.7277 17.2374 41.1672 17.4643C42.5081 17.6764 43.5951 18.7724 44.1058 20.0296C44.2521 20.391 44.4104 20.818 44.7837 20.9315C45.0972 21.0271 45.4317 20.8449 45.6736 20.6239C45.8827 20.4358 46.0529 20.2148 46.1932 19.9759C46.2321 20.1909 46.2679 20.4089 46.3008 20.6269C45.148 21.8274 44.2342 22.0544 43.5951 22.0185C42.1407 21.9349 42.0123 20.4925 39.9338 20.0565C38.5601 19.7668 38.0584 20.2835 36.6518 19.7579C36.3472 19.6444 35.9231 19.4532 35.5707 19.6444C35.1646 19.8654 35.278 20.3641 34.9764 20.9584C34.4747 21.9499 33.525 21.8125 32.8262 22.6546C32.4828 23.0697 32.1543 23.7775 32.2738 25.0617C31.9781 25.3513 31.2255 26.1726 31.1748 27.3432C31.1091 28.8484 32.2379 30.0907 33.2324 30.682C34.845 31.6347 35.9201 30.8552 36.9653 31.8825C37.5566 32.4649 37.8075 33.313 37.6701 34.1313C37.4999 35.1466 37.4312 35.1646 36.4248 37.0908C35.4453 38.9632 34.1761 39.0349 33.5579 40.107C33.2891 40.5699 33.1368 41.1522 32.8143 41.8063C32.4828 42.4782 32.8949 43.2815 33.6326 43.407C34.0596 43.4786 34.4867 43.5354 34.8062 43.5652C34.9316 43.5772 35.0571 43.5802 35.1795 43.5802C31.8796 45.4735 28.06 46.5576 23.9895 46.5576C19.9191 46.5576 16.4191 45.5631 13.2147 43.8131H13.2267Z",
                      fill: "white"
                    })
                  ])
                ], -1)),
                createBaseVNode("div", _hoisted_17$5, [
                  createBaseVNode("div", {
                    class: "monsterinsights-yir-demographics-summary-visitors-value",
                    textContent: toDisplayString(topCountryVisitors.value)
                  }, null, 8, _hoisted_18$5),
                  createBaseVNode("div", {
                    class: "monsterinsights-yir-demographics-summary-visitors-label",
                    textContent: toDisplayString(unref(text_visitors))
                  }, null, 8, _hoisted_19$5)
                ])
              ]),
              createBaseVNode("div", _hoisted_20$5, [
                createBaseVNode("div", _hoisted_21$5, [
                  createBaseVNode("span", {
                    class: normalizeClass(["monsterinsights-flag", topCountryFlagClass.value])
                  }, null, 2)
                ]),
                createBaseVNode("div", _hoisted_22$5, [
                  createBaseVNode("div", {
                    class: "monsterinsights-yir-demographics-summary-visitors-value",
                    textContent: toDisplayString(topCountry.value.top_city ? topCountry.value.top_city : topCountry.value.name)
                  }, null, 8, _hoisted_23$5),
                  createBaseVNode("div", {
                    class: "monsterinsights-yir-demographics-summary-visitors-label",
                    textContent: toDisplayString(topCountry.value.name)
                  }, null, 8, _hoisted_24$4)
                ])
              ])
            ])) : createCommentVNode("", true)
          ]),
          _cache[5] || (_cache[5] = createStaticVNode('<div class="monsterinsights-yir-demographics-charlie"><svg width="205" height="200" viewBox="0 0 205 200" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M148.008 168.398H111.899V200H147.349C152.955 197.527 157.571 194.009 160.924 189.887C159.605 183.072 154.713 174.169 148.008 168.398Z" fill="#6F4BBB"></path><path d="M145.919 171.036C150.701 175.982 155.428 181.973 157.021 188.788C154.163 192.196 150.426 194.834 146.414 196.757H116.076V171.036H145.919Z" fill="#7D5DC2"></path><path d="M154.272 181.808C155.206 183.127 156.965 188.459 157.075 188.788C154.217 192.196 150.48 194.834 146.468 196.758H130.31V182.963C138.279 182.908 146.248 182.523 154.272 181.808Z" fill="#9478CF"></path><path d="M148.173 193.294C144.435 194.559 142.677 196.922 142.127 200H155.153C154.273 197.361 151.8 194.119 148.173 193.294Z" fill="#5F3EA7"></path><path d="M148.226 194.724C150.26 195.273 151.963 196.867 153.063 198.681H148.171V194.724H148.226Z" fill="#6F4BBB"></path><path d="M135.311 192.525C130.31 193.899 127.892 197.251 127.287 199.999H144.654C143.5 197.087 139.983 193.184 135.311 192.525Z" fill="#5F3EA7"></path><path d="M135.423 193.899C138.171 194.394 140.864 196.318 142.458 198.681H135.313V193.899H135.423Z" fill="#6F4BBB"></path><path d="M68.5904 168.398H104.699V200H69.2499C63.644 197.527 59.0273 194.009 55.6748 189.887C56.9389 183.072 61.8303 174.169 68.5904 168.398Z" fill="#6F4BBB"></path><path d="M70.6234 171.036C65.8418 175.982 61.1153 181.973 59.5214 188.788C62.3794 192.196 66.1166 194.834 70.1287 196.757H100.467V171.036H70.6234Z" fill="#7D5DC2"></path><path d="M62.3245 181.808C61.3902 183.127 59.6315 188.459 59.5216 188.788C62.3795 192.196 66.1168 194.834 70.1289 196.758H86.2872V182.963C78.3179 182.908 70.2938 182.523 62.3245 181.808Z" fill="#9478CF"></path><path d="M68.3702 193.294C72.1075 194.559 73.8662 196.922 74.4158 200H61.3903C62.2696 197.361 64.7428 194.119 68.3702 193.294Z" fill="#5F3EA7"></path><path d="M68.3159 194.724C66.2824 195.273 64.5787 196.867 63.4794 198.681H68.3709V194.724H68.3159Z" fill="#6F4BBB"></path><path d="M81.2298 192.525C86.2312 193.899 88.6494 197.251 89.254 199.999H71.8866C73.0407 197.087 76.5582 193.184 81.2298 192.525Z" fill="#5F3EA7"></path><path d="M81.1756 193.899C78.4276 194.394 75.7345 196.318 74.1407 198.681H81.2855V193.899H81.1756Z" fill="#6F4BBB"></path><path d="M204.835 178.126C204.615 183.896 203.296 188.403 200.768 191.206C196.811 190.876 193.459 186.479 191.92 182.687C194.228 178.675 198.735 176.861 204.835 178.126Z" fill="#5F3EA7"></path><path d="M202.803 179.72C202.693 183.072 201.814 186.535 200 189.063L198.461 179.94C199.835 179.61 201.319 179.61 202.803 179.72Z" fill="#6F4BBB"></path><path d="M194.834 181.204C194.449 186.37 193.79 190.932 190.547 195.548C184.721 194.284 180.16 191.042 178.236 185.875C181.094 179.335 187.909 178.456 194.834 181.204Z" fill="#5F3EA7"></path><path d="M189.721 193.35L185.819 181.863C188.017 181.424 190.491 181.753 192.854 182.523C192.469 186.425 191.81 189.887 189.721 193.35Z" fill="#6F4BBB"></path><path d="M175.707 185.435C174.718 191.316 169.167 194.229 166.364 194.064C165.1 191.92 163.836 189.117 163.836 185.765L166.254 183.731C169.936 183.017 173.838 183.291 175.707 185.435Z" fill="#5F3EA7"></path><path d="M167.354 192.085C166.255 190.437 165.54 187.908 165.43 185.49L169.388 184.831L167.354 192.085Z" fill="#6F4BBB"></path><path d="M163.78 106.623V185.711C177.465 187.414 193.404 186.865 204.835 178.071C204.615 170.706 203.901 163.507 202.582 156.637C200.109 144.216 195.437 132.894 187.358 123.606C180.213 115.417 173.068 111.514 163.78 106.623Z" fill="#6F4BBB"></path><path d="M200.989 176.257C193.844 181.754 176.697 183.457 167.683 182.303V112.998C190.931 125.364 200.165 148.173 200.989 176.257Z" fill="#9478CF"></path><path d="M200.989 176.257C197.362 179.06 191.206 180.819 184.776 181.808C183.842 164.166 183.952 137.62 187.909 130.585C196.537 142.842 200.44 158.505 200.989 176.257Z" fill="#A58DD4"></path><path d="M184.776 164.495C181.754 164.495 179.335 166.913 179.335 169.936C179.335 172.959 181.754 175.377 184.776 175.377C187.799 175.377 190.218 172.959 190.218 169.936C190.218 166.913 187.799 164.495 184.776 164.495Z" fill="#9478CF"></path><path d="M171.806 44.9574C173.4 34.6798 171.641 29.3487 169.553 19.9505C163.012 25.3916 158.835 29.2937 150.866 33.3058C149.272 23.3581 145.755 13.9599 140.644 5.16625L137.621 0C125.969 8.79362 116.022 15.8285 108.327 27.4801C100.633 15.8285 90.6849 8.79362 79.0334 0L76.0106 5.16625C70.8993 13.9599 67.3818 23.3581 65.788 33.3058C57.8188 29.2937 53.6418 25.3916 47.1015 19.9505C44.9581 29.2937 43.2543 34.6249 44.8482 44.9574L30.4486 48.9145C33.3065 86.5072 36.2194 118.549 39.9017 156.142C40.3964 161.308 40.946 166.529 41.4956 171.695C41.6605 173.179 43.4742 175.872 51.1686 175.927C88.7613 178.456 128.113 178.456 165.651 175.927C173.345 175.817 175.159 173.179 175.323 171.695C175.873 166.419 176.423 161.143 176.917 155.867C177.137 153.723 177.357 151.58 177.577 149.382C180.71 115.856 183.787 82.4402 186.37 48.8595L171.971 44.9024H171.806V44.9574Z" fill="#6F4BBB"></path><path d="M136.027 7.85938C142.238 18.4117 145.7 29.5686 146.36 41.1102C152.735 38.692 159.99 34.7349 166.255 29.6236C167.519 35.2295 167.245 42.5392 165.541 48.9146C170.817 50.1237 175.708 51.3878 180.6 52.8167C177.962 87.3317 175.489 121.847 172.081 156.252C171.751 159.659 171.037 167.024 170.652 170.431C169.278 171.201 166.42 171.201 165.266 171.256C127.453 173.784 89.2012 173.784 51.3887 171.256C50.1796 171.146 47.3766 171.146 46.0026 170.431C45.6179 167.079 44.9034 159.549 44.5736 156.252C41.2211 121.792 38.6929 87.2767 36.0548 52.8167C40.9463 51.3878 45.8377 50.1237 51.1139 48.9146C49.4101 42.5392 49.1353 35.2295 50.3994 29.6236C56.6099 34.7898 63.9196 38.692 70.295 41.1102C70.9545 29.6236 74.417 18.4117 80.6275 7.85938C93.2683 17.4224 101.567 24.3474 108.327 38.1973C115.142 24.3474 123.386 17.4224 136.082 7.85938H136.027Z" fill="#9478CF"></path><path d="M136.027 7.85938C135.093 23.1932 131.246 40.2309 123.991 47.3757C133.664 46.3315 138.83 45.1773 146.305 41.1102C152.735 38.692 159.99 34.7349 166.255 29.6236C162.903 39.7362 159.66 46.936 153.01 53.9709C158.671 53.861 161.913 51.9923 165.541 48.9146C170.817 50.1237 175.708 51.3878 180.6 52.8167C177.962 87.3317 175.489 121.847 172.081 156.252C171.751 159.659 171.037 167.024 170.652 170.431C169.278 171.201 166.42 171.201 165.266 171.256C146.36 172.52 127.344 173.124 108.327 173.124V152.569C137.676 154.878 164.497 108.601 133.664 78.2083L139.819 81.6159C140.589 76.7244 139.05 70.6238 137.017 65.6774C133.004 56.0594 122.342 48.9146 108.327 47.2108V38.1424C115.142 24.2924 123.331 17.3675 136.027 7.85938Z" fill="#A58DD4"></path><path d="M63.6442 53.9708C57.049 46.9359 53.7513 39.6812 50.3988 29.5685C49.1347 35.1745 49.4095 42.4841 51.1132 48.8595C54.7406 51.9922 57.9833 53.8609 63.6442 53.9708ZM74.8011 51.1129C71.5035 51.1129 68.8654 53.8059 68.8654 57.0486C68.8654 60.3462 71.5584 62.9843 74.8011 62.9843C78.0987 62.9843 80.7367 60.2912 80.7367 57.0486C80.7367 53.8059 78.0437 51.1129 74.8011 51.1129ZM53.0918 64.5232C50.8385 64.5232 48.9698 66.3918 48.9698 68.6452C48.9698 70.8985 50.8385 72.7672 53.0918 72.7672C55.3452 72.7672 57.2138 70.8985 57.2138 68.6452C57.2138 66.3368 55.4001 64.5232 53.0918 64.5232ZM92.6081 47.3206C85.3534 40.2308 81.5062 23.1932 80.5719 7.80432C74.3614 18.3567 70.8989 29.5136 70.2394 41.0552C77.7689 45.1222 82.9352 46.2764 92.6081 47.3206Z" fill="#7D5DC2"></path><path d="M162.188 59.7416C156.801 59.7416 152.405 64.1384 152.405 69.5245C152.405 74.9106 156.801 79.3074 162.188 79.3074C167.574 79.3074 171.97 74.9106 171.97 69.5245C171.97 64.1384 167.574 59.7416 162.188 59.7416ZM168.508 89.7498C166.364 89.7498 164.606 91.5085 164.606 93.652C164.606 95.7954 166.364 97.5541 168.508 97.5541C170.651 97.5541 172.41 95.7954 172.41 93.652C172.41 91.5085 170.651 89.7498 168.508 89.7498Z" fill="#9478CF"></path><path d="M107.667 65.0731C84.4192 65.0731 65.5679 83.9244 65.5679 107.173C65.5679 130.421 84.4192 149.272 107.667 149.272C130.915 149.272 149.767 130.421 149.767 107.173C149.767 83.9244 130.915 65.0731 107.667 65.0731Z" fill="#D3E8EF"></path><path d="M148.667 97.6097C144.985 81.7812 132.344 69.3602 116.405 66.0077C99.038 64.6886 84.9682 76.8348 84.9682 93.3778C84.9682 110.031 99.2578 124.815 116.79 126.354C134.377 127.893 148.612 115.692 148.612 98.9837C148.667 98.5441 148.667 98.0494 148.667 97.6097Z" fill="#fff"></path><path d="M94.6962 91.0139C81.5607 91.0139 70.9534 101.621 70.9534 114.757C70.9534 127.892 81.5607 138.499 94.6962 138.499C107.832 138.499 118.439 127.892 118.439 114.757C118.439 101.676 107.832 91.0139 94.6962 91.0139Z" fill="#EA4E64"></path><path d="M94.6973 91.0139C91.2348 91.0139 87.9372 91.7284 84.9693 93.1024V93.3772C84.9693 109.59 98.4895 124.045 115.527 126.243C117.396 122.836 118.495 118.934 118.495 114.757C118.495 101.621 107.888 91.0139 94.6973 91.0139Z" fill="#EC6277"></path><path d="M94.6949 99.3674C86.1761 99.3674 79.2511 106.237 79.2511 114.811C79.2511 123.33 86.1211 130.255 94.6949 130.255C103.214 130.255 110.139 123.385 110.139 114.811C110.139 106.292 103.269 99.3674 94.6949 99.3674Z" fill="#232323"></path><path d="M94.6963 99.3674C91.5636 99.3674 88.6507 100.302 86.2324 101.896C89.2003 111.733 97.0046 120.087 107.007 124.045C108.931 121.461 110.085 118.219 110.085 114.811C110.14 106.292 103.27 99.3674 94.6963 99.3674Z" fill="#323232"></path><path d="M111.514 97.0051C106.128 97.0051 101.787 101.347 101.787 106.733C101.787 112.119 106.128 116.461 111.514 116.461C116.901 116.461 121.242 112.119 121.242 106.733C121.242 101.347 116.901 97.0051 111.514 97.0051Z" fill="#fff"></path><path d="M157.185 126.464C145.204 119.869 127.177 131.41 128.496 150.097C139.928 146.579 152.294 135.807 157.185 126.464Z" fill="#6F4BBB"></path><path d="M157.185 126.463C146.303 126.683 134.267 132.839 128.496 150.096C142.181 148.557 154.932 138.115 157.185 126.463Z" fill="#A58DD4"></path><path d="M151.524 142.072C149.931 141.523 142.456 141.688 141.851 142.512C141.137 143.501 143.116 148.558 145.204 151.855C147.952 149.657 150.205 146.634 151.524 142.072Z" fill="#7D5DC2"></path><path d="M153.723 140.258C152.129 139.708 144.655 139.873 144.05 140.697C143.336 141.686 145.314 146.743 147.403 150.04C150.151 147.842 152.404 144.819 153.723 140.258Z" fill="#fff"></path><path d="M151.47 137.675C150.975 148.282 137.125 158.505 123.989 154.713C123.275 157.79 125.363 159.604 127.507 160.044C139.433 161.088 150.92 153.559 154.712 143.94C155.811 141.302 154.602 138.005 151.47 137.675Z" fill="#6F4BBB"></path><path d="M153.725 157.57C150.427 163.78 145.261 166.693 139.6 167.628C147.679 171.255 154.824 166.419 153.725 157.57Z" fill="#6F4BBB"></path><path d="M148.281 159.055C141.796 162.682 135.64 163.836 128.495 163.177C133.717 166.639 143.939 167.024 148.281 159.055Z" fill="#9478CF"></path><path d="M93.1014 53.1461C106.127 30.6125 140.422 43.748 136.96 69.0296C128.386 54.8499 111.843 50.2333 93.1014 53.1461Z" fill="#5F3EA7"></path><path d="M93.1038 53.1463C100.469 40.4506 115.967 39.6262 126.355 46.6061C126.41 49.5739 125.53 51.7174 123.936 53.4211C115.528 49.3541 104.536 47.7053 93.1038 53.1463Z" fill="#6F4BBB"></path><path d="M24.8971 138.83C11.2121 138.83 0.00018692 149.822 0.00018692 163.562C0.00018692 177.302 11.2121 188.294 24.8971 188.294C38.5822 188.294 49.7941 177.302 49.7941 163.562C49.7941 149.822 38.5822 138.83 24.8971 138.83Z" fill="#6F4BBB"></path><path d="M24.898 142.457C13.1365 142.457 3.6284 151.91 3.6284 163.506C3.6284 175.158 13.1365 184.556 24.898 184.556C36.6594 184.556 46.1675 175.103 46.1675 163.506C46.1675 151.91 36.6045 142.457 24.898 142.457Z" fill="#9478CF"></path><path d="M24.8965 142.457C16.5425 142.457 9.34274 147.238 5.82529 154.163C5.05585 165.155 18.4661 173.234 27.4246 169.442C34.0198 165.87 38.5815 158.89 38.5815 150.921C38.5815 149.601 38.4716 148.337 38.1968 147.073C34.5145 144.215 29.8978 142.457 24.8965 142.457Z" fill="#A58DD4"></path><path d="M33.5797 160.264C34.569 157.241 23.2472 153.449 22.2029 156.472L10.9911 190.052C10.0018 193.075 21.3236 196.867 22.3678 193.844L33.5797 160.264Z" fill="#2B3039"></path><path d="M17.3125 156.857C21.7643 159.605 25.4466 162.298 28.0847 167.299C24.2925 171.916 19.2911 174.444 13.7951 173.784C9.34331 168.178 11.6516 161.748 17.3125 156.857Z" fill="#5F3EA7"></path><path d="M13.8495 164.551C14.509 162.627 15.7181 160.813 17.257 159.055C20.6645 161.253 23.4675 163.616 25.6109 167.024C23.2477 167.244 19.5653 166.639 13.8495 164.551Z" fill="#6F4BBB"></path><path d="M13.026 170.321C17.4778 173.069 21.1601 175.762 23.7982 180.764C20.006 185.38 15.0046 187.908 9.50858 187.249C5.05681 181.643 7.36513 175.213 13.026 170.321Z" fill="#5F3EA7"></path><path d="M9.56144 177.467C10.221 175.543 11.4301 173.729 12.969 171.971C16.3765 174.169 19.1795 176.532 21.3229 179.94C18.9596 180.215 15.2773 179.555 9.56144 177.467Z" fill="#6F4BBB"></path><path d="M36.2187 171.641C31.9868 170.596 28.2495 169.937 23.6878 171.256C23.1382 176.202 24.5122 180.709 28.0847 183.567C34.0203 183.072 36.5485 177.906 36.2187 171.641Z" fill="#5F3EA7"></path><path d="M33.6352 177.631C34.4046 176.092 34.7893 174.333 34.9542 172.41C31.6566 171.64 28.6338 171.31 25.2812 172.025C26.4903 173.619 29.0185 175.432 33.6352 177.631Z" fill="#6F4BBB"></path><path d="M44.6823 80.6813C67.161 81.9454 84.3635 101.236 83.0995 123.715C81.8354 146.194 62.5444 163.396 40.0657 162.132C17.587 160.868 0.384483 141.577 1.64857 119.098C2.91265 96.6197 22.1487 79.4172 44.6823 80.6813Z" fill="#393F4C"></path><path d="M44.3518 85.7377C64.0275 86.8369 79.1415 103.765 78.0423 123.495C76.9431 143.171 60.0154 158.285 40.2847 157.131C20.609 156.032 5.49497 139.104 6.59418 119.373C7.74834 99.6976 24.6211 84.5836 44.3518 85.7377Z" fill="#D3E8EF"></path><path d="M15.1687 139.104C11.5413 133.498 9.56277 126.738 9.94749 119.538C10.7719 105.304 20.6098 93.7071 33.6353 90.1346C34.6795 102.446 35.7787 114.537 36.9329 126.958C32.5911 128.717 21.3792 134.323 15.1687 139.104Z" fill="#fff"></path><path d="M44.9027 89.6948C62.0502 90.684 75.1857 105.358 74.1414 122.506C73.9766 124.924 73.5918 127.287 72.9323 129.486C72.9873 128.991 73.0422 128.497 73.0422 127.947C74.1414 108.051 58.9725 91.0138 39.0769 89.8596H38.912C40.8356 89.6948 42.8691 89.5848 44.9027 89.6948Z" fill="#fff"></path><path d="M72.9319 139.929C72.2723 141.028 71.5579 142.072 70.7884 143.061L60.2361 128.442L35.9437 138.555L21.8739 109.481L7.74917 112.174C8.13389 110.855 8.51861 109.536 9.01325 108.272L23.8525 105.414L37.6475 133.938L61.3902 124.045L72.9319 139.929Z" fill="#999"></path><path d="M61.2796 118.879C57.2125 118.659 53.7501 121.737 53.5302 125.804C53.3104 129.871 56.3881 133.334 60.4552 133.554C64.5222 133.773 67.9847 130.696 68.2046 126.629C68.4794 122.617 65.3466 119.154 61.2796 118.879Z" fill="#1EC185"></path><path d="M23.3029 100.138C19.2359 99.9181 15.7734 102.996 15.5535 107.063C15.3337 111.13 18.4115 114.592 22.4785 114.812C26.5456 115.032 30.008 111.954 30.2279 107.887C30.5027 103.82 27.37 100.358 23.3029 100.138Z" fill="#EA4E64"></path><path d="M37.2625 128.937C33.1954 128.717 29.7329 131.795 29.5131 135.862C29.2932 139.929 32.371 143.391 36.4381 143.611C40.5051 143.831 43.9676 140.753 44.1874 136.686C44.4622 132.619 41.3295 129.157 37.2625 128.937Z" fill="#FF893A"></path></svg></div>', 1))
        ]),
        createBaseVNode("div", _hoisted_25$3, [
          createBaseVNode("h3", {
            textContent: toDisplayString(unref(text_top_5_countries))
          }, null, 8, _hoisted_26$3),
          createBaseVNode("div", _hoisted_27$3, [
            createBaseVNode("div", _hoisted_28$3, [
              createBaseVNode("div", {
                class: "monsterinsights-yir-big-table-column monsterinsights-yir-big-table-first-column",
                textContent: toDisplayString(unref(text_top_country))
              }, null, 8, _hoisted_29$3),
              createBaseVNode("div", {
                class: "monsterinsights-yir-big-table-column monsterinsights-yir-big-table-middle-column",
                textContent: toDisplayString(unref(text_visitors))
              }, null, 8, _hoisted_30$3),
              createBaseVNode("div", {
                class: "monsterinsights-yir-big-table-column monsterinsights-yir-big-table-last-column",
                textContent: toDisplayString(unref(text_pageviews))
              }, null, 8, _hoisted_31$3)
            ]),
            (openBlock(true), createElementBlock(Fragment, null, renderList(__props.report.countries, (country, index) => {
              return openBlock(), createElementBlock("div", {
                class: "monsterinsights-yir-big-table-row",
                key: index + "yircountry"
              }, [
                createBaseVNode("div", _hoisted_32$3, [
                  createBaseVNode("span", _hoisted_33$3, toDisplayString(index + 1) + ".", 1),
                  createBaseVNode("span", {
                    textContent: toDisplayString(country.name)
                  }, null, 8, _hoisted_34$3)
                ]),
                createBaseVNode("div", _hoisted_35$3, [
                  createBaseVNode("strong", {
                    textContent: toDisplayString(unref(commaNumber)(country.visitors))
                  }, null, 8, _hoisted_36$3)
                ]),
                createBaseVNode("div", _hoisted_37$2, [
                  createBaseVNode("strong", {
                    textContent: toDisplayString(unref(commaNumber)(country.pageviews))
                  }, null, 8, _hoisted_38$2)
                ])
              ]);
            }), 128))
          ])
        ]),
        createBaseVNode("div", _hoisted_39$2, [
          createBaseVNode("div", _hoisted_40$1, [
            createBaseVNode("h3", {
              textContent: toDisplayString(unref(text_where_users_came))
            }, null, 8, _hoisted_41$1),
            createBaseVNode("div", _hoisted_42$1, [
              createBaseVNode("div", _hoisted_43$1, [
                createBaseVNode("div", {
                  class: "monsterinsights-yir-small-table-column monsterinsights-yir-small-table-first-column",
                  textContent: toDisplayString(unref(text_channel))
                }, null, 8, _hoisted_44$1),
                createBaseVNode("div", {
                  class: "monsterinsights-yir-small-table-column monsterinsights-yir-small-table-last-column",
                  textContent: toDisplayString(unref(text_of_visitors))
                }, null, 8, _hoisted_45$1)
              ]),
              (openBlock(true), createElementBlock(Fragment, null, renderList(__props.report.session_channel, (session, index) => {
                return openBlock(), createElementBlock("div", {
                  class: "monsterinsights-yir-small-table-row",
                  key: index + "channel"
                }, [
                  createBaseVNode("div", _hoisted_46$1, [
                    createBaseVNode("span", _hoisted_47$1, toDisplayString(index + 1) + ".", 1),
                    createBaseVNode("span", {
                      textContent: toDisplayString(session.channel)
                    }, null, 8, _hoisted_48$1)
                  ]),
                  createBaseVNode("div", _hoisted_49$1, [
                    createBaseVNode("strong", null, toDisplayString(session.percentage) + "%", 1)
                  ])
                ]);
              }), 128))
            ])
          ]),
          createBaseVNode("div", _hoisted_50$1, [
            createBaseVNode("h3", {
              textContent: toDisplayString(unref(text_top_5_referrals))
            }, null, 8, _hoisted_51$1),
            createBaseVNode("div", _hoisted_52$1, [
              createBaseVNode("div", _hoisted_53$1, [
                createBaseVNode("div", {
                  class: "monsterinsights-yir-small-table-column monsterinsights-yir-small-table-first-column",
                  textContent: toDisplayString(unref(text_referral_source))
                }, null, 8, _hoisted_54$1),
                createBaseVNode("div", {
                  class: "monsterinsights-yir-small-table-column monsterinsights-yir-small-table-last-column",
                  textContent: toDisplayString(unref(text_pageviews))
                }, null, 8, _hoisted_55$1)
              ]),
              (openBlock(true), createElementBlock(Fragment, null, renderList(__props.report.referrals, (referral, index) => {
                return openBlock(), createElementBlock("div", {
                  class: "monsterinsights-yir-small-table-row",
                  key: index + "referral"
                }, [
                  createBaseVNode("div", _hoisted_56$1, [
                    createBaseVNode("span", _hoisted_57$1, toDisplayString(index + 1) + ".", 1),
                    createBaseVNode("span", {
                      textContent: toDisplayString(referral.source)
                    }, null, 8, _hoisted_58$1)
                  ]),
                  createBaseVNode("div", _hoisted_59$1, [
                    createBaseVNode("strong", {
                      textContent: toDisplayString(unref(commaNumber)(referral.pageviews))
                    }, null, 8, _hoisted_60$1)
                  ])
                ]);
              }), 128))
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_61$1, [
          createBaseVNode("div", _hoisted_62$1, [
            createBaseVNode("p", _hoisted_63$1, toDisplayString(unref(text_llm_visits)), 1),
            createBaseVNode("p", _hoisted_64, toDisplayString(unref(formatCompactNumber)(__props.report.info.ai_visits)), 1),
            createBaseVNode("p", _hoisted_65, toDisplayString(unref(text_aipowered_referral)), 1)
          ]),
          createBaseVNode("div", _hoisted_66, [
            createBaseVNode("p", _hoisted_67, toDisplayString(unref(text_social_media_visits)), 1),
            createBaseVNode("p", _hoisted_68, toDisplayString(unref(formatCompactNumber)(__props.report.info.social_media_visits)), 1),
            createBaseVNode("p", _hoisted_69, toDisplayString(unref(text_traffic_coming_from)), 1)
          ]),
          createBaseVNode("div", _hoisted_70, [
            createBaseVNode("p", _hoisted_71, toDisplayString(unref(text_organic_search)), 1),
            createBaseVNode("p", _hoisted_72, toDisplayString(unref(formatCompactNumber)(__props.report.info.organic_search_visits)), 1),
            createBaseVNode("p", _hoisted_73, toDisplayString(unref(text_organic_search_referral)), 1)
          ])
        ])
      ]);
    };
  }
};
const _hoisted_1$7 = { class: "monsterinsights-yir-devices-summary" };
const _hoisted_2$7 = { class: "monsterinsights-yir-section-title" };
const _hoisted_3$6 = ["textContent"];
const _hoisted_4$7 = { class: "monsterinsights-yir-top-device-card" };
const _hoisted_5$7 = { class: "monsterinsights-yir-top-device-card-content" };
const _hoisted_6$7 = { class: "monsterinsights-yir-top-device-card-title" };
const _hoisted_7$7 = ["textContent"];
const _hoisted_8$7 = { class: "monsterinsights-yir-top-device-card-content" };
const _hoisted_9$7 = { class: "monsterinsights-yir-top-device-card-title" };
const _hoisted_10$7 = ["textContent"];
const _hoisted_11$6 = { class: "monsterinsights-yir-all-devices-card" };
const _hoisted_12$6 = { class: "monsterinsights-yir-single-devices-card-item" };
const _hoisted_13$5 = { class: "monsterinsights-yir-single-devices-card-content" };
const _hoisted_14$5 = ["textContent"];
const _hoisted_15$4 = { class: "monsterinsights-yir-single-devices-card-value" };
const _hoisted_16$4 = { class: "monsterinsights-yir-single-devices-card-item" };
const _hoisted_17$4 = { class: "monsterinsights-yir-single-devices-card-content" };
const _hoisted_18$4 = ["textContent"];
const _hoisted_19$4 = { class: "monsterinsights-yir-single-devices-card-value" };
const _hoisted_20$4 = { class: "monsterinsights-yir-single-devices-card-item" };
const _hoisted_21$4 = { class: "monsterinsights-yir-single-devices-card-content" };
const _hoisted_22$4 = ["textContent"];
const _hoisted_23$4 = { class: "monsterinsights-yir-single-devices-card-value" };
const _sfc_main$7 = {
  __name: "YirDevices",
  props: {
    report: { type: Object, required: true }
  },
  setup(__props) {
    const props = __props;
    const text_devices = __$1("Devices", "google-analytics-for-wordpress");
    const text_which_device_your = __$1("Which device your visitors used?", "google-analytics-for-wordpress");
    const text_device_currently_driving = __$1("Device currently driving the majority", "google-analytics-for-wordpress");
    const text_desktop = __$1("Desktop", "google-analytics-for-wordpress");
    const text_mobile = __$1("Mobile", "google-analytics-for-wordpress");
    const text_tablet = __$1("Tablet", "google-analytics-for-wordpress");
    const DEVICE_LABELS = { desktop: text_desktop, mobile: text_mobile, tablet: text_tablet };
    const mostVisitorsDevice = computed(() => {
      const devices = props.report.devices || {};
      return Object.keys(DEVICE_LABELS).reduce(
        (best, name) => (devices[name] || 0) > best.percent ? { name, percent: devices[name] } : best,
        { name: "desktop", percent: 0 }
      );
    });
    const topDeviceLabel = computed(() => DEVICE_LABELS[mostVisitorsDevice.value.name]);
    const topDeviceSubtitle = computed(() => sprintf(__$1("Users are viewing on %s", "google-analytics-for-wordpress"), topDeviceLabel.value));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$7, [
        createBaseVNode("h2", _hoisted_2$7, [
          _cache[0] || (_cache[0] = createBaseVNode("svg", {
            width: "23",
            height: "23",
            viewBox: "0 0 23 23",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
          }, [
            createBaseVNode("path", {
              d: "M15.6421 8.34567L20.4294 9.51401C22.3137 9.97288 22.3137 12.6545 20.4294 13.1134L15.6421 14.2818C14.9717 14.4445 14.4477 14.9684 14.2818 15.6421L13.1134 20.4294C12.6545 22.3137 9.97289 22.3137 9.51402 20.4294L8.34568 15.6421C8.18296 14.9717 7.65899 14.4477 6.98533 14.2818L2.19806 13.1134C0.313739 12.6545 0.31374 9.97288 2.19806 9.51401L6.98533 8.34567C7.65574 8.18294 8.1797 7.65898 8.34568 6.98531L9.51402 2.19804C9.97289 0.313727 12.6545 0.313727 13.1134 2.19804L14.2818 6.98531C14.4445 7.65573 14.9684 8.17969 15.6421 8.34567Z",
              fill: "#605BFB"
            })
          ], -1)),
          createBaseVNode("span", null, toDisplayString(unref(text_devices)), 1),
          _cache[1] || (_cache[1] = createBaseVNode("svg", {
            width: "23",
            height: "23",
            viewBox: "0 0 23 23",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
          }, [
            createBaseVNode("path", {
              d: "M15.6421 8.34567L20.4294 9.51401C22.3137 9.97288 22.3137 12.6545 20.4294 13.1134L15.6421 14.2818C14.9717 14.4445 14.4477 14.9684 14.2818 15.6421L13.1134 20.4294C12.6545 22.3137 9.97289 22.3137 9.51402 20.4294L8.34568 15.6421C8.18296 14.9717 7.65899 14.4477 6.98533 14.2818L2.19806 13.1134C0.313739 12.6545 0.31374 9.97288 2.19806 9.51401L6.98533 8.34567C7.65574 8.18294 8.1797 7.65898 8.34568 6.98531L9.51402 2.19804C9.97289 0.313727 12.6545 0.313727 13.1134 2.19804L14.2818 6.98531C14.4445 7.65573 14.9684 8.17969 15.6421 8.34567Z",
              fill: "#605BFB"
            })
          ], -1))
        ]),
        createBaseVNode("p", {
          class: "monsterinsights-yir-section-subtitle",
          textContent: toDisplayString(unref(text_which_device_your))
        }, null, 8, _hoisted_3$6),
        createBaseVNode("div", _hoisted_4$7, [
          _cache[2] || (_cache[2] = createStaticVNode('<div class="monsterinsights-yir-top-device-card-icon"><svg width="88" height="88" viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M40.7844 4.34621C42.3834 2.18498 45.6166 2.18498 47.2156 4.34621L48.0073 5.41626C49.2729 7.12694 51.6564 7.54721 53.4308 6.37258L54.5407 5.63784C56.7825 4.15384 59.8207 5.25964 60.5841 7.83742L60.962 9.11371C61.5663 11.1541 63.6623 12.3642 65.7314 11.8673L67.0257 11.5565C69.6398 10.9287 72.1165 13.007 71.9522 15.6904L71.8709 17.019C71.7408 19.143 73.2965 20.997 75.4109 21.2377L76.7334 21.3883C79.4046 21.6925 81.0212 24.4925 79.949 26.9579L79.4181 28.1785C78.5695 30.13 79.3972 32.4042 81.3017 33.3536L82.493 33.9475C84.899 35.1469 85.4605 38.3309 83.6097 40.2809L82.6934 41.2464C81.2285 42.7899 81.2285 45.2101 82.6934 46.7536L83.6097 47.7191C85.4605 49.6691 84.899 52.8531 82.493 54.0525L81.3017 54.6464C79.3972 55.5958 78.5695 57.87 79.4181 59.8215L79.949 61.0421C81.0212 63.5075 79.4046 66.3075 76.7334 66.6117L75.4109 66.7623C73.2965 67.003 71.7408 68.857 71.8709 70.981L71.9522 72.3096C72.1165 74.993 69.6398 77.0713 67.0257 76.4435L65.7314 76.1327C63.6622 75.6358 61.5663 76.8459 60.962 78.8863L60.5841 80.1626C59.8207 82.7404 56.7825 83.8462 54.5407 82.3622L53.4308 81.6274C51.6564 80.4528 49.2729 80.8731 48.0073 82.5837L47.2156 83.6538C45.6166 85.815 42.3834 85.815 40.7844 83.6538L39.9927 82.5837C38.7271 80.8731 36.3436 80.4528 34.5692 81.6274L33.4593 82.3622C31.2175 83.8462 28.1793 82.7404 27.4159 80.1626L27.038 78.8863C26.4337 76.8459 24.3378 75.6358 22.2686 76.1327L20.9743 76.4435C18.3602 77.0713 15.8835 74.993 16.0478 72.3096L16.1291 70.981C16.2592 68.857 14.7035 67.003 12.5891 66.7623L11.2666 66.6117C8.59542 66.3075 6.97885 63.5075 8.05102 61.0421L8.58187 59.8215C9.43053 57.87 8.60276 55.5958 6.69829 54.6464L5.50702 54.0525C3.10096 52.8531 2.53953 49.6691 4.39026 47.7191L5.30658 46.7536C6.77149 45.2101 6.77149 42.7899 5.30658 41.2464L4.39026 40.2809C2.53953 38.3309 3.10096 35.1469 5.50702 33.9475L6.69829 33.3536C8.60276 32.4042 9.43053 30.13 8.58187 28.1785L8.05102 26.9579C6.97884 24.4925 8.59542 21.6925 11.2666 21.3883L12.5891 21.2377C14.7035 20.997 16.2592 19.143 16.1291 17.019L16.0478 15.6904C15.8835 13.007 18.3602 10.9287 20.9743 11.5565L22.2686 11.8673C24.3378 12.3642 26.4337 11.1541 27.038 9.11371L27.4159 7.83742C28.1793 5.25964 31.2175 4.15384 33.4593 5.63784L34.5692 6.37258C36.3436 7.54721 38.7271 7.12694 39.9927 5.41626L40.7844 4.34621Z" fill="#2D7C64"></path><path d="M63.5 19.625H24.5C23.2075 19.6263 21.9682 20.1403 21.0543 21.0543C20.1403 21.9682 19.6263 23.2075 19.625 24.5V52.125C19.6263 53.4175 20.1403 54.6568 21.0543 55.5707C21.9682 56.4847 23.2075 56.9987 24.5 57H35.6833L33.2458 61.875H29.375C28.944 61.875 28.5307 62.0462 28.226 62.351C27.9212 62.6557 27.75 63.069 27.75 63.5V68.375H31V65.125H57V68.375H60.25V63.5C60.25 63.069 60.0788 62.6557 59.774 62.351C59.4693 62.0462 59.056 61.875 58.625 61.875H54.7542L52.3167 57H63.5C64.7925 56.9987 66.0318 56.4847 66.9457 55.5707C67.8597 54.6568 68.3737 53.4175 68.375 52.125V24.5C68.3737 23.2075 67.8597 21.9682 66.9457 21.0543C66.0318 20.1403 64.7925 19.6263 63.5 19.625ZM24.5 22.875H63.5C63.931 22.875 64.3443 23.0462 64.649 23.351C64.9538 23.6557 65.125 24.069 65.125 24.5V47.25H22.875V24.5C22.875 24.069 23.0462 23.6557 23.351 23.351C23.6557 23.0462 24.069 22.875 24.5 22.875ZM51.1208 61.875H36.8792L39.3167 57H48.6833L51.1208 61.875ZM63.5 53.75H24.5C24.069 53.75 23.6557 53.5788 23.351 53.274C23.0462 52.9693 22.875 52.556 22.875 52.125V50.5H65.125V52.125C65.125 52.556 64.9538 52.9693 64.649 53.274C64.3443 53.5788 63.931 53.75 63.5 53.75Z" fill="white"></path><path d="M29.375 29.375H39.125V26.125H27.75C27.319 26.125 26.9057 26.2962 26.601 26.601C26.2962 26.9057 26.125 27.319 26.125 27.75V33.4375H29.375V29.375Z" fill="white"></path><path d="M45.625 26.125H42.375V29.375H45.625V26.125Z" fill="white"></path><path d="M77.7316 11.2592L81.322 12.1355C82.7353 12.4797 82.7353 14.4909 81.322 14.8351L77.7316 15.7113C77.2288 15.8334 76.8358 16.2263 76.7113 16.7316L75.8351 20.322C75.4909 21.7353 73.4797 21.7353 73.1355 20.322L72.2593 16.7316C72.1372 16.2288 71.7442 15.8358 71.239 15.7113L67.6485 14.8351C66.2353 14.4909 66.2353 12.4797 67.6485 12.1355L71.239 11.2592C71.7418 11.1372 72.1348 10.7442 72.2593 10.239L73.1355 6.64853C73.4797 5.2353 75.4909 5.23529 75.8351 6.64853L76.7113 10.239C76.8334 10.7418 77.2263 11.1348 77.7316 11.2592Z" fill="white"></path></svg></div>', 1)),
          createBaseVNode("div", _hoisted_5$7, [
            createBaseVNode("p", _hoisted_6$7, toDisplayString(mostVisitorsDevice.value.percent) + "%", 1),
            createBaseVNode("p", {
              class: "monsterinsights-yir-top-device-card-subtitle",
              textContent: toDisplayString(topDeviceSubtitle.value)
            }, null, 8, _hoisted_7$7)
          ]),
          createBaseVNode("div", _hoisted_8$7, [
            createBaseVNode("p", _hoisted_9$7, toDisplayString(topDeviceLabel.value), 1),
            createBaseVNode("p", {
              class: "monsterinsights-yir-top-device-card-subtitle",
              textContent: toDisplayString(unref(text_device_currently_driving))
            }, null, 8, _hoisted_10$7)
          ])
        ]),
        createBaseVNode("div", _hoisted_11$6, [
          createBaseVNode("div", _hoisted_12$6, [
            _cache[3] || (_cache[3] = createStaticVNode('<div class="monsterinsights-yir-single-devices-card-icon"><svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="40" cy="40" r="40" fill="#F3F5F7"></circle><path d="M55 21.25H25C24.0057 21.251 23.0525 21.6464 22.3494 22.3494C21.6464 23.0525 21.251 24.0057 21.25 25V46.25C21.251 47.2443 21.6464 48.1975 22.3494 48.9006C23.0525 49.6036 24.0057 49.999 25 50H33.6025L31.7275 53.75H28.75C28.4185 53.75 28.1005 53.8817 27.8661 54.1161C27.6317 54.3505 27.5 54.6685 27.5 55V58.75H30V56.25H50V58.75H52.5V55C52.5 54.6685 52.3683 54.3505 52.1339 54.1161C51.8995 53.8817 51.5815 53.75 51.25 53.75H48.2725L46.3975 50H55C55.9943 49.999 56.9475 49.6036 57.6506 48.9006C58.3536 48.1975 58.749 47.2443 58.75 46.25V25C58.749 24.0057 58.3536 23.0525 57.6506 22.3494C56.9475 21.6464 55.9943 21.251 55 21.25ZM25 23.75H55C55.3315 23.75 55.6495 23.8817 55.8839 24.1161C56.1183 24.3505 56.25 24.6685 56.25 25V42.5H23.75V25C23.75 24.6685 23.8817 24.3505 24.1161 24.1161C24.3505 23.8817 24.6685 23.75 25 23.75ZM45.4775 53.75H34.5225L36.3975 50H43.6025L45.4775 53.75ZM55 47.5H25C24.6685 47.5 24.3505 47.3683 24.1161 47.1339C23.8817 46.8995 23.75 46.5815 23.75 46.25V45H56.25V46.25C56.25 46.5815 56.1183 46.8995 55.8839 47.1339C55.6495 47.3683 55.3315 47.5 55 47.5Z" fill="#111827"></path><path d="M28.75 28.75H36.25V26.25H27.5C27.1685 26.25 26.8505 26.3817 26.6161 26.6161C26.3817 26.8505 26.25 27.1685 26.25 27.5V31.875H28.75V28.75Z" fill="#111827"></path><path d="M41.25 26.25H38.75V28.75H41.25V26.25Z" fill="#111827"></path></svg></div>', 1)),
            createBaseVNode("div", _hoisted_13$5, [
              createBaseVNode("p", {
                class: "monsterinsights-yir-single-devices-card-title",
                textContent: toDisplayString(unref(text_desktop))
              }, null, 8, _hoisted_14$5),
              createBaseVNode("p", _hoisted_15$4, toDisplayString(__props.report.devices.desktop || 0) + "%", 1)
            ])
          ]),
          createBaseVNode("div", _hoisted_16$4, [
            _cache[4] || (_cache[4] = createBaseVNode("div", { class: "monsterinsights-yir-single-devices-card-icon" }, [
              createBaseVNode("svg", {
                width: "80",
                height: "80",
                viewBox: "0 0 80 80",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg"
              }, [
                createBaseVNode("circle", {
                  cx: "40",
                  cy: "40",
                  r: "40",
                  fill: "#F3F5F7"
                }),
                createBaseVNode("path", {
                  d: "M40 50H40.0167M35.3333 55H44.6667C46.5335 55 47.467 55 48.18 54.6367C48.8072 54.3172 49.3172 53.8072 49.6367 53.18C50 52.467 50 51.5335 50 49.6667V30.3333C50 28.4665 50 27.5331 49.6367 26.82C49.3172 26.1928 48.8072 25.6829 48.18 25.3633C47.467 25 46.5335 25 44.6667 25H35.3333C33.4665 25 32.5331 25 31.82 25.3633C31.1928 25.6829 30.6829 26.1928 30.3633 26.82C30 27.5331 30 28.4665 30 30.3333V49.6667C30 51.5335 30 52.467 30.3633 53.18C30.6829 53.8072 31.1928 54.3172 31.82 54.6367C32.5331 55 33.4665 55 35.3333 55Z",
                  stroke: "black",
                  "stroke-width": "3",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                })
              ])
            ], -1)),
            createBaseVNode("div", _hoisted_17$4, [
              createBaseVNode("p", {
                class: "monsterinsights-yir-single-devices-card-title",
                textContent: toDisplayString(unref(text_mobile))
              }, null, 8, _hoisted_18$4),
              createBaseVNode("p", _hoisted_19$4, toDisplayString(__props.report.devices.mobile || 0) + "%", 1)
            ])
          ]),
          createBaseVNode("div", _hoisted_20$4, [
            _cache[5] || (_cache[5] = createStaticVNode('<div class="monsterinsights-yir-single-devices-card-icon"><svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="40" cy="40" r="40" fill="#F3F5F7"></circle><path d="M51.6667 25H28.3334C27.4129 25 26.6667 25.7462 26.6667 26.6667V53.3333C26.6667 54.2538 27.4129 55 28.3334 55H51.6667C52.5872 55 53.3334 54.2538 53.3334 53.3333V26.6667C53.3334 25.7462 52.5872 25 51.6667 25Z" stroke="#200E32" stroke-width="3" stroke-linecap="round"></path><path d="M40 51.6666C40.9205 51.6666 41.6666 50.9204 41.6666 49.9999C41.6666 49.0794 40.9205 48.3333 40 48.3333C39.0795 48.3333 38.3333 49.0794 38.3333 49.9999C38.3333 50.9204 39.0795 51.6666 40 51.6666Z" fill="#200E32"></path></svg></div>', 1)),
            createBaseVNode("div", _hoisted_21$4, [
              createBaseVNode("p", {
                class: "monsterinsights-yir-single-devices-card-title",
                textContent: toDisplayString(unref(text_tablet))
              }, null, 8, _hoisted_22$4),
              createBaseVNode("p", _hoisted_23$4, toDisplayString(__props.report.devices.tablet || 0) + "%", 1)
            ])
          ])
        ])
      ]);
    };
  }
};
const _hoisted_1$6 = { class: "monsterinsights-yir-behavior-summary-section" };
const _hoisted_2$6 = { class: "monsterinsights-yir-behavior-summary-box" };
const _hoisted_3$5 = { class: "monsterinsights-yir-section-title" };
const _hoisted_4$6 = ["textContent"];
const _hoisted_5$6 = { class: "monsterinsights-yir-behavior-summary-overview-card" };
const _hoisted_6$6 = { class: "monsterinsights-yir-behavior-summary-overview-card-item" };
const _hoisted_7$6 = { class: "monsterinsights-yir-behavior-summary-overview-card-value" };
const _hoisted_8$6 = ["textContent"];
const _hoisted_9$6 = { class: "monsterinsights-yir-behavior-summary-overview-card-item" };
const _hoisted_10$6 = { class: "monsterinsights-yir-behavior-summary-overview-card-value" };
const _hoisted_11$5 = ["textContent"];
const _hoisted_12$5 = { class: "monsterinsights-yir-behavior-summary-overview-card-item" };
const _hoisted_13$4 = ["textContent"];
const _hoisted_14$4 = ["textContent"];
const _hoisted_15$3 = { class: "monsterinsights-yir-big-table monsterinsights-yir-big-table-2-columns" };
const _hoisted_16$3 = ["textContent"];
const _hoisted_17$3 = { class: "monsterinsights-yir-big-table-wrapper" };
const _hoisted_18$3 = { class: "monsterinsights-yir-big-table-header" };
const _hoisted_19$3 = ["textContent"];
const _hoisted_20$3 = ["textContent"];
const _hoisted_21$3 = { class: "monsterinsights-yir-big-table-column monsterinsights-yir-big-table-first-column" };
const _hoisted_22$3 = { class: "monsterinsights-yir-big-table-row-count" };
const _hoisted_23$3 = ["href", "textContent"];
const _hoisted_24$3 = { class: "monsterinsights-yir-big-table-column monsterinsights-yir-big-table-last-column" };
const _hoisted_25$2 = ["textContent"];
const _hoisted_26$2 = { class: "monsterinsights-yir-big-table monsterinsights-yir-big-table-2-columns" };
const _hoisted_27$2 = ["textContent"];
const _hoisted_28$2 = { class: "monsterinsights-yir-big-table-wrapper" };
const _hoisted_29$2 = { class: "monsterinsights-yir-big-table-header" };
const _hoisted_30$2 = ["textContent"];
const _hoisted_31$2 = ["textContent"];
const _hoisted_32$2 = { class: "monsterinsights-yir-big-table-column monsterinsights-yir-big-table-first-column" };
const _hoisted_33$2 = { class: "monsterinsights-yir-big-table-row-count" };
const _hoisted_34$2 = ["href", "textContent"];
const _hoisted_35$2 = { class: "monsterinsights-yir-big-table-column monsterinsights-yir-big-table-last-column" };
const _hoisted_36$2 = ["textContent"];
const _sfc_main$6 = {
  __name: "YirBehavior",
  props: {
    report: { type: Object, required: true }
  },
  setup(__props) {
    const props = __props;
    const text_section_title = __$1("Behavior", "google-analytics-for-wordpress");
    const text_section_subtitle = __$1("What did visitors do on your website?", "google-analytics-for-wordpress");
    const text_total_visitors = __$1("Total Visitors", "google-analytics-for-wordpress");
    const text_total_pages_viewed = __$1("Total Pages Viewed", "google-analytics-for-wordpress");
    const text_per_average_visitor = __$1("Per Average Visitor", "google-analytics-for-wordpress");
    const text_top_5_landing_pages = __$1("Top 5 Landing Pages", "google-analytics-for-wordpress");
    const text_top_5_pages = __$1("Top 5 Pages", "google-analytics-for-wordpress");
    const text_top_pages_name = __$1("Top Pages Name", "google-analytics-for-wordpress");
    const text_pageviews = __$1("Pageviews", "google-analytics-for-wordpress");
    const pagesPerVisitor = computed(() => {
      const users = props.report.info.users.value;
      const pages = users > 0 ? Math.floor(props.report.info.pageviews.value / users) : 0;
      return sprintf(_n("%s Page", "%s Pages", pages, "google-analytics-for-wordpress"), pages);
    });
    const numbered = (pages) => (pages || []).map((page, index) => ({
      number: `${index + 1}.`,
      title: page.title,
      href: page.href,
      pageviews: commaNumber(page.pageviews)
    }));
    const topPages = computed(() => numbered(props.report.toppages));
    const topLandingPages = computed(() => numbered(props.report.toplandingpages));
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$6, [
        createBaseVNode("div", _hoisted_2$6, [
          createBaseVNode("h2", _hoisted_3$5, [
            _cache[0] || (_cache[0] = createBaseVNode("svg", {
              width: "23",
              height: "23",
              viewBox: "0 0 23 23",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg"
            }, [
              createBaseVNode("path", {
                d: "M15.6421 8.34567L20.4294 9.51401C22.3137 9.97288 22.3137 12.6545 20.4294 13.1134L15.6421 14.2818C14.9717 14.4445 14.4477 14.9684 14.2818 15.6421L13.1134 20.4294C12.6545 22.3137 9.97289 22.3137 9.51402 20.4294L8.34568 15.6421C8.18296 14.9717 7.65899 14.4477 6.98533 14.2818L2.19806 13.1134C0.313739 12.6545 0.31374 9.97288 2.19806 9.51401L6.98533 8.34567C7.65574 8.18294 8.1797 7.65898 8.34568 6.98531L9.51402 2.19804C9.97289 0.313727 12.6545 0.313727 13.1134 2.19804L14.2818 6.98531C14.4445 7.65573 14.9684 8.17969 15.6421 8.34567Z",
                fill: "#605BFB"
              })
            ], -1)),
            createBaseVNode("span", null, toDisplayString(unref(text_section_title)), 1),
            _cache[1] || (_cache[1] = createBaseVNode("svg", {
              width: "23",
              height: "23",
              viewBox: "0 0 23 23",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg"
            }, [
              createBaseVNode("path", {
                d: "M15.6421 8.34567L20.4294 9.51401C22.3137 9.97288 22.3137 12.6545 20.4294 13.1134L15.6421 14.2818C14.9717 14.4445 14.4477 14.9684 14.2818 15.6421L13.1134 20.4294C12.6545 22.3137 9.97289 22.3137 9.51402 20.4294L8.34568 15.6421C8.18296 14.9717 7.65899 14.4477 6.98533 14.2818L2.19806 13.1134C0.313739 12.6545 0.31374 9.97288 2.19806 9.51401L6.98533 8.34567C7.65574 8.18294 8.1797 7.65898 8.34568 6.98531L9.51402 2.19804C9.97289 0.313727 12.6545 0.313727 13.1134 2.19804L14.2818 6.98531C14.4445 7.65573 14.9684 8.17969 15.6421 8.34567Z",
                fill: "#605BFB"
              })
            ], -1))
          ]),
          createBaseVNode("p", {
            class: "monsterinsights-yir-section-subtitle",
            textContent: toDisplayString(unref(text_section_subtitle))
          }, null, 8, _hoisted_4$6),
          createBaseVNode("div", _hoisted_5$6, [
            createBaseVNode("div", _hoisted_6$6, [
              createBaseVNode("div", _hoisted_7$6, toDisplayString(unref(formatCompactNumber)(__props.report.info.users.value)), 1),
              createBaseVNode("div", {
                class: "monsterinsights-yir-behavior-summary-overview-card-text",
                textContent: toDisplayString(unref(text_total_visitors))
              }, null, 8, _hoisted_8$6)
            ]),
            createBaseVNode("div", _hoisted_9$6, [
              createBaseVNode("div", _hoisted_10$6, toDisplayString(unref(formatCompactNumber)(__props.report.info.pageviews.value)), 1),
              createBaseVNode("div", {
                class: "monsterinsights-yir-behavior-summary-overview-card-text",
                textContent: toDisplayString(unref(text_total_pages_viewed))
              }, null, 8, _hoisted_11$5)
            ]),
            createBaseVNode("div", _hoisted_12$5, [
              createBaseVNode("div", {
                class: "monsterinsights-yir-behavior-summary-overview-card-value",
                textContent: toDisplayString(pagesPerVisitor.value)
              }, null, 8, _hoisted_13$4),
              createBaseVNode("div", {
                class: "monsterinsights-yir-behavior-summary-overview-card-text",
                textContent: toDisplayString(unref(text_per_average_visitor))
              }, null, 8, _hoisted_14$4)
            ])
          ]),
          createBaseVNode("div", _hoisted_15$3, [
            createBaseVNode("h3", {
              textContent: toDisplayString(unref(text_top_5_landing_pages))
            }, null, 8, _hoisted_16$3),
            createBaseVNode("div", _hoisted_17$3, [
              createBaseVNode("div", _hoisted_18$3, [
                createBaseVNode("div", {
                  class: "monsterinsights-yir-big-table-column monsterinsights-yir-big-table-first-column",
                  textContent: toDisplayString(unref(text_top_pages_name))
                }, null, 8, _hoisted_19$3),
                createBaseVNode("div", {
                  class: "monsterinsights-yir-big-table-column monsterinsights-yir-big-table-last-column",
                  textContent: toDisplayString(unref(text_pageviews))
                }, null, 8, _hoisted_20$3)
              ]),
              (openBlock(true), createElementBlock(Fragment, null, renderList(topLandingPages.value, (topPage, index) => {
                return openBlock(), createElementBlock("div", {
                  class: "monsterinsights-yir-big-table-row",
                  key: index + "toplandingpages"
                }, [
                  createBaseVNode("div", _hoisted_21$3, [
                    createBaseVNode("span", _hoisted_22$3, toDisplayString(topPage.number), 1),
                    createBaseVNode("span", null, [
                      topPage.href ? (openBlock(), createElementBlock("a", {
                        key: 0,
                        href: topPage.href,
                        target: "_blank",
                        rel: "noreferrer noopener",
                        textContent: toDisplayString(topPage.title)
                      }, null, 8, _hoisted_23$3)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                        createTextVNode(toDisplayString(topPage.title), 1)
                      ], 64))
                    ])
                  ]),
                  createBaseVNode("div", _hoisted_24$3, [
                    createBaseVNode("strong", {
                      textContent: toDisplayString(topPage.pageviews)
                    }, null, 8, _hoisted_25$2)
                  ])
                ]);
              }), 128))
            ])
          ]),
          createBaseVNode("div", _hoisted_26$2, [
            createBaseVNode("h3", {
              textContent: toDisplayString(unref(text_top_5_pages))
            }, null, 8, _hoisted_27$2),
            createBaseVNode("div", _hoisted_28$2, [
              createBaseVNode("div", _hoisted_29$2, [
                createBaseVNode("div", {
                  class: "monsterinsights-yir-big-table-column monsterinsights-yir-big-table-first-column",
                  textContent: toDisplayString(unref(text_top_pages_name))
                }, null, 8, _hoisted_30$2),
                createBaseVNode("div", {
                  class: "monsterinsights-yir-big-table-column monsterinsights-yir-big-table-last-column",
                  textContent: toDisplayString(unref(text_pageviews))
                }, null, 8, _hoisted_31$2)
              ]),
              (openBlock(true), createElementBlock(Fragment, null, renderList(topPages.value, (topPage, index) => {
                return openBlock(), createElementBlock("div", {
                  class: "monsterinsights-yir-big-table-row",
                  key: index + "toppages"
                }, [
                  createBaseVNode("div", _hoisted_32$2, [
                    createBaseVNode("span", _hoisted_33$2, toDisplayString(topPage.number), 1),
                    createBaseVNode("span", null, [
                      topPage.href ? (openBlock(), createElementBlock("a", {
                        key: 0,
                        href: topPage.href,
                        target: "_blank",
                        rel: "noreferrer noopener",
                        textContent: toDisplayString(topPage.title)
                      }, null, 8, _hoisted_34$2)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                        createTextVNode(toDisplayString(topPage.title), 1)
                      ], 64))
                    ])
                  ]),
                  createBaseVNode("div", _hoisted_35$2, [
                    createBaseVNode("strong", {
                      textContent: toDisplayString(topPage.pageviews)
                    }, null, 8, _hoisted_36$2)
                  ])
                ]);
              }), 128))
            ])
          ])
        ])
      ]);
    };
  }
};
const _hoisted_1$5 = { class: "monsterinsights-yir-ecommerce-summary" };
const _hoisted_2$5 = { class: "monsterinsights-yir-section-title" };
const _hoisted_3$4 = ["textContent"];
const _hoisted_4$5 = { class: "monsterinsights-yir-ecommerce-summary-cards" };
const _hoisted_5$5 = { class: "monsterinsights-yir-ecommerce-summary-top-cards" };
const _hoisted_6$5 = {
  key: 0,
  class: "monsterinsights-yir-ecommerce-summary-top-card"
};
const _hoisted_7$5 = { class: "monsterinsights-yir-ecommerce-summary-top-card-title" };
const _hoisted_8$5 = ["textContent"];
const _hoisted_9$5 = ["textContent"];
const _hoisted_10$5 = { class: "monsterinsights-yir-ecommerce-summary-top-card-subtitle" };
const _hoisted_11$4 = ["textContent"];
const _hoisted_12$4 = ["textContent"];
const _hoisted_13$3 = { class: "monsterinsights-yir-ecommerce-summary-top-card" };
const _hoisted_14$3 = { class: "monsterinsights-yir-ecommerce-summary-top-card-title" };
const _hoisted_15$2 = ["textContent"];
const _hoisted_16$2 = ["textContent"];
const _hoisted_17$2 = { class: "monsterinsights-yir-ecommerce-summary-top-card-subtitle" };
const _hoisted_18$2 = ["textContent"];
const _hoisted_19$2 = ["textContent"];
const _hoisted_20$2 = { class: "monsterinsights-yir-ecommerce-summary-bottom-cards" };
const _hoisted_21$2 = { class: "monsterinsights-yir-ecommerce-summary-bottom-card" };
const _hoisted_22$2 = ["textContent"];
const _hoisted_23$2 = { class: "monsterinsights-yir-ecommerce-summary-bottom-card-value" };
const _hoisted_24$2 = { class: "monsterinsights-yir-ecommerce-summary-bottom-card" };
const _hoisted_25$1 = ["textContent"];
const _hoisted_26$1 = { class: "monsterinsights-yir-ecommerce-summary-bottom-card-value" };
const _hoisted_27$1 = { class: "monsterinsights-yir-ecommerce-summary-bottom-card" };
const _hoisted_28$1 = ["textContent"];
const _hoisted_29$1 = { class: "monsterinsights-yir-ecommerce-summary-bottom-card-value" };
const _hoisted_30$1 = { class: "monsterinsights-yir-section-title" };
const _hoisted_31$1 = ["textContent"];
const _hoisted_32$1 = { class: "monsterinsights-yir-product-sales-by-month-chart" };
const _hoisted_33$1 = { class: "monsterinsights-yir-big-table" };
const _hoisted_34$1 = ["textContent"];
const _hoisted_35$1 = { class: "monsterinsights-yir-big-table-wrapper" };
const _hoisted_36$1 = { class: "monsterinsights-yir-big-table-header" };
const _hoisted_37$1 = ["textContent"];
const _hoisted_38$1 = ["textContent"];
const _hoisted_39$1 = ["textContent"];
const _hoisted_40 = { class: "monsterinsights-yir-big-table-column monsterinsights-yir-big-table-first-column" };
const _hoisted_41 = { class: "monsterinsights-yir-big-table-row-count" };
const _hoisted_42 = ["textContent"];
const _hoisted_43 = { class: "monsterinsights-yir-big-table-column monsterinsights-yir-big-table-middle-column" };
const _hoisted_44 = ["textContent"];
const _hoisted_45 = { class: "monsterinsights-yir-big-table-column monsterinsights-yir-big-table-last-column" };
const _hoisted_46 = ["textContent"];
const _hoisted_47 = {
  key: 0,
  class: "monsterinsights-yir-ecommerce-summary-coupons"
};
const _hoisted_48 = { class: "monsterinsights-yir-ecommerce-summary-coupons-card" };
const _hoisted_49 = { class: "monsterinsights-yir-ecommerce-summary-coupons-card-content" };
const _hoisted_50 = ["textContent"];
const _hoisted_51 = { class: "monsterinsights-yir-ecommerce-summary-coupons-card-value" };
const _hoisted_52 = { class: "monsterinsights-yir-ecommerce-summary-coupons-card" };
const _hoisted_53 = { class: "monsterinsights-yir-ecommerce-summary-coupons-card-content" };
const _hoisted_54 = ["textContent"];
const _hoisted_55 = { class: "monsterinsights-yir-ecommerce-summary-coupons-card-value" };
const _hoisted_56 = {
  key: 1,
  class: "monsterinsights-yir-ecommerce-timing"
};
const _hoisted_57 = { class: "monsterinsights-yir-section-title" };
const _hoisted_58 = ["textContent"];
const _hoisted_59 = { class: "monsterinsights-yir-orders-by-weekday-chart" };
const _hoisted_60 = { class: "monsterinsights-yir-ecommerce-summary-bottom-cards monsterinsights-yir-ecommerce-timing-cards" };
const _hoisted_61 = ["textContent"];
const _hoisted_62 = ["textContent"];
const _hoisted_63 = ["textContent"];
const _sfc_main$5 = {
  __name: "YirEcommerce",
  props: {
    /** parseEcommerce() output; the parent renders this section only when it is not null. */
    ecommerce: { type: Object, required: true },
    rangeLabel: { type: String, default: "" }
  },
  setup(__props) {
    const props = __props;
    const text_section_title = __$1("E-commerce", "google-analytics-for-wordpress");
    const text_section_subtitle = __$1("What did your customers buy?", "google-analytics-for-wordpress");
    const text_product_sales_by_month = __$1("Product Sales by month", "google-analytics-for-wordpress");
    const text_top_5_products = __$1("Top 5 Products", "google-analytics-for-wordpress");
    const text_product_name = __$1("Product Name", "google-analytics-for-wordpress");
    const text_qty = __$1("Qty", "google-analytics-for-wordpress");
    const text_revenue = __$1("Revenue", "google-analytics-for-wordpress");
    const text_most_popular_product = __$1("Most Popular Product", "google-analytics-for-wordpress");
    const text_units_sold = __$1("Units Sold", "google-analytics-for-wordpress");
    const text_orders = __$1("Orders", "google-analytics-for-wordpress");
    const text_total_revenue_generated = __$1("Total Revenue Generated", "google-analytics-for-wordpress");
    const text_avg_order_value = __$1("Avg. Order Value", "google-analytics-for-wordpress");
    const text_conversion_rate = __$1("Conversion Rate", "google-analytics-for-wordpress");
    const text_no_of_transactions = __$1("No. of Transactions", "google-analytics-for-wordpress");
    const text_orders_using_coupon = __$1("Orders Using a Coupon", "google-analytics-for-wordpress");
    const text_your_no_1_coupon = __$1("Your #1 Coupon", "google-analytics-for-wordpress");
    const text_when_customers_buy = __$1("When Customers Buy", "google-analytics-for-wordpress");
    const text_when_customers_buy_subtitle = __$1("Orders by day of week, plus your peak hour.", "google-analytics-for-wordpress");
    const text_best_day_to_sell = __$1("Best Day to Sell", "google-analytics-for-wordpress");
    const text_peak_hour = __$1("Peak Hour", "google-analytics-for-wordpress");
    const text_refund_rate = __$1("Refund Rate", "google-analytics-for-wordpress");
    const text_most_orders_placed = __$1("Most orders placed", "google-analytics-for-wordpress");
    const timingBoxes = computed(() => {
      const timing = props.ecommerce.timing;
      if (!timing) {
        return [];
      }
      const total = commaNumber(timing.total_orders);
      return [
        {
          title: text_best_day_to_sell,
          value: weekdayName(timing.best_day.key),
          // Translators: %1$s is the number of orders on the best day, %2$s the year's orders.
          note: sprintf(__$1("%1$s of %2$s orders", "google-analytics-for-wordpress"), commaNumber(timing.best_day.orders), total)
        },
        {
          title: text_peak_hour,
          value: timing.peak_hour ? formatHourLabel(timing.peak_hour.hour, document.documentElement.lang) : "--",
          note: text_most_orders_placed
        },
        {
          title: text_refund_rate,
          value: `${commaNumber(timing.refunds.rate, 1)}%`,
          // Translators: %1$s is the number of refunds, %2$s the year's orders.
          note: sprintf(__$1("%1$s of %2$s orders refunded", "google-analytics-for-wordpress"), commaNumber(timing.refunds.count), total)
        }
      ];
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$5, [
        createBaseVNode("h2", _hoisted_2$5, [
          _cache[0] || (_cache[0] = createBaseVNode("svg", {
            width: "23",
            height: "23",
            viewBox: "0 0 23 23",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
          }, [
            createBaseVNode("path", {
              d: "M15.6421 8.34567L20.4294 9.51401C22.3137 9.97288 22.3137 12.6545 20.4294 13.1134L15.6421 14.2818C14.9717 14.4445 14.4477 14.9684 14.2818 15.6421L13.1134 20.4294C12.6545 22.3137 9.97289 22.3137 9.51402 20.4294L8.34568 15.6421C8.18296 14.9717 7.65899 14.4477 6.98533 14.2818L2.19806 13.1134C0.313739 12.6545 0.31374 9.97288 2.19806 9.51401L6.98533 8.34567C7.65574 8.18294 8.1797 7.65898 8.34568 6.98531L9.51402 2.19804C9.97289 0.313727 12.6545 0.313727 13.1134 2.19804L14.2818 6.98531C14.4445 7.65573 14.9684 8.17969 15.6421 8.34567Z",
              fill: "#605BFB"
            })
          ], -1)),
          createBaseVNode("span", null, toDisplayString(unref(text_section_title)), 1),
          _cache[1] || (_cache[1] = createBaseVNode("svg", {
            width: "23",
            height: "23",
            viewBox: "0 0 23 23",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
          }, [
            createBaseVNode("path", {
              d: "M15.6421 8.34567L20.4294 9.51401C22.3137 9.97288 22.3137 12.6545 20.4294 13.1134L15.6421 14.2818C14.9717 14.4445 14.4477 14.9684 14.2818 15.6421L13.1134 20.4294C12.6545 22.3137 9.97289 22.3137 9.51402 20.4294L8.34568 15.6421C8.18296 14.9717 7.65899 14.4477 6.98533 14.2818L2.19806 13.1134C0.313739 12.6545 0.31374 9.97288 2.19806 9.51401L6.98533 8.34567C7.65574 8.18294 8.1797 7.65898 8.34568 6.98531L9.51402 2.19804C9.97289 0.313727 12.6545 0.313727 13.1134 2.19804L14.2818 6.98531C14.4445 7.65573 14.9684 8.17969 15.6421 8.34567Z",
              fill: "#605BFB"
            })
          ], -1))
        ]),
        createBaseVNode("p", {
          class: "monsterinsights-yir-section-subtitle",
          textContent: toDisplayString(unref(text_section_subtitle))
        }, null, 8, _hoisted_3$4),
        createBaseVNode("div", _hoisted_4$5, [
          createBaseVNode("div", _hoisted_5$5, [
            __props.ecommerce.popular_product ? (openBlock(), createElementBlock("div", _hoisted_6$5, [
              createBaseVNode("p", _hoisted_7$5, [
                _cache[2] || (_cache[2] = createBaseVNode("svg", {
                  width: "28",
                  height: "28",
                  viewBox: "0 0 28 28",
                  fill: "none",
                  xmlns: "http://www.w3.org/2000/svg"
                }, [
                  createBaseVNode("circle", {
                    cx: "14",
                    cy: "14",
                    r: "14",
                    fill: "#338EEF"
                  }),
                  createBaseVNode("path", {
                    d: "M13.2849 7.4668C13.6783 7.46689 14.0361 7.62431 14.2937 7.88184L20.7331 14.3213C20.9907 14.5789 21.156 14.9443 21.156 15.3379C21.1559 15.7314 20.9978 16.0891 20.7331 16.3467L15.7243 21.3555C15.4667 21.6202 15.1091 21.7773 14.7155 21.7773C14.322 21.7773 13.9643 21.6199 13.7067 21.3623L7.26631 14.9229C7.0016 14.6581 6.84444 14.2998 6.84444 13.9062V8.89746C6.84455 8.1106 7.48827 7.46706 8.2751 7.4668H13.2849ZM13.2849 8.89844H8.2751V13.9072L14.7155 20.3545L19.7243 15.3311L13.2849 8.89062V8.89844ZM16.1823 13.5488C16.9909 13.5488 17.6491 14.2071 17.6491 15.0156C17.6491 15.4163 17.4852 15.789 17.2204 16.0537L14.7155 18.5576L12.2116 16.0537C11.9469 15.7818 11.7819 15.4235 11.7819 15.0156C11.782 14.2071 12.4402 13.5489 13.2487 13.5488C13.6494 13.5488 14.0221 13.7134 14.2868 13.9854L14.7155 14.4072L15.1452 13.9785C15.4099 13.7138 15.7746 13.5489 16.1823 13.5488ZM10.0642 9.61328C10.6569 9.61328 11.1373 10.0938 11.1374 10.6865C11.1374 11.2793 10.657 11.7598 10.0642 11.7598C9.47153 11.7596 8.99092 11.2792 8.99092 10.6865C8.99103 10.0939 9.47159 9.61346 10.0642 9.61328Z",
                    fill: "white"
                  })
                ], -1)),
                createBaseVNode("span", {
                  textContent: toDisplayString(unref(text_most_popular_product))
                }, null, 8, _hoisted_8$5)
              ]),
              createBaseVNode("h4", {
                textContent: toDisplayString(__props.ecommerce.popular_product.name)
              }, null, 8, _hoisted_9$5),
              createBaseVNode("p", _hoisted_10$5, [
                createBaseVNode("strong", {
                  textContent: toDisplayString(unref(commaNumber)(__props.ecommerce.popular_product.quantity))
                }, null, 8, _hoisted_11$4),
                createBaseVNode("span", {
                  textContent: toDisplayString(unref(text_units_sold))
                }, null, 8, _hoisted_12$4)
              ])
            ])) : createCommentVNode("", true),
            createBaseVNode("div", _hoisted_13$3, [
              createBaseVNode("p", _hoisted_14$3, [
                _cache[3] || (_cache[3] = createBaseVNode("svg", {
                  width: "28",
                  height: "28",
                  viewBox: "0 0 28 28",
                  fill: "none",
                  xmlns: "http://www.w3.org/2000/svg"
                }, [
                  createBaseVNode("circle", {
                    cx: "14",
                    cy: "14",
                    r: "14",
                    fill: "#4BDE8B"
                  }),
                  createBaseVNode("path", {
                    d: "M14.3462 13.0171C12.3373 12.5029 11.6904 11.9429 11.6904 11.1086C11.6904 10.1486 12.587 9.47429 14.0738 9.47429C15.64 9.47429 16.2301 10.2286 16.2755 11.3486H18.2163C18.1595 9.81714 17.2289 8.41143 15.3903 7.95429V6H12.7459V7.93143C11.0322 8.29714 9.65889 9.41714 9.65889 11.1429C9.65889 13.1886 11.3499 14.2171 13.8127 14.8114C16.0259 15.3371 16.4685 16.1257 16.4685 16.9486C16.4685 17.5543 16.0259 18.5371 14.0851 18.5371C12.2692 18.5371 11.5542 17.7143 11.4521 16.6629H9.5C9.61349 18.6057 11.0435 19.7029 12.7459 20.0571V22H15.4016V20.0914C17.1267 19.76 18.4887 18.7657 18.5 16.9257C18.4887 14.4114 16.3436 13.5429 14.3462 13.0171Z",
                    fill: "white"
                  })
                ], -1)),
                createBaseVNode("span", {
                  textContent: toDisplayString(unref(text_total_revenue_generated))
                }, null, 8, _hoisted_15$2)
              ]),
              createBaseVNode("h3", {
                textContent: toDisplayString(unref(formatCurr)(__props.ecommerce.revenue.value, null, 0))
              }, null, 8, _hoisted_16$2),
              createBaseVNode("p", _hoisted_17$2, [
                createBaseVNode("strong", {
                  textContent: toDisplayString(unref(commaNumber)(__props.ecommerce.transactions.value))
                }, null, 8, _hoisted_18$2),
                createBaseVNode("span", {
                  textContent: toDisplayString(unref(text_orders))
                }, null, 8, _hoisted_19$2)
              ])
            ])
          ]),
          createBaseVNode("div", _hoisted_20$2, [
            createBaseVNode("div", _hoisted_21$2, [
              createBaseVNode("p", {
                class: "monsterinsights-yir-ecommerce-summary-bottom-card-title",
                textContent: toDisplayString(unref(text_avg_order_value))
              }, null, 8, _hoisted_22$2),
              createBaseVNode("p", _hoisted_23$2, toDisplayString(unref(formatCurr)(__props.ecommerce.ordervalue.value)), 1)
            ]),
            createBaseVNode("div", _hoisted_24$2, [
              createBaseVNode("p", {
                class: "monsterinsights-yir-ecommerce-summary-bottom-card-title",
                textContent: toDisplayString(unref(text_conversion_rate))
              }, null, 8, _hoisted_25$1),
              createBaseVNode("p", _hoisted_26$1, toDisplayString(unref(commaNumber)(__props.ecommerce.conversionrate.value, 1)) + "%", 1)
            ]),
            createBaseVNode("div", _hoisted_27$1, [
              createBaseVNode("p", {
                class: "monsterinsights-yir-ecommerce-summary-bottom-card-title",
                textContent: toDisplayString(unref(text_no_of_transactions))
              }, null, 8, _hoisted_28$1),
              createBaseVNode("p", _hoisted_29$1, toDisplayString(unref(commaNumber)(__props.ecommerce.transactions.value)), 1)
            ])
          ])
        ]),
        createBaseVNode("h2", _hoisted_30$1, [
          _cache[4] || (_cache[4] = createBaseVNode("svg", {
            width: "23",
            height: "23",
            viewBox: "0 0 23 23",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
          }, [
            createBaseVNode("path", {
              d: "M15.6421 8.34567L20.4294 9.51401C22.3137 9.97288 22.3137 12.6545 20.4294 13.1134L15.6421 14.2818C14.9717 14.4445 14.4477 14.9684 14.2818 15.6421L13.1134 20.4294C12.6545 22.3137 9.97289 22.3137 9.51402 20.4294L8.34568 15.6421C8.18296 14.9717 7.65899 14.4477 6.98533 14.2818L2.19806 13.1134C0.313739 12.6545 0.31374 9.97288 2.19806 9.51401L6.98533 8.34567C7.65574 8.18294 8.1797 7.65898 8.34568 6.98531L9.51402 2.19804C9.97289 0.313727 12.6545 0.313727 13.1134 2.19804L14.2818 6.98531C14.4445 7.65573 14.9684 8.17969 15.6421 8.34567Z",
              fill: "#605BFB"
            })
          ], -1)),
          createBaseVNode("span", null, toDisplayString(unref(text_product_sales_by_month)), 1),
          _cache[5] || (_cache[5] = createBaseVNode("svg", {
            width: "23",
            height: "23",
            viewBox: "0 0 23 23",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
          }, [
            createBaseVNode("path", {
              d: "M15.6421 8.34567L20.4294 9.51401C22.3137 9.97288 22.3137 12.6545 20.4294 13.1134L15.6421 14.2818C14.9717 14.4445 14.4477 14.9684 14.2818 15.6421L13.1134 20.4294C12.6545 22.3137 9.97289 22.3137 9.51402 20.4294L8.34568 15.6421C8.18296 14.9717 7.65899 14.4477 6.98533 14.2818L2.19806 13.1134C0.313739 12.6545 0.31374 9.97288 2.19806 9.51401L6.98533 8.34567C7.65574 8.18294 8.1797 7.65898 8.34568 6.98531L9.51402 2.19804C9.97289 0.313727 12.6545 0.313727 13.1134 2.19804L14.2818 6.98531C14.4445 7.65573 14.9684 8.17969 15.6421 8.34567Z",
              fill: "#605BFB"
            })
          ], -1))
        ]),
        createBaseVNode("p", {
          class: "monsterinsights-yir-section-subtitle",
          textContent: toDisplayString(__props.rangeLabel)
        }, null, 8, _hoisted_31$1),
        createBaseVNode("div", _hoisted_32$1, [
          createVNode(_sfc_main$b, {
            series: __props.ecommerce.revenuegraph,
            height: "280"
          }, null, 8, ["series"])
        ]),
        createBaseVNode("div", _hoisted_33$1, [
          createBaseVNode("h3", {
            textContent: toDisplayString(unref(text_top_5_products))
          }, null, 8, _hoisted_34$1),
          createBaseVNode("div", _hoisted_35$1, [
            createBaseVNode("div", _hoisted_36$1, [
              createBaseVNode("div", {
                class: "monsterinsights-yir-big-table-column monsterinsights-yir-big-table-first-column",
                textContent: toDisplayString(unref(text_product_name))
              }, null, 8, _hoisted_37$1),
              createBaseVNode("div", {
                class: "monsterinsights-yir-big-table-column monsterinsights-yir-big-table-middle-column",
                textContent: toDisplayString(unref(text_qty))
              }, null, 8, _hoisted_38$1),
              createBaseVNode("div", {
                class: "monsterinsights-yir-big-table-column monsterinsights-yir-big-table-last-column",
                textContent: toDisplayString(unref(text_revenue))
              }, null, 8, _hoisted_39$1)
            ]),
            (openBlock(true), createElementBlock(Fragment, null, renderList(__props.ecommerce.top_products, (product, index) => {
              return openBlock(), createElementBlock("div", {
                class: "monsterinsights-yir-big-table-row",
                key: index + "yirproduct"
              }, [
                createBaseVNode("div", _hoisted_40, [
                  createBaseVNode("span", _hoisted_41, toDisplayString(index + 1) + ".", 1),
                  createBaseVNode("span", {
                    textContent: toDisplayString(product.name),
                    class: "monsterinsights-yir-big-table-product-name"
                  }, null, 8, _hoisted_42)
                ]),
                createBaseVNode("div", _hoisted_43, [
                  createBaseVNode("strong", {
                    textContent: toDisplayString(unref(commaNumber)(product.quantity))
                  }, null, 8, _hoisted_44)
                ]),
                createBaseVNode("div", _hoisted_45, [
                  createBaseVNode("strong", {
                    textContent: toDisplayString(unref(formatCurr)(product.revenue))
                  }, null, 8, _hoisted_46)
                ])
              ]);
            }), 128))
          ])
        ]),
        __props.ecommerce.coupons.coupon_transactions > 0 ? (openBlock(), createElementBlock("div", _hoisted_47, [
          createBaseVNode("div", _hoisted_48, [
            _cache[6] || (_cache[6] = createBaseVNode("div", { class: "monsterinsights-yir-ecommerce-summary-coupons-card-icon" }, [
              createBaseVNode("svg", {
                width: "80",
                height: "80",
                viewBox: "0 0 80 80",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg"
              }, [
                createBaseVNode("circle", {
                  cx: "40",
                  cy: "40",
                  r: "40",
                  fill: "#E2FFEF"
                }),
                createBaseVNode("path", {
                  d: "M55 28.3333L51.6667 40H32.2945M53.3333 46.6667H33.3333L30 25H25M38.3333 30L41.6667 33.3333L48.3333 26.6667M35 53.3333C35 54.2538 34.2538 55 33.3333 55C32.4129 55 31.6667 54.2538 31.6667 53.3333C31.6667 52.4128 32.4129 51.6667 33.3333 51.6667C34.2538 51.6667 35 52.4128 35 53.3333ZM53.3333 53.3333C53.3333 54.2538 52.5872 55 51.6667 55C50.7462 55 50 54.2538 50 53.3333C50 52.4128 50.7462 51.6667 51.6667 51.6667C52.5872 51.6667 53.3333 52.4128 53.3333 53.3333Z",
                  stroke: "#111827",
                  "stroke-width": "3",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                })
              ])
            ], -1)),
            createBaseVNode("div", _hoisted_49, [
              createBaseVNode("p", {
                class: "monsterinsights-yir-ecommerce-summary-coupons-card-title",
                textContent: toDisplayString(unref(text_orders_using_coupon))
              }, null, 8, _hoisted_50),
              createBaseVNode("p", _hoisted_51, toDisplayString(__props.ecommerce.coupons.coupon_percentage) + "%", 1)
            ])
          ]),
          createBaseVNode("div", _hoisted_52, [
            _cache[7] || (_cache[7] = createStaticVNode('<div class="monsterinsights-yir-ecommerce-summary-coupons-card-icon"><svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="40" cy="40" r="40" fill="#D3F2F8"></circle><g clip-path="url(#clip0_3339_1070)"><path d="M51.6666 26.6665C54.3295 26.6665 56.5061 28.748 56.6582 31.3727L56.6666 31.6665V34.695C56.6666 35.7057 56.0794 36.4921 55.3734 36.9109L55.1946 37.0078C54.0885 37.5537 53.3333 38.6902 53.3333 39.9998C53.3333 41.216 53.9844 42.2828 54.9631 42.866L55.1946 42.9918C55.9173 43.3483 56.5601 44.0845 56.6547 45.0568L56.6666 45.3047V48.3332C56.6666 50.996 54.5852 53.1726 51.9604 53.3247L51.6666 53.3332H28.3333C25.6705 53.3332 23.4939 51.2517 23.3418 48.627L23.3333 48.3332V45.3047C23.3333 44.2941 23.9205 43.5075 24.6266 43.0888L24.8053 42.9918C25.9115 42.446 26.6666 41.3095 26.6666 39.9998C26.6666 38.7837 26.0155 37.7169 25.0368 37.1337L24.8053 37.0078C24.0827 36.6514 23.4399 35.9152 23.3453 34.9429L23.3333 34.695V31.6665C23.3333 29.0037 25.4149 26.8271 28.0395 26.675L28.3333 26.6665H51.6666ZM51.6666 29.9998H28.3333C27.4786 29.9998 26.7741 30.6432 26.6779 31.4721L26.6666 31.6665V34.2254C28.6565 35.3763 30 37.5298 30 39.9998C30 42.3398 28.7942 44.3958 26.9754 45.5844L26.6666 45.7743V48.3332C26.6666 49.1879 27.3101 49.8924 28.1389 49.9886L28.3333 49.9998H51.6666C52.5214 49.9998 53.2258 49.3565 53.3221 48.5275L53.3333 48.3332V45.7743C51.3435 44.6233 50 42.4698 50 39.9998C50 37.6598 51.2058 35.6039 53.0246 34.4154L53.3333 34.2254V31.6665C53.3333 30.8118 52.6899 30.1073 51.861 30.011L51.6666 29.9998ZM36.6666 34.9998C37.5214 34.9998 38.2258 35.6432 38.3221 36.4721L38.3333 36.6665V43.3332C38.3333 44.2537 37.5871 44.9998 36.6666 44.9998C35.8119 44.9998 35.1075 44.3565 35.0112 43.5275L35 43.3332V36.6665C35 35.746 35.7462 34.9998 36.6666 34.9998Z" fill="#111827"></path></g><defs><clipPath id="clip0_3339_1070"><rect width="40" height="40" fill="white" transform="translate(20 20)"></rect></clipPath></defs></svg></div>', 1)),
            createBaseVNode("div", _hoisted_53, [
              createBaseVNode("p", {
                class: "monsterinsights-yir-ecommerce-summary-coupons-card-title",
                textContent: toDisplayString(unref(text_your_no_1_coupon))
              }, null, 8, _hoisted_54),
              createBaseVNode("p", _hoisted_55, toDisplayString(__props.ecommerce.coupons.top_coupon), 1)
            ])
          ])
        ])) : createCommentVNode("", true),
        __props.ecommerce.timing ? (openBlock(), createElementBlock("div", _hoisted_56, [
          createBaseVNode("h2", _hoisted_57, [
            _cache[8] || (_cache[8] = createBaseVNode("svg", {
              width: "23",
              height: "23",
              viewBox: "0 0 23 23",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg"
            }, [
              createBaseVNode("path", {
                d: "M15.6421 8.34567L20.4294 9.51401C22.3137 9.97288 22.3137 12.6545 20.4294 13.1134L15.6421 14.2818C14.9717 14.4445 14.4477 14.9684 14.2818 15.6421L13.1134 20.4294C12.6545 22.3137 9.97289 22.3137 9.51402 20.4294L8.34568 15.6421C8.18296 14.9717 7.65899 14.4477 6.98533 14.2818L2.19806 13.1134C0.313739 12.6545 0.31374 9.97288 2.19806 9.51401L6.98533 8.34567C7.65574 8.18294 8.1797 7.65898 8.34568 6.98531L9.51402 2.19804C9.97289 0.313727 12.6545 0.313727 13.1134 2.19804L14.2818 6.98531C14.4445 7.65573 14.9684 8.17969 15.6421 8.34567Z",
                fill: "#605BFB"
              })
            ], -1)),
            createBaseVNode("span", null, toDisplayString(unref(text_when_customers_buy)), 1),
            _cache[9] || (_cache[9] = createBaseVNode("svg", {
              width: "23",
              height: "23",
              viewBox: "0 0 23 23",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg"
            }, [
              createBaseVNode("path", {
                d: "M15.6421 8.34567L20.4294 9.51401C22.3137 9.97288 22.3137 12.6545 20.4294 13.1134L15.6421 14.2818C14.9717 14.4445 14.4477 14.9684 14.2818 15.6421L13.1134 20.4294C12.6545 22.3137 9.97289 22.3137 9.51402 20.4294L8.34568 15.6421C8.18296 14.9717 7.65899 14.4477 6.98533 14.2818L2.19806 13.1134C0.313739 12.6545 0.31374 9.97288 2.19806 9.51401L6.98533 8.34567C7.65574 8.18294 8.1797 7.65898 8.34568 6.98531L9.51402 2.19804C9.97289 0.313727 12.6545 0.313727 13.1134 2.19804L14.2818 6.98531C14.4445 7.65573 14.9684 8.17969 15.6421 8.34567Z",
                fill: "#605BFB"
              })
            ], -1))
          ]),
          createBaseVNode("p", {
            class: "monsterinsights-yir-section-subtitle",
            textContent: toDisplayString(unref(text_when_customers_buy_subtitle))
          }, null, 8, _hoisted_58),
          createBaseVNode("div", _hoisted_59, [
            createVNode(_sfc_main$b, {
              series: __props.ecommerce.timing.weekdays,
              "label-format": unref(weekdayShortName),
              name: unref(text_orders),
              height: "280"
            }, null, 8, ["series", "label-format", "name"])
          ]),
          createBaseVNode("div", _hoisted_60, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(timingBoxes.value, (box) => {
              return openBlock(), createElementBlock("div", {
                key: box.title,
                class: "monsterinsights-yir-ecommerce-summary-bottom-card"
              }, [
                createBaseVNode("p", {
                  class: "monsterinsights-yir-ecommerce-summary-bottom-card-title",
                  textContent: toDisplayString(box.title)
                }, null, 8, _hoisted_61),
                createBaseVNode("p", {
                  class: "monsterinsights-yir-ecommerce-summary-bottom-card-value",
                  textContent: toDisplayString(box.value)
                }, null, 8, _hoisted_62),
                createBaseVNode("p", {
                  class: "monsterinsights-yir-ecommerce-summary-bottom-card-note",
                  textContent: toDisplayString(box.note)
                }, null, 8, _hoisted_63)
              ]);
            }), 128))
          ])
        ])) : createCommentVNode("", true)
      ]);
    };
  }
};
const _hoisted_1$4 = { class: "monsterinsights-yir-form-insights" };
const _hoisted_2$4 = { class: "monsterinsights-yir-section-title" };
const _hoisted_3$3 = ["textContent"];
const _hoisted_4$4 = {
  key: 0,
  class: "monsterinsights-yir-form-insights-bar"
};
const _hoisted_5$4 = { class: "monsterinsights-yir-form-insights-bar-item" };
const _hoisted_6$4 = ["textContent"];
const _hoisted_7$4 = ["textContent"];
const _hoisted_8$4 = { class: "monsterinsights-yir-form-insights-bar-item" };
const _hoisted_9$4 = ["textContent"];
const _hoisted_10$4 = ["textContent"];
const _hoisted_11$3 = { key: 1 };
const _hoisted_12$3 = { class: "monsterinsights-yir-section-title" };
const _hoisted_13$2 = ["textContent"];
const _hoisted_14$2 = { class: "monsterinsights-yir-form-submissions-chart" };
const _hoisted_15$1 = { class: "monsterinsights-yir-form-insights-cards" };
const _hoisted_16$1 = { class: "monsterinsights-yir-form-insights-card" };
const _hoisted_17$1 = ["textContent"];
const _hoisted_18$1 = ["textContent"];
const _hoisted_19$1 = { class: "monsterinsights-yir-form-insights-card" };
const _hoisted_20$1 = ["textContent"];
const _hoisted_21$1 = ["textContent"];
const _hoisted_22$1 = { class: "monsterinsights-yir-form-insights-card" };
const _hoisted_23$1 = ["textContent"];
const _hoisted_24$1 = { class: "monsterinsights-yir-form-insights-card-value" };
const _sfc_main$4 = {
  __name: "YirForms",
  props: {
    /** parseForms() output; the parent renders this section only when it is not null. */
    forms: { type: Object, required: true },
    rangeLabel: { type: String, default: "" }
  },
  setup(__props) {
    const text_section_title = __$1("Form Insights", "google-analytics-for-wordpress");
    const text_section_subtitle = __$1("How did your forms perform?", "google-analytics-for-wordpress");
    const text_form_submissions = __$1("Form Submissions", "google-analytics-for-wordpress");
    const text_no1_form = __$1("No. 1 Form", "google-analytics-for-wordpress");
    const text_forms_submitted = __$1("Forms Submitted", "google-analytics-for-wordpress");
    const text_form_impressions = __$1("Form Impressions", "google-analytics-for-wordpress");
    const text_form_completions = __$1("Form Completions", "google-analytics-for-wordpress");
    const text_conversion_rate = __$1("Conversion Rate", "google-analytics-for-wordpress");
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$4, [
        createBaseVNode("h2", _hoisted_2$4, [
          _cache[0] || (_cache[0] = createBaseVNode("svg", {
            width: "23",
            height: "23",
            viewBox: "0 0 23 23",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
          }, [
            createBaseVNode("path", {
              d: "M15.6421 8.34567L20.4294 9.51401C22.3137 9.97288 22.3137 12.6545 20.4294 13.1134L15.6421 14.2818C14.9717 14.4445 14.4477 14.9684 14.2818 15.6421L13.1134 20.4294C12.6545 22.3137 9.97289 22.3137 9.51402 20.4294L8.34568 15.6421C8.18296 14.9717 7.65899 14.4477 6.98533 14.2818L2.19806 13.1134C0.313739 12.6545 0.31374 9.97288 2.19806 9.51401L6.98533 8.34567C7.65574 8.18294 8.1797 7.65898 8.34568 6.98531L9.51402 2.19804C9.97289 0.313727 12.6545 0.313727 13.1134 2.19804L14.2818 6.98531C14.4445 7.65573 14.9684 8.17969 15.6421 8.34567Z",
              fill: "#605BFB"
            })
          ], -1)),
          createBaseVNode("span", null, toDisplayString(unref(text_section_title)), 1),
          _cache[1] || (_cache[1] = createBaseVNode("svg", {
            width: "23",
            height: "23",
            viewBox: "0 0 23 23",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
          }, [
            createBaseVNode("path", {
              d: "M15.6421 8.34567L20.4294 9.51401C22.3137 9.97288 22.3137 12.6545 20.4294 13.1134L15.6421 14.2818C14.9717 14.4445 14.4477 14.9684 14.2818 15.6421L13.1134 20.4294C12.6545 22.3137 9.97289 22.3137 9.51402 20.4294L8.34568 15.6421C8.18296 14.9717 7.65899 14.4477 6.98533 14.2818L2.19806 13.1134C0.313739 12.6545 0.31374 9.97288 2.19806 9.51401L6.98533 8.34567C7.65574 8.18294 8.1797 7.65898 8.34568 6.98531L9.51402 2.19804C9.97289 0.313727 12.6545 0.313727 13.1134 2.19804L14.2818 6.98531C14.4445 7.65573 14.9684 8.17969 15.6421 8.34567Z",
              fill: "#605BFB"
            })
          ], -1))
        ]),
        createBaseVNode("p", {
          class: "monsterinsights-yir-section-subtitle",
          textContent: toDisplayString(unref(text_section_subtitle))
        }, null, 8, _hoisted_3$3),
        __props.forms.summary.most_submitted_form ? (openBlock(), createElementBlock("div", _hoisted_4$4, [
          createBaseVNode("div", _hoisted_5$4, [
            createBaseVNode("p", {
              class: "monsterinsights-yir-form-insights-bar-item-value",
              textContent: toDisplayString(__props.forms.summary.most_submitted_form.form_id)
            }, null, 8, _hoisted_6$4),
            createBaseVNode("p", {
              class: "monsterinsights-yir-form-insights-bar-item-title",
              textContent: toDisplayString(unref(text_no1_form))
            }, null, 8, _hoisted_7$4)
          ]),
          createBaseVNode("div", _hoisted_8$4, [
            createBaseVNode("p", {
              class: "monsterinsights-yir-form-insights-bar-item-value",
              textContent: toDisplayString(unref(commaNumber)(__props.forms.summary.most_submitted_form.generate_lead_count))
            }, null, 8, _hoisted_9$4),
            createBaseVNode("p", {
              class: "monsterinsights-yir-form-insights-bar-item-title",
              textContent: toDisplayString(unref(text_forms_submitted))
            }, null, 8, _hoisted_10$4)
          ])
        ])) : createCommentVNode("", true),
        __props.forms.summary.total_generate_leads > 0 ? (openBlock(), createElementBlock("div", _hoisted_11$3, [
          createBaseVNode("h2", _hoisted_12$3, [
            _cache[2] || (_cache[2] = createBaseVNode("svg", {
              width: "23",
              height: "23",
              viewBox: "0 0 23 23",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg"
            }, [
              createBaseVNode("path", {
                d: "M15.6421 8.34567L20.4294 9.51401C22.3137 9.97288 22.3137 12.6545 20.4294 13.1134L15.6421 14.2818C14.9717 14.4445 14.4477 14.9684 14.2818 15.6421L13.1134 20.4294C12.6545 22.3137 9.97289 22.3137 9.51402 20.4294L8.34568 15.6421C8.18296 14.9717 7.65899 14.4477 6.98533 14.2818L2.19806 13.1134C0.313739 12.6545 0.31374 9.97288 2.19806 9.51401L6.98533 8.34567C7.65574 8.18294 8.1797 7.65898 8.34568 6.98531L9.51402 2.19804C9.97289 0.313727 12.6545 0.313727 13.1134 2.19804L14.2818 6.98531C14.4445 7.65573 14.9684 8.17969 15.6421 8.34567Z",
                fill: "#605BFB"
              })
            ], -1)),
            createBaseVNode("span", null, toDisplayString(unref(text_form_submissions)), 1),
            _cache[3] || (_cache[3] = createBaseVNode("svg", {
              width: "23",
              height: "23",
              viewBox: "0 0 23 23",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg"
            }, [
              createBaseVNode("path", {
                d: "M15.6421 8.34567L20.4294 9.51401C22.3137 9.97288 22.3137 12.6545 20.4294 13.1134L15.6421 14.2818C14.9717 14.4445 14.4477 14.9684 14.2818 15.6421L13.1134 20.4294C12.6545 22.3137 9.97289 22.3137 9.51402 20.4294L8.34568 15.6421C8.18296 14.9717 7.65899 14.4477 6.98533 14.2818L2.19806 13.1134C0.313739 12.6545 0.31374 9.97288 2.19806 9.51401L6.98533 8.34567C7.65574 8.18294 8.1797 7.65898 8.34568 6.98531L9.51402 2.19804C9.97289 0.313727 12.6545 0.313727 13.1134 2.19804L14.2818 6.98531C14.4445 7.65573 14.9684 8.17969 15.6421 8.34567Z",
                fill: "#605BFB"
              })
            ], -1))
          ]),
          createBaseVNode("p", {
            class: "monsterinsights-yir-section-subtitle",
            textContent: toDisplayString(__props.rangeLabel)
          }, null, 8, _hoisted_13$2),
          createBaseVNode("div", _hoisted_14$2, [
            createVNode(_sfc_main$b, {
              series: __props.forms.chart,
              height: "280"
            }, null, 8, ["series"])
          ])
        ])) : createCommentVNode("", true),
        createBaseVNode("div", _hoisted_15$1, [
          createBaseVNode("div", _hoisted_16$1, [
            createBaseVNode("div", {
              class: "monsterinsights-yir-form-insights-card-title",
              textContent: toDisplayString(unref(text_form_impressions))
            }, null, 8, _hoisted_17$1),
            createBaseVNode("div", {
              class: "monsterinsights-yir-form-insights-card-value",
              textContent: toDisplayString(unref(commaNumber)(__props.forms.summary.total_form_impressions))
            }, null, 8, _hoisted_18$1)
          ]),
          createBaseVNode("div", _hoisted_19$1, [
            createBaseVNode("div", {
              class: "monsterinsights-yir-form-insights-card-title",
              textContent: toDisplayString(unref(text_form_completions))
            }, null, 8, _hoisted_20$1),
            createBaseVNode("div", {
              class: "monsterinsights-yir-form-insights-card-value",
              textContent: toDisplayString(unref(commaNumber)(__props.forms.summary.total_generate_leads))
            }, null, 8, _hoisted_21$1)
          ]),
          createBaseVNode("div", _hoisted_22$1, [
            createBaseVNode("div", {
              class: "monsterinsights-yir-form-insights-card-title",
              textContent: toDisplayString(unref(text_conversion_rate))
            }, null, 8, _hoisted_23$1),
            createBaseVNode("div", _hoisted_24$1, toDisplayString(__props.forms.summary.conversion_rate) + "%", 1)
          ])
        ])
      ]);
    };
  }
};
const _hoisted_1$3 = { class: "monsterinsights-yir-google-performance-insights" };
const _hoisted_2$3 = { class: "monsterinsights-yir-section-title" };
const _hoisted_3$2 = ["textContent"];
const _hoisted_4$3 = { class: "monsterinsights-yir-google-performance-bar" };
const _hoisted_5$3 = { class: "monsterinsights-yir-google-performance-bar-item" };
const _hoisted_6$3 = ["textContent"];
const _hoisted_7$3 = ["textContent"];
const _hoisted_8$3 = { class: "monsterinsights-yir-google-performance-bar-item" };
const _hoisted_9$3 = ["textContent"];
const _hoisted_10$3 = ["textContent"];
const _hoisted_11$2 = { class: "monsterinsights-yir-google-performance-bar-item" };
const _hoisted_12$2 = ["textContent"];
const _hoisted_13$1 = ["textContent"];
const _hoisted_14$1 = { class: "monsterinsights-yir-google-performance-bar-item" };
const _hoisted_15 = ["textContent"];
const _hoisted_16 = ["textContent"];
const _hoisted_17 = { class: "monsterinsights-yir-section-title" };
const _hoisted_18 = ["textContent"];
const _hoisted_19 = { class: "monsterinsights-yir-google-performance-impressions-chart" };
const _hoisted_20 = { class: "monsterinsights-yir-ecommerce-summary-coupons monsterinsights-yir-google-performance-impressions-extremes" };
const _hoisted_21 = { class: "monsterinsights-yir-ecommerce-summary-coupons-card" };
const _hoisted_22 = { class: "monsterinsights-yir-ecommerce-summary-coupons-card-content" };
const _hoisted_23 = ["textContent"];
const _hoisted_24 = { class: "monsterinsights-yir-ecommerce-summary-coupons-card-value" };
const _hoisted_25 = { class: "monsterinsights-yir-ecommerce-summary-coupons-card" };
const _hoisted_26 = { class: "monsterinsights-yir-ecommerce-summary-coupons-card-content" };
const _hoisted_27 = ["textContent"];
const _hoisted_28 = { class: "monsterinsights-yir-ecommerce-summary-coupons-card-value" };
const _hoisted_29 = { class: "monsterinsights-yir-big-table monsterinsights-yir-big-table-2-columns" };
const _hoisted_30 = ["textContent"];
const _hoisted_31 = { class: "monsterinsights-yir-big-table-wrapper" };
const _hoisted_32 = { class: "monsterinsights-yir-big-table-header" };
const _hoisted_33 = ["textContent"];
const _hoisted_34 = ["textContent"];
const _hoisted_35 = { class: "monsterinsights-yir-big-table-column monsterinsights-yir-big-table-first-column" };
const _hoisted_36 = { class: "monsterinsights-yir-big-table-row-count" };
const _hoisted_37 = ["textContent"];
const _hoisted_38 = { class: "monsterinsights-yir-big-table-column monsterinsights-yir-big-table-last-column" };
const _hoisted_39 = ["textContent"];
const _sfc_main$3 = {
  __name: "YirGooglePerformance",
  props: {
    /** parseSearchConsole() output; the parent renders this section only when it is not null. */
    performance: { type: Object, required: true },
    rangeLabel: { type: String, default: "" }
  },
  setup(__props) {
    const text_section_title = __$1("Google Performance", "google-analytics-for-wordpress");
    const text_section_subtitle = __$1("How did your site perform in Google Search", "google-analytics-for-wordpress");
    const text_keywords = __$1("Keywords", "google-analytics-for-wordpress");
    const text_impressions = __$1("Impressions", "google-analytics-for-wordpress");
    const text_clicks = __$1("Clicks", "google-analytics-for-wordpress");
    const text_avg_position = __$1("Avg. Position", "google-analytics-for-wordpress");
    const text_most_visited_month = __$1("Most Visited Month", "google-analytics-for-wordpress");
    const text_least_visited_month = __$1("Least Visited Month", "google-analytics-for-wordpress");
    const text_top_most_clicked_keywords = __$1("Top 5 Most Clicked Keywords", "google-analytics-for-wordpress");
    const text_top_key_words = __$1("Top Key Words", "google-analytics-for-wordpress");
    const text_no_of_clicks = __$1("No. of clicks", "google-analytics-for-wordpress");
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$3, [
        createBaseVNode("h2", _hoisted_2$3, [
          _cache[0] || (_cache[0] = createBaseVNode("svg", {
            width: "23",
            height: "23",
            viewBox: "0 0 23 23",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
          }, [
            createBaseVNode("path", {
              d: "M15.6421 8.34567L20.4294 9.51401C22.3137 9.97288 22.3137 12.6545 20.4294 13.1134L15.6421 14.2818C14.9717 14.4445 14.4477 14.9684 14.2818 15.6421L13.1134 20.4294C12.6545 22.3137 9.97289 22.3137 9.51402 20.4294L8.34568 15.6421C8.18296 14.9717 7.65899 14.4477 6.98533 14.2818L2.19806 13.1134C0.313739 12.6545 0.31374 9.97288 2.19806 9.51401L6.98533 8.34567C7.65574 8.18294 8.1797 7.65898 8.34568 6.98531L9.51402 2.19804C9.97289 0.313727 12.6545 0.313727 13.1134 2.19804L14.2818 6.98531C14.4445 7.65573 14.9684 8.17969 15.6421 8.34567Z",
              fill: "#605BFB"
            })
          ], -1)),
          createBaseVNode("span", null, toDisplayString(unref(text_section_title)), 1),
          _cache[1] || (_cache[1] = createBaseVNode("svg", {
            width: "23",
            height: "23",
            viewBox: "0 0 23 23",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
          }, [
            createBaseVNode("path", {
              d: "M15.6421 8.34567L20.4294 9.51401C22.3137 9.97288 22.3137 12.6545 20.4294 13.1134L15.6421 14.2818C14.9717 14.4445 14.4477 14.9684 14.2818 15.6421L13.1134 20.4294C12.6545 22.3137 9.97289 22.3137 9.51402 20.4294L8.34568 15.6421C8.18296 14.9717 7.65899 14.4477 6.98533 14.2818L2.19806 13.1134C0.313739 12.6545 0.31374 9.97288 2.19806 9.51401L6.98533 8.34567C7.65574 8.18294 8.1797 7.65898 8.34568 6.98531L9.51402 2.19804C9.97289 0.313727 12.6545 0.313727 13.1134 2.19804L14.2818 6.98531C14.4445 7.65573 14.9684 8.17969 15.6421 8.34567Z",
              fill: "#605BFB"
            })
          ], -1))
        ]),
        createBaseVNode("p", {
          class: "monsterinsights-yir-section-subtitle",
          textContent: toDisplayString(unref(text_section_subtitle))
        }, null, 8, _hoisted_3$2),
        createBaseVNode("div", _hoisted_4$3, [
          createBaseVNode("div", _hoisted_5$3, [
            createBaseVNode("div", {
              class: "monsterinsights-yir-google-performance-bar-item-value",
              textContent: toDisplayString(__props.performance.unique_keywords)
            }, null, 8, _hoisted_6$3),
            createBaseVNode("div", {
              class: "monsterinsights-yir-google-performance-bar-item-title",
              textContent: toDisplayString(unref(text_keywords))
            }, null, 8, _hoisted_7$3)
          ]),
          createBaseVNode("div", _hoisted_8$3, [
            createBaseVNode("div", {
              class: "monsterinsights-yir-google-performance-bar-item-value",
              textContent: toDisplayString(unref(commaNumber)(__props.performance.total_impressions))
            }, null, 8, _hoisted_9$3),
            createBaseVNode("div", {
              class: "monsterinsights-yir-google-performance-bar-item-title",
              textContent: toDisplayString(unref(text_impressions))
            }, null, 8, _hoisted_10$3)
          ]),
          createBaseVNode("div", _hoisted_11$2, [
            createBaseVNode("div", {
              class: "monsterinsights-yir-google-performance-bar-item-value",
              textContent: toDisplayString(unref(commaNumber)(__props.performance.total_clicks))
            }, null, 8, _hoisted_12$2),
            createBaseVNode("div", {
              class: "monsterinsights-yir-google-performance-bar-item-title",
              textContent: toDisplayString(unref(text_clicks))
            }, null, 8, _hoisted_13$1)
          ]),
          createBaseVNode("div", _hoisted_14$1, [
            createBaseVNode("div", {
              class: "monsterinsights-yir-google-performance-bar-item-value",
              textContent: toDisplayString(__props.performance.average_position)
            }, null, 8, _hoisted_15),
            createBaseVNode("div", {
              class: "monsterinsights-yir-google-performance-bar-item-title",
              textContent: toDisplayString(unref(text_avg_position))
            }, null, 8, _hoisted_16)
          ])
        ]),
        createBaseVNode("h2", _hoisted_17, [
          _cache[2] || (_cache[2] = createBaseVNode("svg", {
            width: "23",
            height: "23",
            viewBox: "0 0 23 23",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
          }, [
            createBaseVNode("path", {
              d: "M15.6421 8.34567L20.4294 9.51401C22.3137 9.97288 22.3137 12.6545 20.4294 13.1134L15.6421 14.2818C14.9717 14.4445 14.4477 14.9684 14.2818 15.6421L13.1134 20.4294C12.6545 22.3137 9.97289 22.3137 9.51402 20.4294L8.34568 15.6421C8.18296 14.9717 7.65899 14.4477 6.98533 14.2818L2.19806 13.1134C0.313739 12.6545 0.31374 9.97288 2.19806 9.51401L6.98533 8.34567C7.65574 8.18294 8.1797 7.65898 8.34568 6.98531L9.51402 2.19804C9.97289 0.313727 12.6545 0.313727 13.1134 2.19804L14.2818 6.98531C14.4445 7.65573 14.9684 8.17969 15.6421 8.34567Z",
              fill: "#605BFB"
            })
          ], -1)),
          createBaseVNode("span", null, toDisplayString(unref(text_impressions)), 1),
          _cache[3] || (_cache[3] = createBaseVNode("svg", {
            width: "23",
            height: "23",
            viewBox: "0 0 23 23",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
          }, [
            createBaseVNode("path", {
              d: "M15.6421 8.34567L20.4294 9.51401C22.3137 9.97288 22.3137 12.6545 20.4294 13.1134L15.6421 14.2818C14.9717 14.4445 14.4477 14.9684 14.2818 15.6421L13.1134 20.4294C12.6545 22.3137 9.97289 22.3137 9.51402 20.4294L8.34568 15.6421C8.18296 14.9717 7.65899 14.4477 6.98533 14.2818L2.19806 13.1134C0.313739 12.6545 0.31374 9.97288 2.19806 9.51401L6.98533 8.34567C7.65574 8.18294 8.1797 7.65898 8.34568 6.98531L9.51402 2.19804C9.97289 0.313727 12.6545 0.313727 13.1134 2.19804L14.2818 6.98531C14.4445 7.65573 14.9684 8.17969 15.6421 8.34567Z",
              fill: "#605BFB"
            })
          ], -1))
        ]),
        createBaseVNode("p", {
          class: "monsterinsights-yir-section-subtitle",
          textContent: toDisplayString(__props.rangeLabel)
        }, null, 8, _hoisted_18),
        createBaseVNode("div", _hoisted_19, [
          createVNode(_sfc_main$b, {
            series: {
              labels: __props.performance.monthly_impressions.labels,
              datapoints: __props.performance.monthly_impressions.values,
              max: __props.performance.monthly_impressions_extremes.max.value,
              min: __props.performance.monthly_impressions_extremes.min.value
            },
            height: "280"
          }, null, 8, ["series"])
        ]),
        createBaseVNode("div", _hoisted_20, [
          createBaseVNode("div", _hoisted_21, [
            _cache[4] || (_cache[4] = createBaseVNode("div", { class: "monsterinsights-yir-ecommerce-summary-coupons-card-icon" }, [
              createBaseVNode("svg", {
                width: "80",
                height: "80",
                viewBox: "0 0 80 80",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg"
              }, [
                createBaseVNode("circle", {
                  cx: "40",
                  cy: "40",
                  r: "40",
                  fill: "#E8FFDC"
                }),
                createBaseVNode("path", {
                  d: "M25 36.6667H55M31.6667 25V28.3333M48.3333 25V28.3333M30.3333 55H49.6667C51.5335 55 52.467 55 53.18 54.6367C53.8072 54.3172 54.3172 53.8072 54.6367 53.18C55 52.467 55 51.5335 55 49.6667V33.6667C55 31.7998 55 30.8664 54.6367 30.1534C54.3172 29.5261 53.8072 29.0162 53.18 28.6966C52.467 28.3333 51.5335 28.3333 49.6667 28.3333H30.3333C28.4665 28.3333 27.5331 28.3333 26.82 28.6966C26.1928 29.0162 25.6829 29.5261 25.3633 30.1534C25 30.8664 25 31.7998 25 33.6667V49.6667C25 51.5335 25 52.467 25.3633 53.18C25.6829 53.8072 26.1928 54.3172 26.82 54.6367C27.5331 55 28.4665 55 30.3333 55Z",
                  stroke: "#1EC185",
                  "stroke-width": "3",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                })
              ])
            ], -1)),
            createBaseVNode("div", _hoisted_22, [
              createBaseVNode("p", {
                class: "monsterinsights-yir-ecommerce-summary-coupons-card-title",
                textContent: toDisplayString(unref(text_most_visited_month))
              }, null, 8, _hoisted_23),
              createBaseVNode("p", _hoisted_24, toDisplayString(unref(monthName)(__props.performance.monthly_impressions_extremes.max.month)), 1)
            ])
          ]),
          createBaseVNode("div", _hoisted_25, [
            _cache[5] || (_cache[5] = createBaseVNode("div", { class: "monsterinsights-yir-ecommerce-summary-coupons-card-icon" }, [
              createBaseVNode("svg", {
                width: "80",
                height: "80",
                viewBox: "0 0 80 80",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg"
              }, [
                createBaseVNode("circle", {
                  cx: "40",
                  cy: "40",
                  r: "40",
                  fill: "#FFEBEE"
                }),
                createBaseVNode("path", {
                  d: "M25 36.6667H55M31.6667 25V28.3333M48.3333 25V28.3333M30.3333 55H49.6667C51.5335 55 52.467 55 53.18 54.6367C53.8072 54.3172 54.3172 53.8072 54.6367 53.18C55 52.467 55 51.5335 55 49.6667V33.6667C55 31.7998 55 30.8664 54.6367 30.1534C54.3172 29.5261 53.8072 29.0162 53.18 28.6966C52.467 28.3333 51.5335 28.3333 49.6667 28.3333H30.3333C28.4665 28.3333 27.5331 28.3333 26.82 28.6966C26.1928 29.0162 25.6829 29.5261 25.3633 30.1534C25 30.8664 25 31.7998 25 33.6667V49.6667C25 51.5335 25 52.467 25.3633 53.18C25.6829 53.8072 26.1928 54.3172 26.82 54.6367C27.5331 55 28.4665 55 30.3333 55Z",
                  stroke: "#EA4E64",
                  "stroke-width": "3",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                })
              ])
            ], -1)),
            createBaseVNode("div", _hoisted_26, [
              createBaseVNode("p", {
                class: "monsterinsights-yir-ecommerce-summary-coupons-card-title",
                textContent: toDisplayString(unref(text_least_visited_month))
              }, null, 8, _hoisted_27),
              createBaseVNode("p", _hoisted_28, toDisplayString(unref(monthName)(__props.performance.monthly_impressions_extremes.min.month)), 1)
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_29, [
          createBaseVNode("h3", {
            textContent: toDisplayString(unref(text_top_most_clicked_keywords))
          }, null, 8, _hoisted_30),
          createBaseVNode("div", _hoisted_31, [
            createBaseVNode("div", _hoisted_32, [
              createBaseVNode("div", {
                class: "monsterinsights-yir-big-table-column monsterinsights-yir-big-table-first-column",
                textContent: toDisplayString(unref(text_top_key_words))
              }, null, 8, _hoisted_33),
              createBaseVNode("div", {
                class: "monsterinsights-yir-big-table-column monsterinsights-yir-big-table-last-column",
                textContent: toDisplayString(unref(text_no_of_clicks))
              }, null, 8, _hoisted_34)
            ]),
            (openBlock(true), createElementBlock(Fragment, null, renderList(__props.performance.queries, (query, index) => {
              return openBlock(), createElementBlock("div", {
                class: "monsterinsights-yir-big-table-row",
                key: index + "queries"
              }, [
                createBaseVNode("div", _hoisted_35, [
                  createBaseVNode("span", _hoisted_36, toDisplayString(index + 1) + ".", 1),
                  createBaseVNode("span", {
                    textContent: toDisplayString(query.term)
                  }, null, 8, _hoisted_37)
                ]),
                createBaseVNode("div", _hoisted_38, [
                  createBaseVNode("strong", {
                    textContent: toDisplayString(unref(commaNumber)(query.clicks))
                  }, null, 8, _hoisted_39)
                ])
              ]);
            }), 128))
          ])
        ])
      ]);
    };
  }
};
const _hoisted_1$2 = {
  class: "monsterinsights-yir-thank-you",
  "data-html2canvas-ignore": ""
};
const _hoisted_2$2 = ["textContent"];
const _hoisted_3$1 = ["textContent"];
const _hoisted_4$2 = { class: "monsterinsights-yir-write-review" };
const _hoisted_5$2 = { class: "monsterinsights-yir-content" };
const _hoisted_6$2 = ["textContent"];
const _hoisted_7$2 = ["textContent"];
const _hoisted_8$2 = ["textContent"];
const _hoisted_9$2 = { class: "monsterinsights-yir-review-button" };
const _hoisted_10$2 = ["textContent"];
const _sfc_main$2 = {
  __name: "YirThankYou",
  setup(__props) {
    const text_thank_you_section_title = __$1("Thank you for using MonsterInsights!", "google-analytics-for-wordpress");
    const text_thank_you_section_summary = __$1("We’re grateful for your continued support. If there’s anything we can do to help you grow your business, please don’t hesitate to contact our team.", "google-analytics-for-wordpress");
    const text_review_kicker = __$1("Has MonsterInsights helped you this year?", "google-analytics-for-wordpress");
    const text_review_heading = __$1("We’d love to hear about your experience", "google-analytics-for-wordpress");
    const text_review_text = __$1("A short review helps other site owners find us, and it tells our team what’s working.", "google-analytics-for-wordpress");
    const text_leave_a_review = __$1("Leave a Review", "google-analytics-for-wordpress");
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", _hoisted_1$2, [
        createBaseVNode("h2", {
          class: "monsterinsights-yir-thankyou-title",
          textContent: toDisplayString(unref(text_thank_you_section_title))
        }, null, 8, _hoisted_2$2),
        createBaseVNode("h3", {
          class: "monsterinsights-yir-thankyou-summary",
          textContent: toDisplayString(unref(text_thank_you_section_summary))
        }, null, 8, _hoisted_3$1),
        createBaseVNode("div", _hoisted_4$2, [
          createBaseVNode("div", _hoisted_5$2, [
            createBaseVNode("span", {
              textContent: toDisplayString(unref(text_review_kicker))
            }, null, 8, _hoisted_6$2),
            createBaseVNode("h3", {
              textContent: toDisplayString(unref(text_review_heading))
            }, null, 8, _hoisted_7$2),
            createBaseVNode("p", {
              textContent: toDisplayString(unref(text_review_text))
            }, null, 8, _hoisted_8$2)
          ]),
          _cache[0] || (_cache[0] = createStaticVNode('<div class="monsterinsights-yir-rating"><ul class="monsterinsights-yir-five-star"><li class="monsterinsights-yir-five-star-icon"></li><li class="monsterinsights-yir-five-star-icon"></li><li class="monsterinsights-yir-five-star-icon"></li><li class="monsterinsights-yir-five-star-icon"></li><li class="monsterinsights-yir-five-star-icon"></li></ul></div>', 1)),
          createBaseVNode("div", _hoisted_9$2, [
            createBaseVNode("a", {
              href: "https://wordpress.org/support/plugin/google-analytics-for-wordpress/reviews/",
              target: "_blank",
              rel: "noopener noreferrer",
              textContent: toDisplayString(unref(text_leave_a_review))
            }, null, 8, _hoisted_10$2)
          ])
        ])
      ]);
    };
  }
};
const _hoisted_1$1 = {
  class: "monsterinsights-yir-footer-section",
  "data-html2canvas-ignore": ""
};
const _hoisted_2$1 = { class: "monsterinsights-yir-year-in-review-plugins-block" };
const _hoisted_3 = ["textContent"];
const _hoisted_4$1 = ["textContent"];
const _hoisted_5$1 = { class: "monsterinsights-yir-plugins" };
const _hoisted_6$1 = { class: "monsterinsights-yir-plugin-card-body" };
const _hoisted_7$1 = ["src"];
const _hoisted_8$1 = ["textContent"];
const _hoisted_9$1 = ["textContent"];
const _hoisted_10$1 = { class: "monsterinsights-yir-plugin-card-footer" };
const _hoisted_11$1 = ["href", "textContent"];
const _hoisted_12$1 = { class: "monsterinsights-yir-footer" };
const _hoisted_13 = ["href"];
const _hoisted_14 = ["src", "alt"];
const _sfc_main$1 = {
  __name: "YirFooter",
  props: {
    /** For the links' utm_campaign. */
    reportYear: { type: Number, required: true }
  },
  setup(__props) {
    const props = __props;
    const text_plugins_section_title = __$1("Did you know over 10 million websites use our plugins?", "google-analytics-for-wordpress");
    const text_plugins_section_subtitle = __$1(
      "MonsterInsights is just one of the tools our team builds to help site owners grow. Here are the six we think are most relevant for you right now, from AI site management and SEO to forms, digital sales and visitor feedback.",
      "google-analytics-for-wordpress"
    );
    const text_visit_website = __$1("Visit Website", "google-analytics-for-wordpress");
    const PARTNER_DETAILS = {
      wpvibe: {
        name: "WPVibe",
        icon: wpvibeIcon,
        framed: true,
        description: __$1("Manage your WordPress site from Claude or ChatGPT. Free to start.", "google-analytics-for-wordpress")
      },
      optinmonster: {
        name: "OptinMonster",
        icon: optinmonsterIcon,
        description: __$1(
          "Turn visitors into subscribers and sales with high-converting popups and forms.",
          "google-analytics-for-wordpress"
        )
      },
      aioseo: {
        name: "AIOSEO",
        icon: aioseoIcon,
        description: __$1(
          "The complete WordPress SEO toolkit to help your site rank higher in search.",
          "google-analytics-for-wordpress"
        )
      },
      wpforms: {
        name: "WPForms",
        icon: wpformsIcon,
        description: __$1(
          "Build contact, payment and survey forms in minutes with drag and drop.",
          "google-analytics-for-wordpress"
        )
      },
      edd: {
        name: "Easy Digital Downloads",
        icon: eddIcon,
        description: __$1(
          "Sell digital downloads, software and subscriptions from your WordPress site.",
          "google-analytics-for-wordpress"
        )
      },
      userfeedback: {
        name: "UserFeedback",
        icon: userfeedbackIcon,
        description: __$1(
          "Collect surveys and feedback from visitors to learn what they really want.",
          "google-analytics-for-wordpress"
        )
      }
    };
    const partners = YIR_PARTNER_LINKS.map((partner) => ({
      ...partner,
      ...PARTNER_DETAILS[partner.slug],
      href: yirPromoUrl(partner.url, `featured-${partner.slug}`, props.reportYear)
    }));
    const brandName = "MonsterInsights";
    const link = getUrl("logo", "header", "https://www.monsterinsights.com/");
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createBaseVNode("section", _hoisted_2$1, [
          createBaseVNode("h2", {
            class: "monsterinsights-yir-plugins-section-title",
            textContent: toDisplayString(unref(text_plugins_section_title))
          }, null, 8, _hoisted_3),
          createBaseVNode("p", {
            class: "monsterinsights-yir-plugins-section-subtitle",
            textContent: toDisplayString(unref(text_plugins_section_subtitle))
          }, null, 8, _hoisted_4$1),
          createBaseVNode("div", _hoisted_5$1, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(partners), (partner) => {
              return openBlock(), createElementBlock("div", {
                key: partner.slug,
                class: "monsterinsights-yir-plugin-card"
              }, [
                createBaseVNode("div", _hoisted_6$1, [
                  createBaseVNode("img", {
                    class: normalizeClass(["monsterinsights-yir-plugin-card-icon", { "monsterinsights-yir-plugin-card-icon--framed": partner.framed }]),
                    src: partner.icon,
                    alt: ""
                  }, null, 10, _hoisted_7$1),
                  createBaseVNode("div", null, [
                    createBaseVNode("h3", {
                      class: "monsterinsights-yir-plugin-card-title",
                      textContent: toDisplayString(partner.name)
                    }, null, 8, _hoisted_8$1),
                    createBaseVNode("p", {
                      class: "monsterinsights-yir-plugin-card-description",
                      textContent: toDisplayString(partner.description)
                    }, null, 8, _hoisted_9$1)
                  ])
                ]),
                createBaseVNode("div", _hoisted_10$1, [
                  createBaseVNode("a", {
                    class: "monsterinsights-yir-plugin-card-button",
                    href: partner.href,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    textContent: toDisplayString(unref(text_visit_website))
                  }, null, 8, _hoisted_11$1)
                ])
              ]);
            }), 128))
          ])
        ]),
        createBaseVNode("div", _hoisted_12$1, [
          createBaseVNode("a", {
            href: unref(link),
            target: "_blank",
            rel: "noopener"
          }, [
            createBaseVNode("img", {
              src: unref(logo$1),
              alt: unref(brandName)
            }, null, 8, _hoisted_14)
          ], 8, _hoisted_13)
        ])
      ]);
    };
  }
};
const _hoisted_1 = {
  key: 0,
  class: "monsterinsights-yir-loading"
};
const _hoisted_2 = {
  key: 1,
  class: "monsterinsights-yir-top-header monsterinsights-yir-report-calculating"
};
const _hoisted_4 = ["textContent"];
const _hoisted_5 = { key: 2 };
const _hoisted_6 = {
  key: 0,
  class: "monsterinsights-yir-pdf-section"
};
const _hoisted_7 = {
  class: "monsterinsights-logo-area",
  "data-html2canvas-class": "display-flex-important"
};
const _hoisted_8 = ["href"];
const _hoisted_9 = ["src", "alt"];
const _hoisted_10 = {
  class: "monsterinsights-yir-section-padding",
  "data-html2canvas-class": "monsterinsights-yir-pdf-flush-top"
};
const _hoisted_11 = { key: 1 };
const _hoisted_12 = {
  class: "monsterinsights-yir-section-padding monsterinsights-yir-end-promo-section",
  "data-html2canvas-ignore": ""
};
const _sfc_main = {
  __name: "YearInReviewReport",
  setup(__props) {
    const pdfLogo = logo2x;
    const productName = "MonsterInsights";
    const isProBuild = isPro();
    const config = getMiGlobal("yearinreview", {}) || {};
    const reportYear = Number(config.report_year) || (/* @__PURE__ */ new Date()).getFullYear() - 1;
    const range = getReportRange(reportYear);
    const rangeLabel = sprintf(
      // Translators: %1$s and %2$s are both the report year.
      __$1("January 1, %1$s - December 31, %2$s", "google-analytics-for-wordpress"),
      reportYear,
      reportYear
    );
    const logoLink = getUrl("logo", "header", "https://www.monsterinsights.com/");
    const endPromoHref = yirPromoUrl(MEASURESCALE_URL, "end-promo", reportYear);
    const text_end_promo_heading = __$1("Go beyond the report with MeasureScale.", "google-analytics-for-wordpress");
    const text_end_promo_body = __$1(
      "MonsterInsights shows you what happened on your site. MeasureScale connects your Google Analytics and Search Console data to Claude or ChatGPT, so you can ask why it happened and what to do next, with answers built on your real numbers.",
      "google-analytics-for-wordpress"
    );
    const text_end_promo_button = __$1("Try MeasureScale free", "google-analytics-for-wordpress");
    const text_loading = __$1("Loading your Year in Review…", "google-analytics-for-wordpress");
    __$1("Still Calculating...", "google-analytics-for-wordpress");
    const text_back_to_overview_report = __$1("Back to Overview Report", "google-analytics-for-wordpress");
    const text_still_calculating = sprintf(
      // Translators: %s is the report year.
      __$1(
        "Your %s Year in Review is still calculating. Please check back later to see how your website performed last year.",
        "google-analytics-for-wordpress"
      ),
      reportYear
    );
    const { rawData, loading, error } = useReport({
      fetch: () => fetchYearInReviewData({
        range,
        includeEcommerce: isProBuild,
        includeForms: isProBuild,
        includeSearchConsole: isProBuild
      }),
      // Never sample data: the 2025 page had none, and the tab is hidden when not connected.
      sampleWhen: () => false,
      guard: () => !!range
    });
    const report = computed(() => {
      const data = rawData.value;
      if (!range || !data?.base) {
        return null;
      }
      const base = parseBase(data.base, range, window.location.origin);
      if (!(base.info.users.value > 0)) {
        return null;
      }
      return {
        ...base,
        ecommerce: data.ecommerce ? parseEcommerce(data.ecommerce, range) : null,
        forms: data.forms ? parseForms(data.forms, range) : null,
        performance: data.searchConsole ? parseSearchConsole(data.searchConsole, range) : null
      };
    });
    const statusMessage = computed(() => error.value || text_still_calculating);
    const showPdfExport = isProBuild;
    return (_ctx, _cache) => {
      const _component_router_link = resolveComponent("router-link");
      return openBlock(), createElementBlock("main", {
        class: normalizeClass(["monsterinsights-report-year-in-review monsterinsights-report-row", { "monsterinsights-yir-report-calculating-row": !report.value }])
      }, [
        unref(loading) ? (openBlock(), createElementBlock("div", _hoisted_1, [
          createVNode(LoadingSpinnerInline, { text: unref(text_loading) }, null, 8, ["text"])
        ])) : !report.value ? (openBlock(), createElementBlock("div", _hoisted_2, [
          createCommentVNode("", true),
          createBaseVNode("p", {
            class: "monsterinsights-yir-summary",
            textContent: toDisplayString(statusMessage.value)
          }, null, 8, _hoisted_4),
          createVNode(_component_router_link, {
            class: "monsterinsights-navigation-tab-link",
            to: "/",
            textContent: toDisplayString(unref(text_back_to_overview_report))
          }, null, 8, ["textContent"])
        ])) : (openBlock(), createElementBlock("div", _hoisted_5, [
          unref(showPdfExport) ? (openBlock(), createElementBlock("div", _hoisted_6, [
            createVNode(_sfc_main$e, { "report-year": unref(reportYear) }, null, 8, ["report-year"])
          ])) : createCommentVNode("", true),
          createBaseVNode("div", _hoisted_7, [
            createBaseVNode("a", {
              href: unref(logoLink),
              target: "_blank",
              rel: "noopener"
            }, [
              createBaseVNode("img", {
                src: unref(pdfLogo),
                alt: unref(productName)
              }, null, 8, _hoisted_9)
            ], 8, _hoisted_8)
          ]),
          createVNode(_sfc_main$d),
          createBaseVNode("div", _hoisted_10, [
            createVNode(_sfc_main$c, { report: report.value }, null, 8, ["report"]),
            createVNode(_sfc_main$9, {
              report: report.value,
              "range-label": unref(rangeLabel),
              "report-year": unref(reportYear)
            }, null, 8, ["report", "range-label", "report-year"]),
            createVNode(_sfc_main$8, { report: report.value }, null, 8, ["report"])
          ]),
          createVNode(_sfc_main$7, { report: report.value }, null, 8, ["report"]),
          createVNode(_sfc_main$6, { report: report.value }, null, 8, ["report"]),
          unref(isProBuild) ? (openBlock(), createElementBlock("div", _hoisted_11, [
            report.value.ecommerce ? (openBlock(), createBlock(_sfc_main$5, {
              key: 0,
              ecommerce: report.value.ecommerce,
              "range-label": unref(rangeLabel)
            }, null, 8, ["ecommerce", "range-label"])) : createCommentVNode("", true),
            report.value.forms ? (openBlock(), createBlock(_sfc_main$4, {
              key: 1,
              forms: report.value.forms,
              "range-label": unref(rangeLabel)
            }, null, 8, ["forms", "range-label"])) : createCommentVNode("", true),
            report.value.performance ? (openBlock(), createBlock(_sfc_main$3, {
              key: 2,
              performance: report.value.performance,
              "range-label": unref(rangeLabel)
            }, null, 8, ["performance", "range-label"])) : createCommentVNode("", true)
          ])) : createCommentVNode("", true),
          createBaseVNode("div", _hoisted_12, [
            createVNode(YirMeasureScalePromo, {
              variant: "end",
              heading: unref(text_end_promo_heading),
              body: unref(text_end_promo_body),
              "button-text": unref(text_end_promo_button),
              href: unref(endPromoHref)
            }, null, 8, ["heading", "body", "button-text", "href"])
          ]),
          createVNode(_sfc_main$2),
          createVNode(_sfc_main$1, { "report-year": unref(reportYear) }, null, 8, ["report-year"])
        ]))
      ], 2);
    };
  }
};
const YearInReviewReport = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-312f62a6"]]);
export {
  YearInReviewReport as default
};
