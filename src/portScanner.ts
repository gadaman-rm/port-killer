import { exec } from 'child_process';
import { promisify } from 'util';
import { PortInfo, ProcessInfo } from './types';

const execAsync = promisify(exec);

export class PortScanner {
  /**
   * Get all open ports using netstat command
   */
  async getOpenPorts(): Promise<PortInfo[]> {
    try {
      const { stdout } = await execAsync('netstat -ano');
      const lines = stdout.split('\n');
      const ports: PortInfo[] = [];

      for (const line of lines) {
        const trimmedLine = line.trim();
        if (trimmedLine && !trimmedLine.startsWith('Active') && !trimmedLine.startsWith('Proto')) {
          const parts = trimmedLine.split(/\s+/);
          if (parts.length >= 5) {
            const protocol = parts[0];
            const localAddress = parts[1];
            const foreignAddress = parts[2];
            const state = parts[3];
            const pid = parseInt(parts[4]);

            if (pid && !isNaN(pid)) {
              const localPort = this.extractPort(localAddress);
              const foreignPort = this.extractPort(foreignAddress);

              if (localPort > 0) {
                ports.push({
                  protocol,
                  localAddress,
                  localPort,
                  foreignAddress,
                  foreignPort,
                  state,
                  pid
                });
              }
            }
          }
        }
      }

      // Get process names for each port
      for (const port of ports) {
        try {
          const processInfo = await this.getProcessInfo(port.pid);
          port.processName = processInfo.name;
        } catch (error) {
          port.processName = 'Unknown';
        }
      }

      return ports;
    } catch (error) {
      throw new Error(`Failed to scan ports: ${error}`);
    }
  }

  /**
   * Get process information by PID
   */
  private async getProcessInfo(pid: number): Promise<ProcessInfo> {
    try {
      const { stdout } = await execAsync(`wmic process where processid=${pid} get name,commandline /format:csv`);
      const lines = stdout.split('\n');
      
      for (const line of lines) {
        if (line.includes(pid.toString())) {
          const parts = line.split(',');
          if (parts.length >= 3) {
            return {
              pid,
              name: parts[1]?.trim() || 'Unknown',
              commandLine: parts[2]?.trim() || ''
            };
          }
        }
      }
      
      return { pid, name: 'Unknown' };
    } catch (error) {
      return { pid, name: 'Unknown' };
    }
  }

  /**
   * Extract port number from address string (e.g., "0.0.0.0:8080" -> 8080)
   */
  private extractPort(address: string): number {
    const portMatch = address.match(/:(\d+)$/);
    return portMatch ? parseInt(portMatch[1]) : 0;
  }

  /**
   * Filter ports by port number
   */
  filterPortsByNumber(ports: PortInfo[], portNumber: number): PortInfo[] {
    return ports.filter(port => port.localPort === portNumber);
  }

  /**
   * Filter ports by process name
   */
  filterPortsByProcess(ports: PortInfo[], processName: string): PortInfo[] {
    return ports.filter(port => 
      port.processName?.toLowerCase().includes(processName.toLowerCase())
    );
  }

  /**
   * Filter ports by state
   */
  filterPortsByState(ports: PortInfo[], state: string): PortInfo[] {
    return ports.filter(port => port.state.toLowerCase() === state.toLowerCase());
  }
}
