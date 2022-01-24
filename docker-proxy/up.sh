#!/bin/sh
docker network create frontend-renonbill
docker-compose -f proxy.yml -p proxy up --build