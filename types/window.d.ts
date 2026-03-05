// eslint-disable-next-line import/unambiguous
interface Window {
  require?: {
    (dependencies: string[], callback: (...args: any[]) => void): void;
    [key: string]: any;
  };
  Monitor?: {
    default: {
      trackBehavior: (params: MonitorParams) => void;
    };
  };
}
