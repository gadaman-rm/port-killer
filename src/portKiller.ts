import { exec } from 'child_process';
import { promisify } from 'util';
import { PortInfo } from './types';

const execAsync = promisify(exec);

export class PortKiller {
  /**
   * Kill a process by PID
   */
  async killProcessByPid(pid: number): Promise<boolean> {
    try {
      await execAsync(`taskkill /PID ${pid} /F`);
      return true;
    } catch (error) {
      console.error(`Failed to kill process ${pid}:`, error);
      return false;
    }
  }

  /**
   * Kill a process by port number
   */
  async killProcessByPort(port: number): Promise<boolean> {
    try {
      // First find the PID using the port
      const { stdout } = await execAsync(`netstat -ano | findstr :${port}`);
      const lines = stdout.split('\n');
      
      for (const line of lines) {
        const parts = line.trim().split(/\s+/);
        if (parts.length >= 5) {
          const pid = parseInt(parts[4]);
          if (pid && !isNaN(pid)) {
            return await this.killProcessByPid(pid);
          }
        }
      }
      
      console.log(`No process found using port ${port}`);
      return false;
    } catch (error) {
      console.error(`Failed to kill process on port ${port}:`, error);
      return false;
    }
  }

  /**
   * Kill multiple processes by their PIDs
   */
  async killMultipleProcesses(pids: number[]): Promise<{ success: number[], failed: number[] }> {
    const success: number[] = [];
    const failed: number[] = [];

    for (const pid of pids) {
      const result = await this.killProcessByPid(pid);
      if (result) {
        success.push(pid);
      } else {
        failed.push(pid);
      }
    }

    return { success, failed };
  }

  /**
   * Kill all processes using specific ports
   */
  async killProcessesByPorts(ports: number[]): Promise<{ success: number[], failed: number[] }> {
    const success: number[] = [];
    const failed: number[] = [];

    for (const port of ports) {
      const result = await this.killProcessByPort(port);
      if (result) {
        success.push(port);
      } else {
        failed.push(port);
      }
    }

    return { success, failed };
  }

  /**
   * Kill processes by process name
   */
  async killProcessesByName(processName: string): Promise<boolean> {
    try {
      await execAsync(`taskkill /IM "${processName}" /F`);
      return true;
    } catch (error) {
      console.error(`Failed to kill processes with name ${processName}:`, error);
      return false;
    }
  }

  /**
   * Check if a process is still running
   */
  async isProcessRunning(pid: number): Promise<boolean> {
    try {
      const { stdout } = await execAsync(`tasklist /FI "PID eq ${pid}"`);
      return stdout.includes(pid.toString());
    } catch (error) {
      return false;
    }
  }
}
