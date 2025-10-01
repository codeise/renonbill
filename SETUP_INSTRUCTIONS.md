How to run renonbill locally:

1. Make sure you have Docker and Docker Compose installed

2. Extract the zip and go to docker_dev folder

3. Run ./up.sh to start containers

4. Install python packages:
   docker compose -p renonbill exec backend pip install -r requirements.txt

5. Restore the database:
   docker compose -p renonbill exec db bash -c "gunzip -c /dumps/renonbill_backup_20251001_120703.sql.gz | psql -U renonbill renonbill"

6. Start django server:
   docker compose -p renonbill exec backend python manage.py runserver 0.0.0.0:8000 --settings=backend.settings_dev

7. Open browser and go to http://localhost:3000

Login with:
username: admin
password: Renon303

To stop everything run ./down.sh
