# StoreHub – E-Commerce Frontend

A modern and responsive e-commerce frontend built with **React.js** and **Tailwind CSS**, designed to provide a simple and user-friendly online shopping experience.

## Tech Stack

- React.js
- JavaScript
- Tailwind CSS
- React Router DOM
- Axios
- Font Awesome
- Vite

## Features

### Customer
- User registration and login
- Browse products
- View product details
- Shopping cart management
- Checkout and shipping details
- Online payment with Razorpay
- View order history

### Admin
- Admin dashboard
- Product management
- Category management
- Order management

## Project Structure

```text
src/
├── api/
│   └── axios.js
├── assets/
├── components/
│   ├── Navbar/
│   └── Footer/
├── context/
│   └── AuthContext.jsx
├── pages/
│   ├── Home/
│   ├── Login/
│   └── Register/
├── App.jsx
├── main.jsx
└── index.css
```

## Installation

1. Clone the repository:

```bash
git clone https://github.com/inderjitgiri15042002/storehub-frontend.git
```

2. Navigate to the project directory:

```bash
cd storehub-frontend
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the project root:

```env
VITE_API_URL=http://localhost:4000/api
```

5. Start the development server:

```bash
npm run dev
```

## Backend

StoreHub frontend connects to the StoreHub backend API.

**Backend Repository:**  
https://github.com/inderjitgiri15042002/Storehub-backend

## Environment Variables

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API base URL |

## Status

Frontend development is in progress.

## Author

**Inderjit Giri**
