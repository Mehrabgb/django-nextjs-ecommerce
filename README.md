# Demo Store

A full-stack e-commerce app: browse products, fill a cart, check out and review past orders.

Built with **Next.js**, **Django REST Framework** and **PostgreSQL**, and run with **Docker Compose**.

## Screenshots

| Home | Product |
| --- | --- |
| ![Home page](docs/screenshots/home.png) | ![Product page](docs/screenshots/product.png) |

| Cart | Order history |
| --- | --- |
| ![Cart](docs/screenshots/cart.png) | ![Order history](docs/screenshots/history.png) |

| Login | Mobile |
| --- | --- |
| ![Login page](docs/screenshots/login.png) | <img src="docs/screenshots/mobile.png" alt="Mobile home page" width="300"> |

## Features

- Product list with category filter and sorting by date, price or sales
- Product detail pages with stock and sales figures
- Registration and login with JWT authentication
- Shopping cart with quantities
- Simulated checkout with a delivery address (no real payment)
- Order history
- Django admin for products and orders

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | Next.js 16, React 19, Tailwind CSS 4 |
| Backend | Django 6, Django REST Framework, Simple JWT |
| Database | PostgreSQL 17 |
| Containers | Docker Compose |

## Getting started

You need [Docker](https://docs.docker.com/get-docker/) with Docker Compose.

```bash
git clone https://github.com/Mehrabgb/django-nextjs-ecommerce.git
cd django-nextjs-ecommerce
docker compose up --build
```

Database migrations run automatically, and demo data is added if the shop has no products.

| Service | URL |
| --- | --- |
| Store | http://localhost:3000 |
| API | http://localhost:8000 |
| Django admin | http://localhost:8000/admin/ |

**Demo account:** username `demo`, password `Demo12345!`

To use the admin panel, create a superuser:

```bash
docker compose exec backend python manage.py createsuperuser
```

To stop the app, run `docker compose down`. Adding `-v` also **deletes the database**.

## API overview

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/register` | Create an account |
| POST | `/login/` | Get JWT tokens |
| POST | `/token/refresh/` | Refresh the access token |
| POST | `/logout` | Blacklist a refresh token |
| GET | `/products/<sort>/<category>` | List products (sort: 1 default, 2 price high to low, 3 price low to high, 4 sales) |
| GET | `/product/<id>` | Product details |
| GET | `/orders` | Current cart |
| POST | `/orders/<product_id>` | Add a product or set its quantity |
| POST | `/pay/<order_id>/` | Check out |
| GET | `/orders/history` | Paid orders |

Cart, checkout, history and logout need a `Bearer` access token. Use `all` as the category to list everything.

## Project structure

```
.
├── backend/
│   ├── api/          # Models, views, serializers, demo data command
│   └── backend/      # Settings and URLs
├── frontend/
│   ├── app/          # Pages (App Router)
│   ├── components/   # UI components
│   ├── actions/      # Server actions
│   ├── data/         # Data fetching
│   └── public/media/ # Product images
└── docker-compose.yml
```

## Note

This setup is for local development only. Before deploying, move the secret key and database password into environment variables, turn off `DEBUG` and use a production server.
