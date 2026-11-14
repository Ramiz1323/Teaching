Connect as root: ssh root@ip
Update packages: apt-get update && apt-get upgrade -y

User Add: addUser ramiz
User Sudo Permission: usermod -aG sudo ramiz

Swap Setup: fallocate -l 2G /swapfile && mkswap /swapfile && swapon /swapfile
nginx permission: chmod 755 /home/ramiz

Firewall: 
ufw allow 22/tcp
ufw allow 80/tcp
ufw allow 443/tcp 
ufw enable