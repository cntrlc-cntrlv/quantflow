Project Structure Overview
Frontend: Next.js 13 (App Router), TailwindCSS, Shadcn UI.
Backend: Python Flask (handling AI chat responses via Groq).
Database: Supabase (PostgreSQL).
Authentication: Supabase Auth (implied by configuration).
Startup Guide
1. Prerequisites
Ensure you have the following installed on your system:

Node.js (v18 or higher recommended)
Python (v3.8 or higher)
Git
2. Frontend Setup (Next.js)
The frontend is located in the root directory.

Install Dependencies: Open a terminal in the project root (e:\finai\Quantflow) and run:
powershell
npm install
Configure Environment Variables: Copy the example environment file to create your local interface config:
powershell
cp .env.local.example .env.local
Then, open .env.local and populate it with your Supabase credentials:
NEXT_PUBLIC_SUPABASE_URL: Your Supabase Project URL.
NEXT_PUBLIC_SUPABASE_ANON_KEY: Your Supabase Anon/Public Key.
Start the Development Server:
powershell
npm run dev
The frontend will be available at http://localhost:3000.
3. Backend Setup (Flask)
The backend is located in the flask_backend/ directory.

Activate Virtual Environment: A venv folder already exists in the root. Activate it:
powershell
.\venv\Scripts\Activate.ps1
Install Python Dependencies: Based on 
app.py
, you need to install the following packages:
powershell
pip install flask flask-cors groq python-dotenv
Configure Backend Environment: Navigate to the backend folder:
powershell
cd flask_backend
Ensure you have a 
.env
 file in this directory containing your Groq API key:
env
GROQ_API_KEY=your_groq_api_key_here
Start the Flask Server: From the flask_backend directory (or root, adjusting the path), run:
powershell
python app.py
The backend will start on http://localhost:5000.
Summary of Service URLs
Service	URL	Description
Frontend	http://localhost:3000	Main User Interface
Backend	http://localhost:5000	API for AI/Chat functionality
Notes
CORS: The Flask app uses CORS(app), which should allow valid requests from your frontend.
AI Route: The backend exposes POST /api/chat which streams responses using the llama-3.1-8b-instant model via Groq. Ensure your API key is valid.