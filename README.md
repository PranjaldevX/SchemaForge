# SchemaForge

**SchemaForge** is a premium, visual node-based database schema designer built for modern developers. 
Instead of manually typing out ORM classes, database schemas, and foreign key constraints, you can draw your database architecture on an interactive canvas and instantly generate production-ready code.

Built for the **Reverie Hacks 2026** Hackathon.

## 🚀 Features

- **Visual Architecture**: Drag-and-drop canvas to visually design tables and columns.
- **Advanced Constraints**: Native support for Primary Keys, Foreign Keys, Not Null, Unique, Defaults, and Composite Unique constraints.
- **Multi-Framework Export**: Instantly export your visual graph to:
  - Python (SQLAlchemy)
  - Node.js (Prisma)
  - Raw PostgreSQL
- **Premium UI**: Deep dark theme with glassmorphism, glowing accents, and a simulated terminal for code generation.

## 🛠 Tech Stack

- **Frontend**: React, Vite, React Flow
- **Backend**: Python, FastAPI, Pydantic
- **Package Manager**: `uv` (Python) and `npm` (Node.js)

## 🚦 Getting Started

1. **Start the Backend**
   ```bash
   cd backend
   uv run uvicorn main:app --reload --port 8000
   ```

2. **Start the Frontend**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

3. **Open the App**: Navigate to `http://localhost:5173` in your browser.
