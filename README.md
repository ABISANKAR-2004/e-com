# NovaMart - Full Stack E-Commerce

Modern, responsive e-commerce demo built with Angular (standalone components), Spring Boot, and MongoDB.

## Features
- Responsive storefront with hero banner, featured/trending products, categories
- Product cards with hover + image zoom, static rating UI
- Product detail page with gallery, quantity selector, related products
- Cart (add/remove/update qty) with totals and empty state
- Admin dashboard for CRUD product management
- Search, sorting, category filters, pagination
- Toast notifications, loading spinner, skeleton loaders
- Dark/light theme toggle

## Tech Stack
- Frontend: Angular (standalone), Bootstrap 5, RxJS
- Backend: Spring Boot, Spring Data MongoDB, Validation
- Database: MongoDB (image URLs only)

## Setup
### Backend
1. Start MongoDB locally on `mongodb://localhost:27017`.
2. Update `src/main/resources/application.properties` if needed.
3. Run the API:

```powershell
cd D:\SpringMaven\E_coemrce
./mvnw spring-boot:run
```

### Frontend
1. Install dependencies and run the Angular dev server:

```powershell
cd D:\SpringMaven\E_coemrce\frontend
npm install
npm start
```

2. Open `http://localhost:4200`.

## Environment Configuration
- API base URL is configured in:
  - `frontend/src/environments/environment.ts`
  - `frontend/src/environments/environment.development.ts`

## API Endpoints
Base URL: `http://localhost:8080/api`

- `GET /products` - list products (supports search/filter/sort/pagination)
  - Query params: `search`, `category`, `page`, `size`, `sortBy`, `direction`
- `GET /products/{id}` - get product by id
- `POST /products` - create product
- `PUT /products/{id}` - update product
- `DELETE /products/{id}` - delete product

### Example Request
```http
GET /api/products?search=watch&category=Wearables&page=0&size=8&sortBy=price&direction=asc
```

## MongoDB Schema Example
Collection: `products`

```json
{
  "_id": "661a1f7f2a3b4c5d6e7f8901",
  "title": "Aurora Smartwatch",
  "description": "AMOLED display, 7-day battery, heart-rate tracking.",
  "price": 129.99,
  "category": "Wearables",
  "stock": 42,
  "imageUrls": [
    "https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg",
    "https://images.pexels.com/photos/267394/pexels-photo-267394.jpeg"
  ],
  "rating": 4.6,
  "createdAt": "2026-05-23T10:15:30Z"
}
```

## Admin Panel
- Route: `http://localhost:4200/admin/products`
- Manage products with add/edit/delete

## Notes
- Initial data is seeded by `DataSeeder` when the database is empty.
- Images are stored as URLs (no file uploads).

