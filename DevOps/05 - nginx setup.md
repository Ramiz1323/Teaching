sudo nano /etc/nginx/sites-available/respawnx
configured file paste...(points to be noted)
- server name
- port
- reverse proxy

sudo ln -sf /etc/nginx/sites-available/respawnx  /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx

sudo certbot --nginx -d respawnx.skramizraza.tech

