# Test application

## Structure

- backend
- frontend

## Start application (local)

### Frontend

- cd frontend
- npm install
- npm run dev

### Backend

- cd backend
- npm install
- npm run start:dev

## Start application (docker)

``docker-compose up --build``

## Database

``docker run -d \                                    
--name nii-gaz \
-e POSTGRES_PASSWORD=postgres \
-e POSTGRES_USER=postgres \
-p 7000:5432 \
-d postgres
``
