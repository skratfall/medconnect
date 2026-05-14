/**
 * utils/logger.ts
 * Sistema centralizado de logging
 */

export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3,
}

interface LogEntry {
  timestamp: string;
  level: string;
  message: string;
  data?: any;
}

class Logger {
  private logs: LogEntry[] = [];
  private level = LogLevel.INFO;

  private createEntry(level: LogLevel, message: string, data?: any): LogEntry {
    return {
      timestamp: new Date().toISOString(),
      level: LogLevel[level],
      message,
      data,
    };
  }

  debug(message: string, data?: any) {
    if (this.level <= LogLevel.DEBUG) {
      const entry = this.createEntry(LogLevel.DEBUG, message, data);
      console.debug(`[DEBUG] ${message}`, data);
      this.logs.push(entry);
    }
  }

  info(message: string, data?: any) {
    if (this.level <= LogLevel.INFO) {
      const entry = this.createEntry(LogLevel.INFO, message, data);
      console.log(`[INFO] ${message}`, data);
      this.logs.push(entry);
    }
  }

  warn(message: string, data?: any) {
    if (this.level <= LogLevel.WARN) {
      const entry = this.createEntry(LogLevel.WARN, message, data);
      console.warn(`[WARN] ${message}`, data);
      this.logs.push(entry);
    }
  }

  error(message: string, error?: any) {
    if (this.level <= LogLevel.ERROR) {
      const entry = this.createEntry(LogLevel.ERROR, message, error);
      console.error(`[ERROR] ${message}`, error);
      this.logs.push(entry);
    }
  }

  getLogs(): LogEntry[] {
    return this.logs;
  }

  clearLogs() {
    this.logs = [];
  }

  setLevel(level: LogLevel) {
    this.level = level;
  }
}

export const logger = new Logger();
