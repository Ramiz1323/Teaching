cd /home/ramiz
git clone
go to the backend
nano .env
npm i --legacy-peer-deps --no-audit
pm2 start [server.js]
pm2 save

pm2 status
curl http://127.0.0.1:5000/api/health

