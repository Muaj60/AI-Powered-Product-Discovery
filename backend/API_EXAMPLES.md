# API examples

## Admin login
`POST /api/admin/login`
```json
{"email":"admin@example.com","password":"your-password"}
```
Response: `{ "token": "...", "admin": { "id": 1, "name": "Admin", "email": "...", "role": "admin" } }`

## Product filtering
`GET /api/products?maxPrice=60000&ram=16&storage=SSD&sortBy=price&order=asc`

## Search
`POST /api/search`
```json
{"query":"Laptop under 60000 BDT for programming with 16 GB RAM and SSD"}
```

## Compare
`POST /api/compare`
```json
{"productIds":[1,2]}
```

## Internal product import
`POST /api/internal/products/import` with `X-Internal-Key: <INTERNAL_API_KEY>`
```json
{"sourceId":1,"jobId":1,"products":[{"name":"Sample Laptop","category":"Laptop","brand":"Example","price":50000,"currency":"BDT","productUrl":"https://vendor.example/product/1","specs":{"ram":"8 GB"}}]}
```
