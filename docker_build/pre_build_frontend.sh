cp ../../a2dj_ui/frontend/.env.local ../../a2dj_ui/frontend/.env.local.bak
cp frontend_config.env ../../a2dj_ui/frontend/.env.local
mv ../../a2dj_ui/frontend/build ../../a2dj_ui/frontend/build.bak
mv ../../a2dj_ui/frontend_map/build ../../a2dj_ui/frontend_map/build.bak
sudo rm -rf ../../a2dj_ui/frontend/build
sudo rm -rf ../../a2dj_ui/frontend_map/build
docker-compose -f frontend_build.yml -p frontend_build up -d --build frontend_build
docker exec -it frontend_build_frontend_build_1 bash -c "cd frontend && yarn install && yarn build"
docker exec -it frontend_build_frontend_build_1 bash -c "cd frontend_map && yarn install && yarn build"
sudo cp ./avatbase/service-worker.js ../../a2dj_ui/frontend/build/service-worker.js
sudo cp ./avatbase/service-worker.js ../../a2dj_ui/frontend_map/build/service-worker.js
cp ../../a2dj_ui/frontend/.env.local.bak ../../a2dj_ui/frontend/.env.local
rm ../../a2dj_ui/frontend/.env.local.bak
if [ ! -d "avatbase/a2dj_ui" ]
then
    mkdir avatbase/a2dj_ui
fi
if [ ! -d "avatbase/a2dj_ui/frontend" ]
then
    mkdir avatbase/a2dj_ui/frontend
fi
if [ ! -d "avatbase/a2dj_ui/frontend_map" ]
then
    mkdir avatbase/a2dj_ui/frontend_map
fi
rsync -a ../../a2dj_ui/frontend/build avatbase/a2dj_ui/frontend
rsync -a ../../a2dj_ui/frontend_map/build avatbase/a2dj_ui/frontend_map
sudo rm -rf ../../a2dj_ui/frontend/build
sudo rm -rf ../../a2dj_ui/frontend_map/build
mv ../../a2dj_ui/frontend/build.bak ../../a2dj_ui/frontend/build
mv ../../a2dj_ui/frontend_map/build.bak ../../a2dj_ui/frontend_map/build

