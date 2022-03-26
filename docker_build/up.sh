#!/bin/sh
export COMPOSE_CONVERT_WINDOWS_PATHS=1
docker-compose -f renon.yml -p renon up --build