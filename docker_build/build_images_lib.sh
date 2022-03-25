#!/bin/sh

if [ -z "$1" ]
  then
    echo "You need to provide a tag name for the lib images to be built"
    exit 1
fi

echo "Pre build setup (lib)..."
./pre_build_lib.sh

echo "Building the images (lib)..."
docker build -t a2_avatbaselib:"$1" avatbaselib/

echo "Post build cleanup (lib)..."
./post_build_cleanup_lib.sh