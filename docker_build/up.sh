#!/bin/sh
export COMPOSE_CONVERT_WINDOWS_PATHS=1
export CUID=$(id -u)
export HOST_IP="172.22.0.1"
docker-compose -f a2.yml -p a2 up --build