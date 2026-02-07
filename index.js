
function sumArray(arr) {
  return arr.reduce((a, b) => a + b, 0);
}

function cliDemo() {
  const numbers = [1, 2, 3, 4, 5];
  const sum = sumArray(numbers);
  console.log(`Numbers: ${numbers.join(', ')}`);
  console.log(`Sum: ${sum}`);
}

if (require.main === module) {
  const useWeb = process.argv.includes('--web') || process.env.WEB;
  if (useWeb) {
    try {
      require('./server');
      const url = 'http://localhost:3000';
      const { exec } = require('child_process');
      const starter = process.platform === 'win32' ? 'start' : process.platform === 'darwin' ? 'open' : 'xdg-open';
      exec(`${starter} ${url}`, (err) => {
        if (err) console.error('Unable to open browser:', err.message);
      });
      console.log(`Web UI running at ${url}`);
    } catch (err) {
      console.error('Failed to start web UI:', err && err.message ? err.message : err);
    }
  } else {
    cliDemo();
  }
}

module.exports = { sumArray };
