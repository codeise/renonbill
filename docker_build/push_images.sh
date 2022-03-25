#!/bin/sh

if [ -z "$1" ]
  then
    echo "You need to provide a tag name for the images to be pushed"
    exit 1
fi

echo "Tagging images as: ikimio/a2_avatbase:$1 ikimio/a2_frontend:$1"
docker tag a2_avatbase:"$1" ikimio/a2_avatbase:"$1"
#docker tag a2_frontend:"$1" ikimio/a2_frontend:"$1"

echo "Pushing images..."
docker push ikimio/a2_avatbase:"$1"
#docker push ikimio/a2_frontend:"$1"
