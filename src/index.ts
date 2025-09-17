import { PortScanner } from './portScanner';
import { PortKiller } from './portKiller';
import { PortManagerUI } from './ui';

class PortKillerApp {
  private portScanner: PortScanner;
  private portKiller: PortKiller;
  private ui: PortManagerUI;
  private allPorts: any[] = [];

  constructor() {
    this.portScanner = new PortScanner();
    this.portKiller = new PortKiller();
    this.ui = new PortManagerUI();
  }

  /**
   * Main application loop
   */
  async run(): Promise<void> {
    this.ui.displayWelcome();

    while (true) {
      this.ui.displayMainMenu();
      const choice = this.getMenuChoice();

      try {
        switch (choice) {
          case 1:
            await this.listAllPorts();
            break;
          case 2:
            await this.searchPortsByNumber();
            break;
          case 3:
            await this.searchPortsByProcess();
            break;
          case 4:
            await this.killProcessByPort();
            break;
          case 5:
            await this.killProcessByPid();
            break;
          case 6:
            await this.killMultipleProcesses();
            break;
          case 7:
            this.ui.displayHelp();
            break;
          case 8:
            console.log('Goodbye!');
            return;
          default:
            this.ui.displayError('Invalid choice. Please try again.');
        }
      } catch (error) {
        this.ui.displayError(`An error occurred: ${error}`);
      }

      if (choice !== 8) {
        this.ui.waitForEnter();
        this.ui.clearScreen();
      }
    }
  }

  /**
   * Get user menu choice
   */
  private getMenuChoice(): number {
    const choice = this.ui.getMenuChoice();
    return choice;
  }

  /**
   * List all open ports
   */
  private async listAllPorts(): Promise<void> {
    this.ui.displayInfo('Scanning for open ports...');
    
    try {
      this.allPorts = await this.portScanner.getOpenPorts();
      this.ui.displayPorts(this.allPorts);
    } catch (error) {
      this.ui.displayError(`Failed to scan ports: ${error}`);
    }
  }

  /**
   * Search ports by number
   */
  private async searchPortsByNumber(): Promise<void> {
    const portNumber = this.ui.getPortNumber();
    
    try {
      if (this.allPorts.length === 0) {
        this.ui.displayInfo('Scanning for open ports...');
        this.allPorts = await this.portScanner.getOpenPorts();
      }
      
      const filteredPorts = this.portScanner.filterPortsByNumber(this.allPorts, portNumber);
      this.ui.displayPorts(filteredPorts);
    } catch (error) {
      this.ui.displayError(`Failed to search ports: ${error}`);
    }
  }

  /**
   * Search ports by process name
   */
  private async searchPortsByProcess(): Promise<void> {
    const processName = this.ui.getProcessName();
    
    try {
      if (this.allPorts.length === 0) {
        this.ui.displayInfo('Scanning for open ports...');
        this.allPorts = await this.portScanner.getOpenPorts();
      }
      
      const filteredPorts = this.portScanner.filterPortsByProcess(this.allPorts, processName);
      this.ui.displayPorts(filteredPorts);
    } catch (error) {
      this.ui.displayError(`Failed to search ports: ${error}`);
    }
  }

  /**
   * Kill process by port number
   */
  private async killProcessByPort(): Promise<void> {
    const portNumber = this.ui.getPortNumber();
    
    if (!this.ui.confirmAction(`Are you sure you want to kill the process using port ${portNumber}?`)) {
      this.ui.displayInfo('Operation cancelled.');
      return;
    }

    try {
      const success = await this.portKiller.killProcessByPort(portNumber);
      if (success) {
        this.ui.displaySuccess(`Successfully killed process using port ${portNumber}`);
      } else {
        this.ui.displayError(`Failed to kill process using port ${portNumber}`);
      }
    } catch (error) {
      this.ui.displayError(`Failed to kill process: ${error}`);
    }
  }

  /**
   * Kill process by PID
   */
  private async killProcessByPid(): Promise<void> {
    const pid = this.ui.getPid();
    
    if (!this.ui.confirmAction(`Are you sure you want to kill process ${pid}?`)) {
      this.ui.displayInfo('Operation cancelled.');
      return;
    }

    try {
      const success = await this.portKiller.killProcessByPid(pid);
      if (success) {
        this.ui.displaySuccess(`Successfully killed process ${pid}`);
      } else {
        this.ui.displayError(`Failed to kill process ${pid}`);
      }
    } catch (error) {
      this.ui.displayError(`Failed to kill process: ${error}`);
    }
  }

  /**
   * Kill multiple processes
   */
  private async killMultipleProcesses(): Promise<void> {
    console.log('\n--- Kill Multiple Processes ---');
    console.log('1. Kill by PIDs');
    console.log('2. Kill by port numbers');
    console.log('3. Back to main menu');
    
    const choice = this.ui.getMenuChoice();
    
    switch (choice) {
      case 1:
        await this.killByPids();
        break;
      case 2:
        await this.killByPorts();
        break;
      case 3:
        return;
      default:
        this.ui.displayError('Invalid choice.');
    }
  }

  /**
   * Kill processes by PIDs
   */
  private async killByPids(): Promise<void> {
    const pids = this.ui.getMultiplePids();
    
    if (pids.length === 0) {
      this.ui.displayError('No valid PIDs provided.');
      return;
    }

    if (!this.ui.confirmAction(`Are you sure you want to kill processes with PIDs: ${pids.join(', ')}?`)) {
      this.ui.displayInfo('Operation cancelled.');
      return;
    }

    try {
      const result = await this.portKiller.killMultipleProcesses(pids);
      
      if (result.success.length > 0) {
        this.ui.displaySuccess(`Successfully killed processes: ${result.success.join(', ')}`);
      }
      
      if (result.failed.length > 0) {
        this.ui.displayError(`Failed to kill processes: ${result.failed.join(', ')}`);
      }
    } catch (error) {
      this.ui.displayError(`Failed to kill processes: ${error}`);
    }
  }

  /**
   * Kill processes by port numbers
   */
  private async killByPorts(): Promise<void> {
    const ports = this.ui.getMultiplePorts();
    
    if (ports.length === 0) {
      this.ui.displayError('No valid port numbers provided.');
      return;
    }

    if (!this.ui.confirmAction(`Are you sure you want to kill processes using ports: ${ports.join(', ')}?`)) {
      this.ui.displayInfo('Operation cancelled.');
      return;
    }

    try {
      const result = await this.portKiller.killProcessesByPorts(ports);
      
      if (result.success.length > 0) {
        this.ui.displaySuccess(`Successfully killed processes using ports: ${result.success.join(', ')}`);
      }
      
      if (result.failed.length > 0) {
        this.ui.displayError(`Failed to kill processes using ports: ${result.failed.join(', ')}`);
      }
    } catch (error) {
      this.ui.displayError(`Failed to kill processes: ${error}`);
    }
  }
}

// Start the application
const app = new PortKillerApp();
app.run().catch(error => {
  console.error('Application error:', error);
  process.exit(1);
});
