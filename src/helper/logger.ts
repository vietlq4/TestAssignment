export enum LogLevel {
  DEBUG = 'debug',
  INFO = 'info',
  WARN = 'warn',
  ERROR = 'error'
}

export class Logger {
  private static instance: Logger;
  private logLevel: LogLevel;

  private constructor() {
    this.logLevel = LogLevel.INFO;
  }

  public static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  public setLogLevel(level: LogLevel): void {
    this.logLevel = level;
  }

  private shouldLog(level: LogLevel): boolean {
    const levels = [LogLevel.DEBUG, LogLevel.INFO, LogLevel.WARN, LogLevel.ERROR];
    return levels.indexOf(level) >= levels.indexOf(this.logLevel);
  }

  private formatMessage(level: LogLevel, message: string, context?: string): string {
    const timestamp = new Date().toISOString();
    const contextStr = context ? ` [${context}]` : '';
    const truncatedMessage = message.length > 400 ? message.substring(0, 400) + '...' : message;
    return `[${timestamp}] ${level.toUpperCase()}${contextStr}: ${truncatedMessage}`;
  }

  public debug(message: string, context?: string): void {
    if (this.shouldLog(LogLevel.DEBUG)) {
      console.log(this.formatMessage(LogLevel.DEBUG, message, context));
    }
  }

  public info(message: string, context?: string): void {
    if (this.shouldLog(LogLevel.INFO)) {
      console.log(this.formatMessage(LogLevel.INFO, message, context));
    }
  }

  public warn(message: string, context?: string): void {
    if (this.shouldLog(LogLevel.WARN)) {
      console.warn(this.formatMessage(LogLevel.WARN, message, context));
    }
  }

  public error(message: string, context?: string): void {
    if (this.shouldLog(LogLevel.ERROR)) {
      console.error(this.formatMessage(LogLevel.ERROR, message, context));
    }
  }

  public pageInfo(message: string, pageName: string): void {
    this.info(message, `PAGE:${pageName}`);
  }

  public pageDebug(message: string, pageName: string): void {
    this.debug(message, `PAGE:${pageName}`);
  }

  public pageWarn(message: string, pageName: string): void {
    this.warn(message, `PAGE:${pageName}`);
  }

  public pageError(message: string, pageName: string): void {
    this.error(message, `PAGE:${pageName}`);
  }

  public testInfo(message: string, testName: string): void {
    this.info(message, `TEST:${testName}`);
  }

  public testDebug(message: string, testName: string): void {
    this.debug(message, `TEST:${testName}`);
  }

  public testWarn(message: string, testName: string): void {
    this.warn(message, `TEST:${testName}`);
  }

  public testError(message: string, testName: string): void {
    this.error(message, `TEST:${testName}`);
  }

  public success(message: string, context?: string): void {
    this.info(`✅ ${message}`, context);
  }

  public failure(message: string, context?: string): void {
    this.error(`❌ ${message}`, context);
  }

  public warning(message: string, context?: string): void {
    this.warn(`⚠️ ${message}`, context);
  }
}

export const logger = Logger.getInstance();


