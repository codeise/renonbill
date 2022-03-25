cp ../../a2dj_ui/frontend/.env.local ../../a2dj_ui/frontend/.env.local.bak
cp frontend_config_dev.env ../../a2dj_ui/frontend/.env.local
docker-compose -f frontend_build.yml -p frontend_build up -d --build frontend_build
docker exec -it frontend_build_frontend_build_1 bash -c "cd frontend && yarn install && yarn build"
docker exec -it frontend_build_frontend_build_1 bash -c "cd frontend_map && yarn install && yarn build"
cp ./avatbase/service-worker.js ../../a2dj_ui/frontend/build/service-worker.js
cp ./avatbase/service-worker.js ../../a2dj_ui/frontend_map/build/service-worker.js
cp ../../a2dj_ui/frontend/.env.local.bak ../../a2dj_ui/frontend/.env.local
rm ../../a2dj_ui/frontend/.env.local.bak

