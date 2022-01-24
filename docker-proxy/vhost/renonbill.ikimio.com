location /api {
  proxy_pass http://backend:8000;
}

location / {
  proxy_pass http://frontend:3000;
}