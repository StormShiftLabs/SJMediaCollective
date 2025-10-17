#!/usr/bin/env node

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

// Build configuration
const MAX_RETRIES = 3;
const RETRY_DELAY = 5000; // 5 seconds

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function cleanDist() {
  const distPath = './dist';
  if (fs.existsSync(distPath)) {
    console.log('🧹 Cleaning dist folder...');
    fs.rmSync(distPath, { recursive: true, force: true });
  }
}

function buildWithRetry() {
  let attempt = 1;
  
  while (attempt <= MAX_RETRIES) {
    try {
      console.log(`🔨 Build attempt ${attempt}/${MAX_RETRIES}...`);
      
      // Clean dist folder before each attempt
      cleanDist();
      
      // Run the build command
      execSync('npm run build:client', { 
        stdio: 'inherit',
        timeout: 600000, // 10 minutes timeout
        env: { 
          ...process.env,
          NODE_OPTIONS: '--max-old-space-size=8192'
        }
      });
      
      console.log('✅ Build completed successfully!');
      return true;
      
    } catch (error) {
      console.log(`❌ Build attempt ${attempt} failed:`, error.message);
      
      if (attempt === MAX_RETRIES) {
        console.log('💥 All build attempts failed.');
        console.log('💡 Try these solutions:');
        console.log('   1. Check disk space: df -h');
        console.log('   2. Free up memory: Close other applications');
        console.log('   3. Try building client only: npm run build:client');
        console.log('   4. Check for corrupted files in client/public/assets/');
        return false;
      }
      
      console.log(`⏳ Waiting ${RETRY_DELAY/1000}s before retry...`);
      sleep(RETRY_DELAY);
      attempt++;
    }
  }
  
  return false;
}

// Main execution
console.log('🚀 SJ Media Collective - Build with Retry');
console.log('==========================================');

if (buildWithRetry()) {
  console.log('');
  console.log('🎉 Build successful! You can now:');
  console.log('   • Test locally: python3 serve_spa.py 8000 dist/public');
  console.log('   • Deploy to production');
} else {
  process.exit(1);
}
