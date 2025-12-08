# AI Routing System (LLM → MCP Router → Tools → English Output)

A complete natural-language -> LLM router -> MCP tool executor -> English output pipeline.

This project provides a single API endpoint that accepts natural-language input, determines intent, routes the request to the correct tool (Database, Weather, or None), and returns a clean English response.

---

## 📁 Project Structure

```
AI-Routing-System/
│
├── app/
│   ├── api/
│   │   └── ai-route/
│   │       └── route.js          # Main API endpoint (POST only)
│   │
│   ├── components/
│   │   └── QueryForm.jsx         # Client component (form + fetch)
│   │
│   ├── globals.css               # Global styling
│   ├── layout.jsx                # Root layout (SSR)
│   └── page.jsx                  # Homepage (SSR)
│
├── lib/
│   ├── db.js                     # MySQL connection (mysql2/promise)
│   ├── mcpRouter.js              # Router → selects correct tool
│   └── mockLLM.js                # LLM simulator (routing logic)
│
├── tools/
│   ├── database.js               # Mock Database Tool
│   └── weather.js                # Mock Weather Tool
│
├── seed/
│   └── seeds.sql                 # DB schema + seed data
│
├── public/                       # Static assets
│
├── .env                          # Credentials + API keys
├── jsconfig.json                 # Path aliases
├── eslint.config.mjs             # ESLint configuration
└── package.json
```

---

## 🧩 Tech Stack Used

### **Frontend**
- Next.js (Server & Client Components)
- JavaScript
- Tailwind CSS

### **Backend**
- Next.js API Routes
- Node.js
- MySQL (via mysql2/promise)

### **Tools & Integrations**
- OpenWeather API  
- Custom MCP Router  
- Mock LLM Router  

---

# Getting Started

Follow the steps below to set up and run the project.

---

## 📥 Clone the Repository
```bash
git clone <your-repo-url>
cd <your-project-folder>
```

---

## 🗄️ Database Setup
Run the SQL file:
```bash
seed/seeds.sql
```

---

## ⚙️ Environment Variables
Create a `.env` file and add:

```env
PORT=3000

# MySQL Connection
MYSQL_HOST=localhost
MYSQL_USER=your_user
MYSQL_PASSWORD=your_password
MYSQL_DATABASE=your_db

# OpenWeatherMap API Key
OPENWEATHER_API_KEY=your_api_key
```

---

## 📦 Install Dependencies
```bash
npm install
```

---

## 🏗️ Build the Project
```bash
npm run build
```

---

## 🚀 Start the Server
```bash
npm start
```

---

# 🐳 Run With Docker (Recommended)

This project includes a **Docker + Docker Compose** setup for easy deployment.

---

## **1. Update `docker-compose.yml`**

Add or replace the following environment variable:

```yaml
environment:
  - OPENWEATHER_API_KEY=your_api_key
```

You may also configure MySQL credentials if needed.

---

## **2. Start Using Docker**

Run the following command:

```bash
docker compose up --build
```

This will:
- Build the Next.js app  
- Start the API server  
- Start the MySQL container  
- Automatically link containers together  

---

## **3. You're all set!**

The application will be available at:

👉 **http://localhost:3000**

MySQL will run inside Docker with persistent storage.

---

# 📡 API Endpoint

### **POST /api/ai-route**

#### **Request Body**
```json
{
  "query": "your question"
}
```

#### **Response**
```json
{
  "result": "English output"
}
```

---

# 🏗️ Architecture Diagram

```
User -> LLM Router -> MCP Router -> Tools -> Response
```

---

# 🧪 Example Queries

### **1. Weather Example**
```
Query: “Tell me the weather in San Francisco?”
→ MCP Router selects: Weather Tool
Answer: “The weather in San Francisco is 8°C with overcast clouds.”
```

### **2. Database Example**
```
Query: “How many employees joined last month?”
→ MCP Router selects: Database Tool
Answer: “2 employees joined last month.”
```

### **3. No Tool (Default Response)**
```
Query: “Explain how your system works”
→ No tool selected (default)
Answer: “I don’t have enough information to answer that.”
```

---

# 👤 Author

**Developed by: Shivam Nad**

---

## ✔️ You're all set!

