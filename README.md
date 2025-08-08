# WealthManager.online - Portfolio Analytics Dashboard

A comprehensive portfolio analytics dashboard built with Python Flask backend and vanilla HTML/CSS/JavaScript frontend. This application provides investors with a detailed view of their investment portfolio including holdings, allocation, performance metrics, and insights.

## 🚀 Features

### Backend API Endpoints
- **GET /api/portfolio/holdings** - Complete list of stock investments
- **GET /api/portfolio/allocation** - Asset distribution by sectors and market cap
- **GET /api/portfolio/performance** - Historical performance vs benchmarks
- **GET /api/portfolio/summary** - Key portfolio metrics and insights

### Frontend Dashboard
- **Portfolio Overview Cards** - Total value, gain/loss, performance, holdings count
- **Asset Allocation Visualizations** - Interactive pie/donut charts for sector and market cap distribution
- **Holdings Table** - Sortable and searchable table with all stock details
- **Performance Comparison Chart** - Timeline visualization comparing portfolio vs Nifty 50 vs Gold
- **Portfolio Insights** - Top/worst performers, diversification score, risk level

### Interactive Features
- ✅ Responsive design for desktop and mobile
- ✅ Real-time search and filtering
- ✅ Sortable table columns
- ✅ Interactive charts with hover effects
- ✅ Color-coded performance indicators
- ✅ Loading states and error handling
- ✅ Modern glassmorphism UI design

## 🛠️ Technology Stack

- **Backend**: Python Flask
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Charts**: Chart.js
- **Styling**: Custom CSS with modern design patterns
- **Data**: Hardcoded realistic Indian stock data

## 📦 Installation & Setup

### Prerequisites
- Python 3.7 or higher
- pip (Python package installer)

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd portfolio-analytics-dashboard/portfolio_dashboard/backend
```

### Step 2: Install Dependencies
```bash
pip install -r requirements.txt
```

### Step 3: Run the Application
```bash
python app.py
```

### Step 4: Access the Dashboard
Open your web browser and navigate to:
```
http://localhost:5000
```

## 📊 Sample Data

The application includes realistic Indian stock data with:
- 15 popular Indian stocks (RELIANCE, INFY, TCS, HDFC, etc.)
- Realistic purchase prices and current prices
- Multiple sectors (Technology, Banking, Energy, Healthcare, etc.)
- Market cap classifications (Large, Mid, Small)
- Historical performance data for charts

## 🎨 UI/UX Features

### Modern Design
- Glassmorphism effects with backdrop blur
- Gradient backgrounds and smooth animations
- Responsive grid layouts
- Hover effects and transitions

### Color Coding
- Green for positive performance
- Red for negative performance
- Consistent color scheme throughout

### Mobile Responsive
- Adaptive layouts for different screen sizes
- Touch-friendly interface elements
- Optimized table scrolling on mobile

## 🔧 API Documentation

### Portfolio Holdings
```http
GET /api/portfolio/holdings
```
Returns complete list of user's stock investments with details like symbol, name, quantity, prices, gains/losses, sector, and market cap.

### Portfolio Allocation
```http
GET /api/portfolio/allocation
```
Returns asset distribution by sectors and market cap with values and percentages.

### Portfolio Performance
```http
GET /api/portfolio/performance
```
Returns historical performance timeline and comparison returns against benchmarks.

### Portfolio Summary
```http
GET /api/portfolio/summary
```
Returns key portfolio metrics including total value, gains/losses, top/worst performers, diversification score, and risk level.

## 📱 Responsive Design

The dashboard is fully responsive and works seamlessly on:
- Desktop computers (1200px+)
- Tablets (768px - 1199px)
- Mobile phones (320px - 767px)

## 🎯 Key Features Implemented

### ✅ Portfolio Overview Cards
- Total Portfolio Value with prominent display
- Total Gain/Loss with color coding
- Portfolio Performance percentage
- Number of Holdings count

### ✅ Asset Allocation Visualizations
- Sector Distribution (doughnut chart)
- Market Cap Distribution (pie chart)
- Interactive hover effects showing exact values
- Percentage breakdowns

### ✅ Holdings Table/Grid
- Sortable columns (symbol, value, gain/loss, percentage, sector)
- Search functionality for quick stock finding
- Color coding for positive/negative performance
- Responsive design with horizontal scrolling

### ✅ Performance Comparison Chart
- Timeline visualization of portfolio vs benchmarks
- Interactive chart with hover tooltips
- Performance metrics for 1 month, 3 months, 1 year
- Smooth line chart with multiple datasets

### ✅ Portfolio Insights
- Top performing stock highlighting
- Worst performing stock display
- Diversification score (0-10 scale)
- Risk level assessment

## 🔍 Error Handling

- Graceful API error handling with user-friendly messages
- Loading states during data fetching
- Modal dialogs for error display
- Fallback content for failed requests

## 🎨 Design Philosophy

The application follows modern web design principles:
- **Minimalism**: Clean, uncluttered interface
- **Accessibility**: High contrast ratios and readable fonts
- **Performance**: Optimized loading and smooth animations
- **User Experience**: Intuitive navigation and clear information hierarchy

## 🚀 Deployment

### Local Development
```bash
python app.py
```

### Production Deployment
For production deployment, consider using:
- Gunicorn as WSGI server
- Nginx as reverse proxy
- Environment variables for configuration
- SSL certificates for HTTPS

## 📝 AI Tools Used

This project was developed with assistance from AI tools:
- **Code Generation**: AI helped generate the initial Flask application structure
- **UI Design**: AI assisted with modern CSS styling and responsive design
- **JavaScript Logic**: AI helped implement chart functionality and data handling
- **Documentation**: AI assisted in creating comprehensive README and code comments

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is created for educational and demonstration purposes.

## 📞 Support

For any questions or issues, please refer to the code comments or create an issue in the repository.

---

**Built with ❤️ using Python Flask and Vanilla JavaScript**
