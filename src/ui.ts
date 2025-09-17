import * as readline from 'readline-sync';
import { PortInfo } from './types';

export class PortManagerUI {
  /**
   * Display welcome message
   */
  displayWelcome(): void {
    console.log('\n=== Port Killer - Windows Port Manager ===');
    console.log('Find and kill processes using specific ports\n');
  }

  /**
   * Display main menu
   */
  displayMainMenu(): void {
    console.log('\n--- Main Menu ---');
    console.log('1. List all open ports');
    console.log('2. Search ports by number');
    console.log('3. Search ports by process name');
    console.log('4. Kill process by port number');
    console.log('5. Kill process by PID');
    console.log('6. Kill multiple processes');
    console.log('7. Help');
    console.log('8. Exit');
    console.log('------------------\n');
  }

  /**
   * Display ports in a formatted table
   */
  displayPorts(ports: PortInfo[]): void {
    if (ports.length === 0) {
      console.log('No ports found.\n');
      return;
    }

    console.log('\n--- Open Ports ---');
    console.log('Protocol | Local Address    | Foreign Address | State    | PID  | Process Name');
    console.log('---------|------------------|-----------------|----------|------|-------------');

    ports.forEach(port => {
      const protocol = port.protocol.padEnd(8);
      const localAddr = port.localAddress.padEnd(16);
      const foreignAddr = port.foreignAddress.padEnd(15);
      const state = port.state.padEnd(8);
      const pid = port.pid.toString().padEnd(4);
      const processName = (port.processName || 'Unknown').padEnd(20);

      console.log(`${protocol} | ${localAddr} | ${foreignAddr} | ${state} | ${pid} | ${processName}`);
    });

    console.log(`\nTotal ports found: ${ports.length}\n`);
  }

  /**
   * Get user input for port number
   */
  getPortNumber(): number {
    const input = readline.question('Enter port number: ');
    const port = parseInt(input);
    
    if (isNaN(port) || port < 1 || port > 65535) {
      console.log('Invalid port number. Please enter a number between 1 and 65535.');
      return this.getPortNumber();
    }
    
    return port;
  }

  /**
   * Get user input for process name
   */
  getProcessName(): string {
    return readline.question('Enter process name (partial match): ');
  }

  /**
   * Get user input for PID
   */
  getPid(): number {
    const input = readline.question('Enter PID: ');
    const pid = parseInt(input);
    
    if (isNaN(pid) || pid < 1) {
      console.log('Invalid PID. Please enter a positive number.');
      return this.getPid();
    }
    
    return pid;
  }

  /**
   * Get user input for multiple PIDs
   */
  getMultiplePids(): number[] {
    const input = readline.question('Enter PIDs (comma-separated): ');
    const pids = input.split(',').map(p => parseInt(p.trim()));
    
    const validPids = pids.filter(pid => !isNaN(pid) && pid > 0);
    
    if (validPids.length === 0) {
      console.log('No valid PIDs entered.');
      return [];
    }
    
    return validPids;
  }

  /**
   * Get user input for multiple port numbers
   */
  getMultiplePorts(): number[] {
    const input = readline.question('Enter port numbers (comma-separated): ');
    const ports = input.split(',').map(p => parseInt(p.trim()));
    
    const validPorts = ports.filter(port => !isNaN(port) && port >= 1 && port <= 65535);
    
    if (validPorts.length === 0) {
      console.log('No valid port numbers entered.');
      return [];
    }
    
    return validPorts;
  }

  /**
   * Confirm action with user
   */
  confirmAction(message: string): boolean {
    const response = readline.question(`${message} (y/N): `);
    return response.toLowerCase() === 'y' || response.toLowerCase() === 'yes';
  }

  /**
   * Display success message
   */
  displaySuccess(message: string): void {
    console.log(`✅ ${message}\n`);
  }

  /**
   * Display error message
   */
  displayError(message: string): void {
    console.log(`❌ ${message}\n`);
  }

  /**
   * Display warning message
   */
  displayWarning(message: string): void {
    console.log(`⚠️  ${message}\n`);
  }

  /**
   * Display info message
   */
  displayInfo(message: string): void {
    console.log(`ℹ️  ${message}\n`);
  }

  /**
   * Wait for user to press Enter
   */
  waitForEnter(): void {
    readline.question('Press Enter to continue...');
  }

  /**
   * Clear screen (simple implementation)
   */
  clearScreen(): void {
    console.clear();
  }

  /**
   * Get user menu choice
   */
  getMenuChoice(): number {
    const input = readline.question('Enter your choice: ');
    const choice = parseInt(input);
    
    if (isNaN(choice)) {
      console.log('Invalid choice. Please enter a number.');
      return this.getMenuChoice();
    }
    
    return choice;
  }

  /**
   * Display help information
   */
  displayHelp(): void {
    console.log('\n--- Help ---');
    console.log('This tool helps you find and kill processes using specific ports on Windows.');
    console.log('• Use "List all open ports" to see all currently open ports');
    console.log('• Use "Search ports by number" to find processes using a specific port');
    console.log('• Use "Search ports by process name" to find ports used by a specific process');
    console.log('• Use "Kill process by port number" to terminate the process using a specific port');
    console.log('• Use "Kill process by PID" to terminate a process by its Process ID');
    console.log('• Use "Kill multiple processes" to terminate multiple processes at once');
    console.log('\n⚠️  Warning: Killing processes can cause data loss. Make sure you know what you\'re doing!\n');
  }
}
