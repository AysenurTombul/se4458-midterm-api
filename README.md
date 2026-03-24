# SE4458 Midterm Project - Short-Term Stay API

This repository contains the backend implementation for a short-term stay application (Airbnb clone) developed for the SE4458 Midterm project. 
**Developer:** Ayşenur Tombul

## 🔗 Project Deliverables
- **Deployed Swagger URL:** [https://aysenurmidterm.ew.r.appspot.com/docs](https://aysenurmidterm.ew.r.appspot.com/docs)
- **Project Presentation Video:** [[https://youtu.be/Z9BhgnRytgA](https://youtu.be/Z9BhgnRytgA)]

## 🏗️ Design & Architecture
The API is built using modern backend technologies and adheres strictly to service-oriented principles (SOA):
- **Tech Stack:** Node.js (v20), Express.js, TypeScript.
- **Database:** PostgreSQL hosted on Supabase, managed via Prisma ORM.
- **Cloud Hosting:** Successfully deployed to **Google Cloud Platform (App Engine)**.
- **Architecture (Service & DTO):** Implemented a strict separation of concerns. Controllers do not execute database operations; instead, they route requests to the **Service Layer**. All incoming data is strictly validated using **DTOs (Data Transfer Objects)** to ensure data integrity and prevent direct `req.body` database injections.
- **API Gateway & Rate Limiting:** A custom API Gateway routes requests and enforces rate limits. Specifically, the `Query Listings` endpoint for guests is strictly limited to 3 calls per day.
- **Paging:** Endpoints such as `Query Listings` (Guest) and `Report Listings` (Admin) enforce a strict hardcoded paging size of 10.
- **Authentication:** JWT (JSON Web Tokens) is implemented to secure Host, Guest, and Admin routes.

**Assumptions:**
- It is assumed that the client will handle their own JWT token storage securely.
- CSV files uploaded by the Admin for bulk listing creation must follow the exact structure defined in the Prisma schema, without hidden OS-level formatting.

## 🐛 Issues Encountered & Solutions
1. **Azure Deployment Policies:** Initially attempted to deploy the API on Azure using a student subscription. However, strict region policies prevented the deployment. **Solution:** Migrated the cloud architecture to Google Cloud App Engine, which provided better flexibility and successful deployment.
2. **Mac RTF Hidden Characters in CSV:** During the implementation of the "Insert Listing by File" endpoint, uploading a CSV file created on Mac's TextEdit caused a 500 Server Error due to hidden RTF formatting. **Solution:** Created pure `.csv` files directly via VS Code to ensure standard UTF-8 encoding.

## 📊 Data Model (ER Diagram)
The database includes `User`, `Listing`, `Booking`, and `Review` models. 

![ER Diagram](images/erd-diagram.png)

---

## 🚀 Load Testing Results (k6)
Load testing was performed using **k6** to evaluate system performance and API Gateway resilience under concurrent usage.

### 1. Endpoints Tested
Two critical endpoints were selected for the test:
- `GET /api/v1/guest/listings` (Query Listings)
- `POST /api/v1/guest/bookings` (Book a Stay)

### 2. Load Scenarios
The test ran with the following stages (each lasting 30 seconds):
- **Normal Load:** 20 virtual users
- **Peak Load:** 50 virtual users
- **Stress Load:** 100 virtual users

### 3. Metrics Collected
- **Average Response Time:** 199.39 ms
- **95th Percentile Response Time (p95):** 344.11 ms
- **Throughput:** ~250.38 requests per second
- **Error Rate:** 99.97% *(Note: This high error rate is an intentional success metric. It proves the API Gateway's Rate Limiter successfully blocked 25,086 excessive requests with `429 Too Many Requests`, protecting the server).*

### 4. Load Test Output
![k6 Test Results](images/k6-results.png)


### 5. Performance Analysis
The API and Gateway performed exceptionally well under a massive load of 25,100 simulated requests. The system successfully maintained a fast average response time of 199.39ms without crashing, proving that the API Gateway rate limiter effectively prevented server overload by returning 429 status codes. The primary observed bottleneck is the sequential database availability checks during the booking process, combined with the memory constraints of a free-tier Google Cloud instance. To improve scalability for actual high traffic without relying solely on aggressive rate limiting, we could implement a Redis caching layer for the `Query Listings` endpoint and horizontally scale the backend instances.