sudo apt install -y curl wget git unzip ufw

sudo apt update
sudo apt upgrade -y

sudo ufw allow OpenSSH
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp

sudo ufw enable
sudo ufw status

sudo apt install nginx -y
sudo systemctl start nginx
sudo systemctl enable nginx


sudo mkdir -p /var/www/portfolio
sudo chown -R $USER:www-data /var/www/portfolio
sudo chmod -R 775 /var/www/portfolio

curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
source ~/.bashrc
nvm install --lts
nvm use --lts
nvm alias default 'lts/*'

node -v
npm -v

git clone https://github.com/username/portfolio.git
cd /var/www/portfolio
npm ci
npm run build

sudo nano /etc/nginx/sites-available/portfolio

```
server {
    listen 80;
    listen [::]:80;

    server_name YOUR_DOMAIN.com www.YOUR_DOMAIN.com;

    root /var/www/portfolio/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location ~* \.(js|css|png|jpg|jpeg|gif|svg|ico|webp)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
        try_files $uri =404;
    }

    location ~ /\. {
        deny all;
    }
}
```
sudo ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl reload nginx

DNS
Type	Name	Value
A	@	YOUR_VPS_IP
A	www	YOUR_VPS_IP

sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d YOUR_DOMAIN.com -d www.YOUR_DOMAIN.com


