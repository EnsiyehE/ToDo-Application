# Front End

## npm install
```bash
npm install
```
## 

# Install Backend

## Create venve environment to install django locally.
```bash
python -m venv venv
venv\Scripts\activate
```
## Install requirements.
```bash
pip install -r requirements.txt
```
## Create the database by migrating.
```bash
python manage.py migrate
```
## Run for development.
```bash
$env:DJANGO_SETTINGS_MODULE="ToDoApplikation.settings.dev"
python manage.py runserver
```

## Run for production.
```bash
$env:DJANGO_SETTINGS_MODULE="ToDoApplikation.settings.prod"
python run_waitress.py
```

# API End points

| Operation                                        | Example                                                                      |
| ------------------------------------------------ | ---------------------------------------------------------------------------- |
| List all Todos                                   | `/todos/?page=2&page_size=5`                                                 |
| Retrieve a single Todo                           | `/todos/3/`                                                                  |
| Create a new Todo                                | `/todos/` (POST with JSON body: `{ "titel": "Buy milk", "status": "erledigt" }`) |
| Update a Todo completely                         | `/todos/3/` (PUT with full JSON body)                                        |
| Partially update a Todo                          | `/todos/3/` (PATCH with partial JSON body)                                   |
| Delete a Todo                                    | `/todos/3/`                                                                  |
| Filter by status                                 | `/todos/?status=erledigt`                                                        |
| Search by text                                   | `/todos/?search=meeting`                                                     |
| Order ascending                                  | `/todos/?ordering=titel`                                                     |
| Order descending                                 | `/todos/?ordering=-erstellt_am`                                               |
| Pagination                                       | `/todos/?page=2&page_size=5`                                                 |
| Combined filter + search + ordering + pagination | `/todos/?status=erledigt&search=meeting&ordering=-erstellt_am&page=2&page_size=5` |

