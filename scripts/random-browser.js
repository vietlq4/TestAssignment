#!/usr/bin/env node

const { execSync } = require('child_process');
const browsers = ['chromium', 'firefox', 'webkit'];
const randomBrowser = browsers[Math.floor(Math.random() * browsers.length)];

const testEnv = process.env.test_env || 'dev';
const args = process.argv.slice(2).join(' ');

console.log(`\n🎲 Randomly selected browser: ${randomBrowser.toUpperCase()}\n`);

try {
  execSync(
    `cross-env test_env=${testEnv} npx playwright test --project=${randomBrowser} ${args}`,
    { stdio: 'inherit' }
  );
} catch (error) {
  process.exit(error.status || 1);
}

