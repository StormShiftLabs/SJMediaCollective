#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function copyAssets() {
  console.log('📁 Copying assets...');
  
  const sourceDir = path.join(__dirname, '../client/public');
  const destDir = path.join(__dirname, '../dist/public');
  
  // Create destination directory if it doesn't exist
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }
  
  // Copy assets directory
  const assetsSource = path.join(sourceDir, 'assets');
  const assetsDest = path.join(destDir, 'assets');
  
  if (fs.existsSync(assetsSource)) {
    console.log('📸 Copying portfolio images...');
    copyDir(assetsSource, assetsDest);
  }
  
  // Copy other public files
  const publicFiles = ['favicon.png', 'favicon-32.png', 'favicon-192.png', 'favicon-512.png', 'apple-touch-icon.png', 'robots.txt', 'site.webmanifest', 'sitemap.xml'];
  
  publicFiles.forEach(file => {
    const sourceFile = path.join(sourceDir, file);
    const destFile = path.join(destDir, file);
    
    if (fs.existsSync(sourceFile)) {
      console.log(`📄 Copying ${file}...`);
      fs.copyFileSync(sourceFile, destFile);
    }
  });
  
  console.log('✅ Assets copied successfully!');
}

function copyDir(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }
  
  const entries = fs.readdirSync(src, { withFileTypes: true });
  
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      try {
        fs.copyFileSync(srcPath, destPath);
      } catch (error) {
        console.log(`⚠️  Skipped ${entry.name}: ${error.message}`);
      }
    }
  }
}

// Main execution
console.log('🚀 SJ Media Collective - Asset Copy');
console.log('====================================');

try {
  copyAssets();
  console.log('');
  console.log('🎉 Asset copy completed!');
} catch (error) {
  console.error('❌ Asset copy failed:', error.message);
  process.exit(1);
}
