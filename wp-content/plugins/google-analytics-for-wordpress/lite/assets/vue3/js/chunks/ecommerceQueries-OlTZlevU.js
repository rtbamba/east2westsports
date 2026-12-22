function getSpendByDayQuery() {
  return {
    id: "spend_by_day",
    dimensions: ["date"],
    metrics: ["purchaseRevenue", "transactions", "itemsPurchased"],
    orderBy: [{ field: "date", desc: false }],
    filters: {
      operator: "and",
      conditions: [{
        field: "eventName",
        type: "dimension",
        match: "exact",
        value: "refund",
        not: true
      }]
    },
    groupBy: "date",
    limit: 500
  };
}
const SPEND_BY_HOUR_QUERY = {
  id: "spend_by_hour",
  // Grouped by `[date, hour]` so the API returns date-comparison data (it only does that
  // for date-grouped queries); the view aggregates the per-date rows back to 24 hour
  // buckets. `hour` alone returned no compare data.
  dimensions: ["date", "hour"],
  metrics: ["purchaseRevenue", "transactions", "itemsPurchased"],
  orderBy: [{ field: "hour", desc: false }],
  filters: {
    operator: "and",
    conditions: [{
      field: "eventName",
      type: "dimension",
      match: "exact",
      value: "refund",
      not: true
    }]
  },
  limit: 1e3
};
function getRefundsChartQuery() {
  return {
    id: "refunds_chart",
    dimensions: ["date"],
    metrics: ["eventCount", "purchaseRevenue"],
    filters: {
      operator: "and",
      conditions: [{
        field: "eventName",
        type: "dimension",
        match: "exact",
        value: "refund"
      }]
    },
    groupBy: "date",
    limit: 200
  };
}
export {
  SPEND_BY_HOUR_QUERY as S,
  getRefundsChartQuery as a,
  getSpendByDayQuery as g
};
