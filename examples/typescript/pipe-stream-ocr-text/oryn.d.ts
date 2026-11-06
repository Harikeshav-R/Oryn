declare global {
    const pipe: {
      readFile: (path: string) => Promise<string>;
      writeFile: (path: string, contents: string) => Promise<void>;
      removeFile: (path: string) => Promise<void>;
      get: (url: string) => Promise<any>;
      post: (url: string, body: string) => Promise<any>;
      fetch: (url: string, options?: RequestInit) => Promise<Response>;
      sendNotification: (options: { title: string; body: string }) => Promise<any>;
      loadConfig: () => Promise<Record<string, any>>;
      config: Record<string, any>;
      metadata: {
        id: string;
      };
    };
  
    interface Console {
      log: (...args: any[]) => void;
      error: (...args: any[]) => void;
    }
  
    const console: Console;
  
    namespace NodeJS {
      interface ProcessEnv {
        ORYN_DIR: string;
        ORYN_LOG_API_URL?: string;
        ORYN_SERVER_URL?: string;
      }
    }
  }
  
  export {};