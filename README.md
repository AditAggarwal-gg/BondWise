# Fractional Bond Ownership & Trading Platform  

## 📌 Overview  
This project is a **prototype web application** that enables **fractional ownership and trading of bonds**, designed to lower entry barriers for retail investors.  
Traditionally, bonds have high minimum investment requirements, making them inaccessible to small investors. This platform solves that by allowing users to **buy and trade fractions of bonds**, ensuring affordability, accessibility, and scalability.  

Instead of using complex blockchain infrastructure, this solution leverages a **lightweight relational database (SQLite)** to handle ownership records and transactions. This makes the system **cost-effective, less complex, and equally scalable** while maintaining compliance and investor safety.  

---

## ✨ Features  
- **Fractional Bond Trading:** Buy and sell fractional units of bonds.  
- **User Dashboard:** View holdings, available bonds, and past transactions.  
- **Order Matching Engine:** Matches buy/sell orders to simulate a real trading environment.  
- **Scalable Architecture:** Can be extended to cloud databases for large-scale adoption.  
- **Secure Ownership Records:** Maintained via relational DB instead of blockchain.  

---

## 🛠️ Tech Stack  
- **Frontend:** Next.js React framework (SSR + API routes), React UI library,Radix UI, Lucide React – Accessible UI + Icons Embla Carousel, cmdk, vaul – UI components,react-hook-form + zod – Forms & validation,recharts – Charts & visualizations
- **Backend:** Next.js API routes – Server logic, Prisma ORM for database access, csv-parser – For CSV data handling 
- **Database:** SQLite (for fractional ownership and transactions) with Prisma schema
- **External Dependencies:**  
  - TypeScript – Static typing 
  - adix-ui
  - eslint, postcss, @types/*, tailwindcss-animate

---


