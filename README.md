# 🎬 CineFlow - Frontend

CineFlow Frontend is a Next.js application for a video streaming platform with video playback, authentication, and creator dashboard features.

It provides:
- video streaming with HLS support
- user authentication
- video upload interface
- creator dashboard
- responsive UI for desktop and mobile

---

# 🔗 Repositories

- Frontend Repository: https://github.com/Akshay-Jain-4357/CineFlow_Frontend.git
- Backend Repository: https://github.com/Akshay-Jain-4357/CineFlow.git

---

# 🚀 Features

- Clean and responsive UI
- JWT-based login and signup
- HLS video playback using Video.js
- Video upload with progress tracking
- Creator dashboard for managing videos
- Global state management using Zustand
- Mobile-friendly design

---

# 🛠 Tech Stack

- Next.js 14
- React
- Tailwind CSS
- Zustand
- Axios
- Video.js
- React Hot Toast

---

# ⚙️ Application Flow

```text
User Login/Register
        ↓
Fetch JWT Token
        ↓
Upload or Stream Videos
        ↓
Interact with Backend APIs


📦 Prerequisites

Make sure you have installed:

Node.js 18+
npm or bun
Backend server running locally
🔧 Setup
Clone the Repository
git clone https://github.com/Akshay-Jain-4357/CineFlow_Frontend.git
cd CineFlow_Frontend
Install Dependencies
npm install

or

bun install
Configure Environment Variables

Create a .env.local file:

NEXT_PUBLIC_BACKEND_URL=http://localhost:8080
▶️ Run the Application
npm run dev

or

bun dev

Frontend runs on:

http://localhost:3000
📂 Project Structure
app/
├── login/
├── signup/
├── dashboard/
└── page.js

components/
├── Navbar.js
├── VideoPlayer.js
└── VideoUpload.js

service/
├── api.js
└── authService.js

store/
└── index.js
🔐 Authentication

Authentication is handled using JWT tokens.

Protected routes require a valid authenticated session.

🚧 Future Improvements
Dark mode support
Better video recommendations
Playlist functionality
Watch history
Improved dashboard analytics
