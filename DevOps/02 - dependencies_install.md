Nodejs: curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -

Nodejs install: sudo apt-get install -y nodejs

Nginx : sudo apt-get install -y nginx && sudo systemctl enable --now nginx

pm2: npm install pm2 -g

SSL:
sudo apt install python3-certbot-nginx -y
sudo certbot --nginx

MongoDB Setup Locally/Atlas:
Atlas:
change the env

pm2 -v
node -v