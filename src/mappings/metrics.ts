import { NormalizedVisit } from "../types";

interface ProviderMetric {
  providerId: string;
  totalVisits: number;
  totalRevenue: number;
  averageRevenuePerVisits: number;
}

export function computeProviderMetrics(
  visits: NormalizedVisit[]
): ProviderMetric[] {
  let providerMetricMap = new Map<string, ProviderMetric>();

  for (const visit of visits) {
    if (!providerMetricMap.has(visit.providerID)) {
      let emptyMetric: ProviderMetric = {
        providerId: visit.providerID,
        totalVisits: 0,
        totalRevenue: 0,
        averageRevenuePerVisits: 0,
      };
      providerMetricMap.set(visit.providerID, emptyMetric);
    }
    let metric = providerMetricMap.get(visit.providerID) as ProviderMetric;
    metric.totalVisits += visit.visits;
    metric.totalRevenue += visit.revenue;
  }

  let metricsArr = Array.from(providerMetricMap.values());

  for (let metric of metricsArr) {
    metric.averageRevenuePerVisits = metric.totalRevenue / metric.totalVisits;
  }

  return metricsArr;
}
