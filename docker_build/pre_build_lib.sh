#!/bin/sh

# if rsync is not already installed, install it
if ! dpkg-query -W -f='${Status}' rsync 2>/dev/null | grep -c "ok installed" > /dev/null; then
    sudo apt install rsync -y
fi

if [ ! -d "avatbaselib/code" ]
then
    mkdir avatbaselib/code
fi

rsync -a ../../a2dj/requirements.txt avatbaselib/code/requirements.txt
