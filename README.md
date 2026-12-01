# ShopEasy (Full Stack)

Combined project:

| Folder      | What it is                                   | Runs on                  |
|-------------|----------------------------------------------|--------------------------|
| `backend/`  | Java servlets + MySQL (Eclipse Dynamic Web)  | Tomcat 9, port 8080      |
| `frontend/` | Angular 19 app                               | `ng serve`, port 4200    |
| `database/` | `schema.sql` (users + products tables)       | MySQL                    |

## Run it

1. **Database** – create `shopeasy_db` (run `database/schema.sql` if you don't already have the tables).
   DB user/password are in `backend/src/main/java/com/shopeasy/db/DBConnection.java`.
2. **Backend** – in Eclipse: *File > Import > Existing Projects* -> select `backend/`, run on **Tomcat 9**
   with context path **/ShopEasy** (so the API is `http://localhost:8080/ShopEasy/api/...`).
3. **Frontend**
   ```
   cd frontend
   npm install
   npm start
   ```
   Open http://localhost:4200

`frontend/proxy.conf.json` forwards `/api/*` from port 4200 to Tomcat, so there are no CORS problems and
the login session cookie works. If your Tomcat context path is not `/ShopEasy`, change it in `pathRewrite`
and `cookiePathRewrite` in that file.

Login: `admin@shop.com` / `123456` (from schema.sql). New registrations become USER accounts.

## What was changed when merging
- Frontend `ProductService` / `UserService` now call the real Java API (mock mode removed).
- Product fields are mapped between frontend (`name`) and backend (`productName`); `quantity` added to model + admin form.
- `home.component.html` was a copy of the register form and broke the build, so it is now a simple welcome page.
- `user-dashboard` was missing the `CurrencyPipe` import (build error), now added.
- Added `proxy.conf.json` and wired it into `angular.json`.
- Product `description` exists in the UI only; the database has no description column, so it is not saved.
