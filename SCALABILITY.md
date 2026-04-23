# Scalability & Architecture Note

## 1. Microservices Architecture
Currently, this application is a monolith. To scale, we could separate the services:
- **Auth Service:** Handles registration, login, and JWT token issuance.
- **Task/Entity Service:** Handles purely business logic for Tasks.
This decoupling allows independent scaling and isolated deployments.

## 2. Caching Stategy (Redis)
- **Session/Token Blacklisting:** We can use Redis to blacklist JWT tokens on logout to improve security.
- **Read-Heavy Endpoints:** We can implement caching for `GET /api/v1/tasks` so that frequent dashboard reloads hit the Redis in-memory cache instead of querying the primary database. Cache invalidation happens alongside `POST`, `PUT`, `DELETE` operations.

## 3. Load Balancing
By deploying the Node.js backend across multiple instances or using Kubernetes/Docker Swarm, we can use an API Gateway or Nginx as a reverse proxy to balance incoming traffic across these instances effectively. This ensures no single instance is overwhelmed.

## 4. Database Scaling
- Currently using SQLite for extreme setup simplicity. 
- Can switch to PostgreSQL using Prisma. 
- Can implement connection pooling (e.g., PgBouncer) and read replicas to distribute query loads.
