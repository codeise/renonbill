location /api {
  proxy_pass http://backend:8000;
}
