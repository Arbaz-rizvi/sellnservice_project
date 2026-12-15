export const logger = {
  info: (message: string, meta?: Record<string, unknown>) => {
    console.log(
      JSON.stringify({
        level: "INFO",
        service: "frontend",
        timestamp: new Date().toISOString(),
        message,
        ...meta,
      })
    );
  },

  error: (message: string, meta?: Record<string, unknown>) => {
    console.error(
      JSON.stringify({
        level: "ERROR",
        service: "frontend",
        timestamp: new Date().toISOString(),
        message,
        ...meta,
      })
    );
  },
};