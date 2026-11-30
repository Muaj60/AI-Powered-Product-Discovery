// Mock data. Replace with REST API calls (GET /api/products, /api/admin/sources, ...).

export const PRODUCTS = [
  { id: 101, name: "Lenovo IdeaPad Slim 5", brand: "Lenovo", price: 58500, ram: 16, storage: "512GB SSD", screen: 14, cpu: "Ryzen 5 5500U", source: "Star Tech" },
  { id: 87, name: "HP 15s-fq5", brand: "HP", price: 52900, ram: 8, storage: "512GB SSD", screen: 15.6, cpu: "Core i5-1235U", source: "Ryans" },
  { id: 64, name: "ASUS Vivobook 15", brand: "ASUS", price: 59900, ram: 16, storage: "512GB SSD", screen: 15.6, cpu: "Core i5-1235U", source: "Star Tech" },
  { id: 45, name: "Acer Aspire 5", brand: "Acer", price: 47500, ram: 8, storage: "1TB HDD", screen: 15.6, cpu: "Core i3-1215U", source: "Techland" },
  { id: 23, name: "Dell Inspiron 3520", brand: "Dell", price: 64000, ram: 16, storage: "512GB SSD", screen: 15.6, cpu: "Core i5-1235U", source: "Ryans" },
  { id: 12, name: "MSI Modern 14", brand: "MSI", price: 55000, ram: 16, storage: "256GB SSD", screen: 14, cpu: "Core i5-1235U", source: "Techland" },
];

export const SOURCES = [
  { id: 1, name: "Star Tech", url: "startech.com.bd", access: "feed", permitted: true, status: "active" },
  { id: 2, name: "Ryans", url: "ryans.com", access: "scrape", permitted: true, status: "active" },
  { id: 3, name: "Techland", url: "techlandbd.com", access: "sample", permitted: true, status: "disabled" },
];

export const JOBS = [
  { id: 14, source: "Star Tech", status: "done", records: 182, at: "27 Nov, 10:12" },
  { id: 13, source: "Ryans", status: "done", records: 140, at: "26 Nov, 18:40" },
  { id: 12, source: "Techland", status: "failed", records: 0, at: "25 Nov, 09:05" },
];

export const LOGS = [
  ["27 Nov 10:12", "scrape_job", "Admin started job #14 (Star Tech)"],
  ["27 Nov 10:14", "data_clean", "182 records cleaned, 6 duplicates removed"],
  ["26 Nov 18:40", "scrape_job", "Admin started job #13 (Ryans)"],
  ["25 Nov 09:06", "error", "Job #12 failed: source timeout"],
];
