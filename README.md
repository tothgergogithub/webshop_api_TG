1. réteg: projekt váza: src, seed-data, könyvtárak létrehozása csomagok letöltése, git ignore --> npm init -y,  mkdir -p seed-data src/{config,db,models,scripts}, $ touch .env .env.example .gitignore seed-data/{users,products,customers}.json
2. réteg: adatbázis létrehozása (xampp) (sql-createdb), config/index.js db/sequelize.js
3. réteg: modellek létrehozása: (usermodel, productmodel, customer model)
4. réteg: seed.js létrehozása és a három json(customers, products, users.json)adatok legenerálása, majd az adatbázishoz hozzáadás
