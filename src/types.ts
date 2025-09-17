export interface PortInfo {
  protocol: string;
  localAddress: string;
  localPort: number;
  foreignAddress: string;
  foreignPort: number;
  state: string;
  pid: number;
  processName?: string;
}

export interface ProcessInfo {
  pid: number;
  name: string;
  commandLine?: string;
}
