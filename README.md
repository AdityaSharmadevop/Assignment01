"# Spice Darbar Restaurant Website

A beautiful restaurant website for \"Spice Darbar\" - an authentic Indian cuisine restaurant. The website is built with **separated HTML, CSS, and JavaScript files** with a **FastAPI backend** for managing reservations.

## 📁 Project Structure

```
/app/restaurant/
├── index.html          # Main HTML structure
├── styles.css          # All styling (extracted from original)
├── script.js           # JavaScript logic + API integration
├── server.py           # Python HTTP server to serve static files
└── README.md           # This file

/app/backend/
└── server.py           # FastAPI backend with reservation APIs
```

## 🚀 Features

### Frontend (Static Website)
- **Home Page**: Hero section, restaurant heritage, features
- **Menu Page**: Categorized menu (Starters, Mains, Breads & Rice, Desserts, Drinks)
- **Reservation Page**: Complete booking form with validation
- **Admin Page**: View all reservations submitted

### Backend (FastAPI + MongoDB)
- **POST /api/reservations**: Submit new reservations
- **GET /api/reservations**: Retrieve all reservations (for admin)

## 🌐 Access the Website

- **Restaurant Website**: http://localhost:8082/
- **Backend API**: http://localhost:8001/api/

## 📝 How to Use

### View the Restaurant Website
1. Open your browser
2. Navigate to `http://localhost:8082/`
3. Browse through Home, Menu, Reserve, and Admin pages

### Make a Reservation
1. Click on \"Reserve\" in the navigation
2. Fill in personal details (name, email, phone, address)
3. Select booking details (date, timing, guests, occasion, seating)
4. Add any special requests
5. Click \"Confirm Reservation Request\"
6. The reservation will be saved to the database

### View All Reservations (Admin)
1. Click on \"Admin\" in the navigation
2. Click \"Refresh Reservations\" button
3. All submitted reservations will be displayed in cards

## 🛠️ Technical Details

### File Separation
The original single HTML file has been separated into:

**index.html**
- Clean HTML structure
- No embedded styles or scripts
- Links to external CSS and JS files

**styles.css**
- All CSS extracted from `<style>` tags
- Maintains exact same styling
- Organized by sections (nav, hero, menu, reservation, admin)

**script.js**
- Page navigation logic
- Menu tab switching
- Form submission with API integration
- Admin panel for viewing reservations
- Fetch API calls to backend

### Backend API Endpoints

**1. Create Reservation**
```bash
POST /api/reservations
Content-Type: application/json

{
  \"firstName\": \"Rajesh\",
  \"lastName\": \"Kumar\",
  \"email\": \"rajesh@example.com\",
  \"phone\": \"+91 98765 43210\",
  \"date\": \"2025-08-25\",
  \"timing\": \"7:00 PM\",
  \"guests\": \"4 Guests\",
  \"occasion\": \"Birthday\",
  \"seating\": \"Rooftop Terrace\",
  \"specialRequests\": \"Birthday cake needed\"
}
```

**2. Get All Reservations**
```bash
GET /api/reservations
```

### Database
- **MongoDB** collection: `reservations`
- Stores all reservation data with unique IDs
- Includes timestamp for each reservation

## 🧪 Testing

### Test Backend API with curl

**Create a reservation:**
```bash
curl -X POST http://localhost:8001/api/reservations \
  -H \"Content-Type: application/json\" \
  -d '{
    \"firstName\": \"Test\",
    \"lastName\": \"User\",
    \"email\": \"test@example.com\",
    \"phone\": \"+91 12345 67890\",
    \"date\": \"2025-09-01\",
    \"timing\": \"8:00 PM\",
    \"guests\": \"2 Guests\",
    \"occasion\": \"Anniversary\",
    \"seating\": \"No preference\",
    \"specialRequests\": \"Window seat if possible\"
  }'
```

**Get all reservations:**
```bash
curl http://localhost:8001/api/reservations
```

## 🎨 Design Features

- **Authentic Indian Theme**: Saffron, maroon, and cream color palette
- **Google Fonts**: Playfair Display (headings) + Poppins (body)
- **Responsive Layout**: Grid-based design
- **Smooth Animations**: Page transitions and hover effects
- **Beautiful Typography**: Traditional yet modern feel

## 📦 Services Running

All services are managed by **Supervisor**:
- `restaurant` - Static file server (Port 8082)
- `backend` - FastAPI server (Port 8001)
- `mongodb` - Database

### Restart Services
```bash
# Restart restaurant server
sudo supervisorctl restart restaurant

# Restart backend
sudo supervisorctl restart backend

# Check status
sudo supervisorctl status
```

## 📋 Menu Categories

The menu stays **static in HTML** and includes:
- **Starters**: Paneer Tikka, Chicken Seekh Kebab, Dahi Puri Chaat, etc.
- **Main Course**: Butter Chicken, Dal Makhani, Laal Maas, Biryani, etc.
- **Breads & Rice**: Butter Naan, Bajra Roti, Zafrani Pulao, etc.
- **Desserts**: Gulab Jamun, Rasmalai, Ghevar, Kulfi Falooda, etc.
- **Drinks**: Masala Chai, Sweet Lassi, Jaljeera, Thandai, etc.

## 🔒 CORS Configuration

Backend has CORS enabled to allow the frontend to make API calls from different origins.

---

**Enjoy exploring the Spice Darbar Restaurant Website! 🍛✨**
"