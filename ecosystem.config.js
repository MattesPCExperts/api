// PM2 ecosystem configuration file
// Usage: pm2 start ecosystem.config.js

const path = require('path');

module.exports = {
  apps: [{
    name: 'api',
    script: 'server.js',
    instances: 1,
    exec_mode: 'fork',
    cwd: path.resolve(__dirname),
    env: {
      NODE_ENV: 'development',
      PORT: 3000
    },
    env_production: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    error_file: path.resolve(__dirname, 'logs/err.log'),
    out_file: path.resolve(__dirname, 'logs/out.log'),
    log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
    merge_logs: true,
    autorestart: true,
    watch: false,
    max_memory_restart: '1G',
    node_args: '--max-old-space-size=1024'
  }]
};

