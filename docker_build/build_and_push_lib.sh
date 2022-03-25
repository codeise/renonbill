#!/bin/sh

if [ -z "$1" ]
  then
    echo "You need to provide a tag name for the lib images to be built and pushed"
    exit 1
fi

./build_images_lib.sh "$1"
./push_images_lib.sh "$1"