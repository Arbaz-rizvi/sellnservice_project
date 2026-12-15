import client from "prom-client";

const register = new client.Registry();

client.collectDefaultMetrics({
  register,
  prefix: "nextjs_",
});

export const httpRequests = new client.Counter({
  name: "nextjs_http_requests_total",
  help: "Total HTTP Requests",
  labelNames: ["method", "route", "status"],
  registers: [register],
});

export default register; 