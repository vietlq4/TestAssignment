import * as fs from "fs";
import * as path from "path";

export interface EnvironmentConfig {
  baseUrl: string;
  apiUrl?: string;
  timeout: number;
  headless: boolean;
  slowMo?: number;
  viewport: {
    width: number;
    height: number;
  };
  users?: Record<string, { username: string; password: string }>;
  testData?: Record<string, any>;
}

export class EnvironmentHelper {
  private static instance: EnvironmentHelper;
  private currentEnv: string;
  private envData: EnvironmentConfig = {} as EnvironmentConfig;

  private constructor() {
    this.currentEnv = this.getCurrentEnvironment();
    this.loadEnvironmentData();
  }

  private loadEnvironmentData(): void {
    const envDataPath = path.join(
      process.cwd(),
      "resource",
      "environments",
      `${this.currentEnv}.json`
    );

    try {
      if (fs.existsSync(envDataPath)) {
        const data = fs.readFileSync(envDataPath, "utf8");
        this.envData = JSON.parse(data);
      } else {
        this.envData = this.getDefaultConfig();
      }
    } catch (error) {
      console.warn(
        `Failed to load environment data for ${this.currentEnv}, using defaults: ${error}`
      );
      this.envData = this.getDefaultConfig();
    }
  }

  private getDefaultConfig(): EnvironmentConfig {
    return {
      baseUrl: process.env.BASE_URL ?? "https://opensource-demo.orangehrmlive.com",
      apiUrl: process.env.BASE_URI_API ?? "https://opensource-demo.orangehrmlive.com",
      timeout: 30000,
      headless: true,
      slowMo: 0,
      viewport: {
        width: 1280,
        height: 720,
      },
    };
  }

  public static getInstance(): EnvironmentHelper {
    if (!EnvironmentHelper.instance) {
      EnvironmentHelper.instance = new EnvironmentHelper();
    }
    return EnvironmentHelper.instance;
  }

  public getEnvironmentConfig(env?: string): EnvironmentConfig {
    if (env && env !== this.currentEnv) {
      const envDataPath = path.join(
        process.cwd(),
        "resource",
        "environments",
        `${env}.json`
      );
      try {
        if (fs.existsSync(envDataPath)) {
          const data = fs.readFileSync(envDataPath, "utf8");
          return JSON.parse(data);
        }
      } catch (error) {
        console.warn(
          `Failed to load environment data for ${env}, using current environment: ${error}`
        );
      }
    }
    return this.envData;
  }

  public getCurrentEnvironment(): string {
    return process.env.test_env || process.env.NODE_ENV || "dev";
  }

  public getBaseUrl(): string {
    return this.envData.baseUrl;
  }

  public getApiUrl(): string {
    return this.envData.apiUrl || this.envData.baseUrl;
  }

  public isHeadless(): boolean {
    return this.envData.headless;
  }

  public getTimeout(): number {
    return this.envData.timeout;
  }

  public getSlowMo(): number {
    return this.envData.slowMo || 0;
  }

  public getViewport() {
    return this.envData.viewport;
  }

  public getUserCredentials(userType: string = "admin") {
    if (this.envData.users && this.envData.users[userType]) {
      return this.envData.users[userType];
    }
    return {
      username: "Admin",
      password: "admin123",
    };
  }

  public getTestData(section: string) {
    if (this.envData.testData && this.envData.testData[section]) {
      return this.envData.testData[section];
    }
    return {};
  }
}

export const envHelper = EnvironmentHelper.getInstance();

