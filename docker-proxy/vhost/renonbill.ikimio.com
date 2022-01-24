location /api {
  proxy_pass http://backend:3000;
}

location / {
  proxy_pass http://frontend:8000;
}