# Backend Programming Template (2025)

## Development Setup

1. Fork and clone this repository to your local computer.
2. Open the project using VS Code.
3. Install the recommended VS Code extensions: `ESLint` and `Prettier`.
4. Copy and rename `.env.example` to `.env`. Open `.env` and change the database connection string.
5. Run `npm install` to install the project dependencies.
6. Run `npm run dev` to start the dev server.
7. Test the endpoints in the API client app.

## Add New API Endpoints

1. Create a new database schema in `./src/models`.
2. Create a new folder in `./src/api/components` (if needed). Remember to separate your codes to repositories, services, controllers, and routes.
3. Add the new route in `./src/api/routes.js`.
4. Test your new endpoints in the API client app.

##penjelasan \
1.ini alamat nya dan buat di post 
http://localhost:5000/api/gacha
isi body json nya dengan userId dan username
maka akan mempost 
2.get history dengan alamat http://localhost:5000/api/gacha/history dengan id tertentu
saya pakai id random 2024001 dan hasilnya  akan menampilkan daftar hadiah yang pernah didapatkan oleh usernya
3.quota statusnya di http://localhost:5000/api/gacha/quota-status lalu akan terlihat semua hasil sisa quota dan hadiahnya 
4.gacha yang di sensor ada pada get https://localhost:5000/api/gacha/winners nanti akan  muncul nama yang di sensor dan hadiahnya