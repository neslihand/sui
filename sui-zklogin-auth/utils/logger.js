const getTimestamp = () => new Date().toISOString();

export const logger = {
  info: (message, meta = {}) => {
    console.log(`[${getTimestamp()}] INFO: ${message}`, meta);
  },
  error: (message, error = null) => {
    console.error(`[${getTimestamp()}] ERROR: ${message}`, error);
  },
  warn: (message, meta = {}) => {
    console.warn(`[${getTimestamp()}] WARN: ${message}`, meta);
  }
};