#!/bin/sh

# if rsync is not already installed, install it
if ! dpkg-query -W -f='${Status}' rsync 2>/dev/null | grep -c "ok installed" > /dev/null; then
    sudo apt install rsync -y
fi

#build frontend
./pre_build_frontend.sh

rsync -a ../../a2dj/* avatbase/code --exclude resources --exclude venv --exclude '*.sqlite3'
rsync -a ../../a2dj/avat_api/* settings/
rsync -a ../../a2dj/avat_api/prod_settings.py settings/settings.py
#now in pre_build_frontent
#rsync -a ../../a2dj_ui/* avatbase/a2dj_ui --exclude frontend/node_modules
#rsync -a ../../a2dj_ui/* frontend/code --exclude frontend/node_modules

#if the directory avatbase/code/resources doesnt exist, create it
if [ ! -d "avatbase/code/resources" ]
then
    mkdir avatbase/code/resources
fi
#if the directory avatbase/code/settings doesnt exist, create it
if [ ! -d "avatbase/code/settings" ]
then
    mkdir avatbase/code/settings
fi

touch logs/backend_log.txt
touch logs/import_log.txt
touch logs/import_status_log.txt
touch logs/import_gold_log.txt
touch logs/jupyter_server_log.txt


touch logs/backend_command_log.txt
touch logs/import_command_log.txt
touch logs/import_status_command_log.txt
touch logs/import_gold_command_log.txt
touch logs/jupyter_server_command_log.txt