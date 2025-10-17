#!/usr/bin/env node

import { execSync } from 'child_process';
import fs from 'fs';

function runCommand(command, description) {
  try {
    console.log(`🧹 ${description}...`);
    const result = execSync(command, { encoding: 'utf8', stdio: 'pipe' });
    console.log(`✅ ${description} completed`);
    return result;
  } catch (error) {
    console.log(`⚠️  ${description} failed: ${error.message}`);
    return null;
  }
}

function cleanupDisk() {
  console.log('🚀 SJ Media Collective - Disk Cleanup Tool');
  console.log('==========================================');
  console.log('');
  
  // Check current disk usage
  console.log('📊 Current disk usage:');
  runCommand('df -h /', 'Checking disk usage');
  console.log('');
  
  // Clean npm cache
  runCommand('npm cache clean --force', 'Cleaning npm cache');
  
  // Clean Node.js cache
  const nodeCacheDir = `${process.env.HOME}/.npm/_cacache`;
  if (fs.existsSync(nodeCacheDir)) {
    console.log('🧹 Cleaning Node.js cache...');
    try {
      fs.rmSync(nodeCacheDir, { recursive: true, force: true });
      console.log('✅ Node.js cache cleaned');
    } catch (error) {
      console.log(`⚠️  Node.js cache cleanup failed: ${error.message}`);
    }
  }
  
  // Clean system caches (macOS)
  const cacheDirs = [
    `${process.env.HOME}/Library/Caches/com.apple.dt.Xcode`,
    `${process.env.HOME}/Library/Caches/Homebrew`,
    `${process.env.HOME}/Library/Caches/Google/Chrome`,
    `${process.env.HOME}/Library/Caches/com.microsoft.VSCode`
  ];
  
  cacheDirs.forEach(cacheDir => {
    if (fs.existsSync(cacheDir)) {
      console.log(`🧹 Cleaning ${path.basename(cacheDir)} cache...`);
      try {
        fs.rmSync(cacheDir, { recursive: true, force: true });
        console.log(`✅ ${path.basename(cacheDir)} cache cleaned`);
      } catch (error) {
        console.log(`⚠️  ${path.basename(cacheDir)} cache cleanup failed`);
      }
    }
  });
  
  // Clean iOS Simulators
  runCommand('xcrun simctl delete unavailable', 'Cleaning unavailable iOS simulators');
  
  // Check largest directories
  console.log('');
  console.log('📊 Largest directories in your home folder:');
  runCommand('du -sh ~/* 2>/dev/null | sort -hr | head -10', 'Checking large directories');
  
  console.log('');
  console.log('🎉 Cleanup completed!');
  console.log('');
  console.log('💡 Additional manual cleanup suggestions:');
  console.log('   • Check Downloads folder: du -sh ~/Downloads');
  console.log('   • Empty Trash: rm -rf ~/.Trash/*');
  console.log('   • Check for large files: find ~ -type f -size +1G -exec ls -lh {} \\; 2>/dev/null');
  console.log('   • Clean old node_modules: find ~ -name "node_modules" -type d -exec du -sh {} \\; | sort -hr');
}

// Import path for basename
import path from 'path';

cleanupDisk();
