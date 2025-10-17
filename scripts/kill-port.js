#!/usr/bin/env node

import { execSync } from 'child_process';
import fs from 'fs';

// Common ports used by this application
const COMMON_PORTS = [5000, 5001, 5002, 3000, 8080];

function killProcessOnPort(port) {
  try {
    // Find process ID using lsof (works on macOS/Linux)
    const pid = execSync(`lsof -ti:${port}`, { encoding: 'utf8' }).trim();
    
    if (pid) {
      console.log(`🔍 Found process ${pid} on port ${port}`);
      
      // Kill the process
      execSync(`kill -9 ${pid}`);
      console.log(`✅ Killed process ${pid} on port ${port}`);
      return true;
    } else {
      console.log(`ℹ️  No process found on port ${port}`);
      return false;
    }
  } catch (error) {
    // lsof returns non-zero exit code when no process found
    if (error.status === 1) {
      console.log(`ℹ️  No process found on port ${port}`);
      return false;
    } else {
      console.error(`❌ Error checking port ${port}:`, error.message);
      return false;
    }
  }
}

function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log('🔧 SJ Media Collective - Port Cleanup Tool');
    console.log('');
    console.log('Usage:');
    console.log('  npm run kill-port              # Kill processes on common ports');
    console.log('  npm run kill-port 5000         # Kill process on specific port');
    console.log('  npm run kill-port 5000 3000    # Kill processes on multiple ports');
    console.log('');
    console.log('Common ports: ' + COMMON_PORTS.join(', '));
    console.log('');
    
    // Kill processes on common ports
    console.log('🔍 Checking common ports...');
    let killedAny = false;
    
    for (const port of COMMON_PORTS) {
      if (killProcessOnPort(port)) {
        killedAny = true;
      }
    }
    
    if (!killedAny) {
      console.log('✅ All common ports are free!');
    }
    
  } else {
    // Kill processes on specified ports
    console.log('🔍 Checking specified ports...');
    let killedAny = false;
    
    for (const portStr of args) {
      const port = parseInt(portStr, 10);
      
      if (isNaN(port) || port < 1 || port > 65535) {
        console.error(`❌ Invalid port: ${portStr}`);
        continue;
      }
      
      if (killProcessOnPort(port)) {
        killedAny = true;
      }
    }
    
    if (!killedAny) {
      console.log('✅ All specified ports are free!');
    }
  }
  
  console.log('');
  console.log('💡 You can now run: npm run dev');
}

main();
