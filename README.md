# Week 2 – Prisma + Database Integration

**Goal:** Migrate Notes API from in-memory storage to PostgreSQL using Prisma ORM.

## Tasks

1. **Install and Configure Prisma**

   - Install: `npm install prisma @prisma/client`
   - Initialize: `npx prisma init`
   - Use SQLite for local dev, PostgreSQL for production

2. **Define Note Model**

   - In `prisma/schema.prisma`:
     ```prisma
     model Note {
       id        Int      @id @default(autoincrement())
       title     String
       content   String?
       createdAt DateTime @default(now())
     }
     ```

3. **Migrate and Setup DB**

   - Run: `npx prisma migrate dev --name init`
   - Generate Prisma client: `npx prisma generate`

4. **Update Controllers**

   - Replace in-memory DB calls with Prisma queries
   - Keep Zod for validation

5. **Deploy Backend**
   - Deploy to Render or Railway
   - Switch `.env` to use PostgreSQL in production

## Deliverable

- Deployed backend with working DB
- GitHub repo with `.env.example`
- Screenshots of successful CRUD operations
