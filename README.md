**Fashion Hub** is a responsive full-stack e-commerce web application  project. It provides multi-category product browsing, 
a shopping cart interface, user sign-in layout, and a Node.js backend API server.

## Features
- **Multi-Category Storefront:** Dedicated pages for **Men, Women, Kids, Beauty, and Electronics**.
- **Responsive UI:** Built with CSS3 media queries for smooth viewing across desktop and mobile screens.
- **Shopping Cart Page (`cart.html`):** Displays selected products with images, details, and pricing layout.
- **User Sign-In Interface (`signin.html`):** Clean front-end authentication form layout.
- **Node.js Backend (`server.js`):** Local HTTP API server running on `localhost:5000` handling REST requests.

##  Project Structure
```text
Ecomerce-Website/
│
├── 📄 Frontend Pages (HTML)
│   ├── index.html                    # Main homepage & featured showcase
│   ├── Men.html                      # Men's wear category page
│   ├── Women.html                    # Women's wear category page
│   ├── Kids.html                     # Kids' wear category page
│   ├── Beauty.html                   # Beauty products category page
│   ├── Electronics.html              # Electronics category page
│   ├── cart.html                     # Shopping cart page
│   └── signin.html                   # User sign-in page
│
├── 🎨 Styling & Logic
│   ├── style.css                     # Global styles & responsive media queries
│   └── script.js                     # Frontend interactivity & DOM manipulation
│
├── ⚙️ Backend Server
│   └── server.js                     # Node.js server (runs on port 5000)
│
├── 🖼️ Assets
│   └── images/                       # Local product & banner images
│

└── README.md                         # Project documentation
```
