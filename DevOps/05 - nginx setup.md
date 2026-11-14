sudo nano /etc/nginx/sites-available/respawnx
configured file paste...(points to be noted)
- server name
- port
- reverse proxy

sudo ln -sf /etc/nginx/sites-available/respawnx  /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx

sudo certbot --nginx -d respawnx.skramizraza.tech

file:
server {

    listen 80;

    server_name clicksy.dibyo.tech;


    root /var/www/Clicksy/Frontend/dist;

    index index.html index.htm;


    location / {

        try_files $uri $uri/ /index.html;

    }


    location /api/ {

        proxy_pass http://127.0.0.1:5000;

        proxy_http_version 1.1;


        proxy_set_header Upgrade $http_upgrade;

        proxy_set_header Connection 'upgrade';

        proxy_set_header Host $host;

        proxy_set_header X-Real-IP $remote_addr;

        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;

        proxy_set_header X-Forwarded-Proto $scheme;

        proxy_cache_bypass $http_upgrade;

    }   

}