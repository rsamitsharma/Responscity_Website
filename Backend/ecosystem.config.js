// pm2 settings for the live server. Start with: pm2 start ecosystem.config.js
// cwd is this folder, so dotenv finds .env (PORT, DB_*, CORS_ORIGIN) whatever
// folder pm2 was run from.
module.exports = {
  apps: [
    {
      name: 'responscity-api',
      script: 'dist/main.js',
      cwd: __dirname,
      instances: 1,
      autorestart: true,
      max_restarts: 10,
    },
  ],
};
