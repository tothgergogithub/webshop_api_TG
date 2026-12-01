# Válaszok

## 1. Mi a különbség a User és a Customer tábla között?

A User a rendszerbe belépő felhasználót jelenti (admin vagy sima user): van jelszava és szerepköre (role), az azonosításra és jogosultságkezelésre szolgál. A Customer a webshop vevője, akinek a kapcsolattartási adatait tároljuk (telefon, város, cím). Neki nincs jelszava és nem lép be a rendszerbe, csak adatokat tárolunk róla.

## 2. Miért kell a User modellnek defaultScope, és miért nem kell Customernek?

A User táblában jelszó-hash van. A defaultScope kizárja a password mezőt a lekérdezésekből, így nem kerül ki a válaszba. Ha a jelszó kell például belépésnél, a withPassword scope-pal kérhető le. A Customernek nincs érzékeny, titkos mezője, ezért nincs mit elrejteni.

## 3. Mi történik, ha kitörlöd a MYSQL_HOST sort a .env-ből?
Kipróbáltam: a seed hiba nélkül lefutott. A config fájlban a host értéke `process.env.MYSQL_HOST || 'localhost'`, így ha a változó hiányzik, az alapérték, a 'localhost' lép életbe. Mivel nálam a MySQL a saját gépen fut, a kapcsolat így is létrejött.

## 4. Miért nem duplikál a seed, ha kétszer futtatod?
A seed findOrCreate-et használ: először megkeresi a sort az egyedi mező alapján  és csak akkor hoz létre újat, ha nem találja. Második futásnál már megtalálja mindet, ezért nem jön létre új sor.

