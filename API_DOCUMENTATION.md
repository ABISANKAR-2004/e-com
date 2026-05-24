# 📖 API Documentation - NovaMart E-Commerce

## Base URL
```
http://localhost:8080/api
```

---

## 📋 Product Endpoints

### 1. Get All Products (Paginated)
**Request:**
```http
GET /products?page=0&size=8&sortBy=createdAt&direction=desc&category=Audio&search=headphones
```

**Query Parameters:**
| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| page | int | No | 0 | Page number (0-indexed) |
| size | int | No | 8 | Items per page |
| sortBy | string | No | createdAt | Sort field (createdAt, price, rating) |
| direction | string | No | desc | Sort direction (asc, desc) |
| category | string | No | - | Filter by category |
| search | string | No | - | Search in title/description |

**Response (200 OK):**
```json
{
  "content": [
    {
      "id": "507f1f77bcf86cd799439011",
      "title": "Aurora Smartwatch",
      "description": "AMOLED display, 7-day battery, heart-rate tracking.",
      "price": 129.99,
      "category": "Wearables",
      "stock": 42,
      "imageUrls": [
        "data:image/svg+xml,%3Csvg...",
        "data:image/svg+xml,%3Csvg..."
      ],
      "rating": 4.6,
      "createdAt": "2026-05-24T12:00:00Z"
    }
  ],
  "totalPages": 2,
  "totalElements": 12,
  "size": 8,
  "number": 0
}
```

**Example Requests:**
```bash
# Get first 8 products
curl http://localhost:8080/api/products

# Filter by category
curl "http://localhost:8080/api/products?category=Audio"

# Search products
curl "http://localhost:8080/api/products?search=smartwatch"

# Sort by price (low to high)
curl "http://localhost:8080/api/products?sortBy=price&direction=asc"

# Combined filters
curl "http://localhost:8080/api/products?category=Wearables&sortBy=rating&direction=desc&page=0&size=4"
```

---

### 2. Get Single Product
**Request:**
```http
GET /products/{id}
```

**Path Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| id | string | MongoDB ObjectId |

**Response (200 OK):**
```json
{
  "id": "507f1f77bcf86cd799439011",
  "title": "Aurora Smartwatch",
  "description": "AMOLED display, 7-day battery, heart-rate tracking.",
  "price": 129.99,
  "category": "Wearables",
  "stock": 42,
  "imageUrls": [
    "data:image/svg+xml,%3Csvg...",
    "data:image/svg+xml,%3Csvg..."
  ],
  "rating": 4.6,
  "createdAt": "2026-05-24T12:00:00Z"
}
```

**Error Response (404 Not Found):**
```json
{
  "message": "Product not found",
  "status": 404
}
```

**Example Request:**
```bash
curl http://localhost:8080/api/products/507f1f77bcf86cd799439011
```

---

### 3. Create Product
**Request:**
```http
POST /products
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Nova Wireless Earbuds",
  "description": "True wireless, noise cancellation, 8-hour battery.",
  "price": 79.99,
  "category": "Audio",
  "stock": 150,
  "imageUrls": [
    "data:image/svg+xml,%3Csvg...",
    "data:image/svg+xml,%3Csvg..."
  ],
  "rating": 4.7
}
```

**Validation Rules:**
- `title`: Required, min 3 chars, max 100 chars
- `description`: Required, min 10 chars, max 1000 chars
- `price`: Required, min 0.01
- `category`: Required, min 2 chars
- `stock`: Required, min 0
- `imageUrls`: Optional, at least 1 recommended
- `rating`: Optional, min 0, max 5

**Response (201 Created):**
```json
{
  "id": "507f1f77bcf86cd799439012",
  "title": "Nova Wireless Earbuds",
  "description": "True wireless, noise cancellation, 8-hour battery.",
  "price": 79.99,
  "category": "Audio",
  "stock": 150,
  "imageUrls": [
    "data:image/svg+xml,%3Csvg...",
    "data:image/svg+xml,%3Csvg..."
  ],
  "rating": 4.7,
  "createdAt": "2026-05-24T14:30:00Z"
}
```

**Error Response (400 Bad Request):**
```json
{
  "message": "Validation failed",
  "errors": {
    "title": "Title is required",
    "price": "Price must be greater than 0"
  },
  "status": 400
}
```

**Example Request:**
```bash
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Nova Wireless Earbuds",
    "description": "True wireless, noise cancellation, 8-hour battery.",
    "price": 79.99,
    "category": "Audio",
    "stock": 150,
    "imageUrls": ["data:image/svg+xml,..."],
    "rating": 4.7
  }'
```

---

### 4. Update Product
**Request:**
```http
PUT /products/{id}
Content-Type: application/json
```

**Path Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| id | string | MongoDB ObjectId |

**Request Body:**
```json
{
  "title": "Aurora Smartwatch Pro",
  "description": "AMOLED display, 10-day battery, EKG support.",
  "price": 149.99,
  "category": "Wearables",
  "stock": 35,
  "imageUrls": [
    "data:image/svg+xml,%3Csvg...",
    "data:image/svg+xml,%3Csvg..."
  ],
  "rating": 4.8
}
```

**Response (200 OK):**
```json
{
  "id": "507f1f77bcf86cd799439011",
  "title": "Aurora Smartwatch Pro",
  "description": "AMOLED display, 10-day battery, EKG support.",
  "price": 149.99,
  "category": "Wearables",
  "stock": 35,
  "imageUrls": [
    "data:image/svg+xml,%3Csvg...",
    "data:image/svg+xml,%3Csvg..."
  ],
  "rating": 4.8,
  "createdAt": "2026-05-24T12:00:00Z"
}
```

**Error Response (404 Not Found):**
```json
{
  "message": "Product not found",
  "status": 404
}
```

**Example Request:**
```bash
curl -X PUT http://localhost:8080/api/products/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Aurora Smartwatch Pro",
    "description": "AMOLED display, 10-day battery, EKG support.",
    "price": 149.99,
    "category": "Wearables",
    "stock": 35,
    "imageUrls": ["data:image/svg+xml,..."],
    "rating": 4.8
  }'
```

---

### 5. Delete Product
**Request:**
```http
DELETE /products/{id}
```

**Path Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| id | string | MongoDB ObjectId |

**Response (204 No Content):**
```
(Empty body)
```

**Error Response (404 Not Found):**
```json
{
  "message": "Product not found",
  "status": 404
}
```

**Example Request:**
```bash
curl -X DELETE http://localhost:8080/api/products/507f1f77bcf86cd799439011
```

---

## 🔄 Complete Request-Response Flow

### Scenario: User Workflow

**Step 1: Browse Products**
```bash
curl "http://localhost:8080/api/products?page=0&size=8"
```

**Step 2: Filter by Category**
```bash
curl "http://localhost:8080/api/products?category=Audio&page=0&size=8"
```

**Step 3: Get Product Details**
```bash
curl "http://localhost:8080/api/products/507f1f77bcf86cd799439011"
```

**Step 4: Admin Adds New Product**
```bash
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -d '{...}'
```

**Step 5: Admin Updates Product**
```bash
curl -X PUT http://localhost:8080/api/products/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -d '{...}'
```

**Step 6: Admin Deletes Product**
```bash
curl -X DELETE http://localhost:8080/api/products/507f1f77bcf86cd799439011
```

---

## 🎯 Sort Options

### Sort by Field (sortBy parameter)
| Value | Description | Example |
|-------|-------------|---------|
| createdAt | Newest first | `?sortBy=createdAt&direction=desc` |
| price | Price sorting | `?sortBy=price&direction=asc` |
| rating | Rating sorting | `?sortBy=rating&direction=desc` |
| title | Alphabetical | `?sortBy=title&direction=asc` |

### Direction Options (direction parameter)
| Value | Description |
|-------|-------------|
| asc | Ascending (A-Z, low-high) |
| desc | Descending (Z-A, high-low) |

---

## 🏷️ Category Reference

Available product categories:
- Audio
- Wearables
- Footwear
- Bags
- Home
- Kitchen
- Fitness
- Accessories
- Apparel

---

## 📊 Response Status Codes

| Code | Meaning | Usage |
|------|---------|-------|
| 200 | OK | Successful GET, PUT |
| 201 | Created | Successful POST |
| 204 | No Content | Successful DELETE |
| 400 | Bad Request | Invalid input |
| 404 | Not Found | Product not found |
| 500 | Server Error | Internal error |

---

## 🔗 CORS Configuration

**Allowed Origins:**
```
http://localhost:4200
```

**Allowed Methods:**
```
GET, POST, PUT, DELETE, OPTIONS
```

**Allowed Headers:**
```
Content-Type, Accept, Authorization
```

---

## 💾 Data Persistence

- All products stored in MongoDB
- Automatic indexing on `_id` and `createdAt`
- Transactions supported for multi-document operations
- Data persists across application restarts

---

## ⚡ Performance Tips

1. **Use pagination** - Don't fetch all products at once
2. **Filter early** - Use category filter before search
3. **Sort efficiently** - Pre-sorted by database
4. **Cache responses** - Store results client-side
5. **Lazy load** - Load product images on demand

---

## 🧪 Testing with Postman/cURL

### Import Collection
Create a new Postman collection with these requests:

**Get All Products**
```
GET http://localhost:8080/api/products
```

**Get By Category**
```
GET http://localhost:8080/api/products?category=Audio
```

**Create**
```
POST http://localhost:8080/api/products
Body: {...}
```

**Update**
```
PUT http://localhost:8080/api/products/{id}
Body: {...}
```

**Delete**
```
DELETE http://localhost:8080/api/products/{id}
```

---

## 📝 Notes

- All timestamps are in ISO 8601 format (UTC)
- Prices are in USD (whole dollars)
- Ratings are on 5-star scale (0-5)
- Stock is integer quantity
- Image URLs support both external URLs and data: URIs
- No authentication required for demo

---

## 🚀 Ready to Integrate!

Use these endpoints in:
- Angular services
- Postman collections
- Mobile apps
- Third-party integrations

Last Updated: May 24, 2026

