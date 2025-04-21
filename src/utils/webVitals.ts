import { Metric, onCLS, onFID, onFCP, onLCP, onTTFB } from "web-vitals";

type MetricHandler = (metric: Metric) => void;

/**
 * Sends web vitals metrics to an analytics endpoint
 */
const sendToAnalytics = ({ name, delta, id }: Metric) => {
  // Replace with your analytics provider's code
  console.log(`Web Vitals: ${name} - ${Math.round(delta)} (id: ${id})`);

  // Example of sending to an analytics endpoint
  // const url = 'https://example.com/analytics';
  // const body = JSON.stringify({ name, delta, id });
  // const blob = new Blob([body], { type: 'application/json' });
  // if (navigator.sendBeacon) {
  //   navigator.sendBeacon(url, blob);
  // } else {
  //   fetch(url, { body, method: 'POST', keepalive: true });
  // }
};

/**
 * Reports all web vitals metrics
 */
export const reportWebVitals = (onReport?: MetricHandler) => {
  const reportHandler = onReport || sendToAnalytics;
  onCLS(reportHandler);
  onFID(reportHandler);
  onFCP(reportHandler);
  onLCP(reportHandler);
  onTTFB(reportHandler);
};
