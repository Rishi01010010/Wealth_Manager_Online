from flask import Flask, jsonify, render_template
from flask_cors import CORS
import math

app = Flask(__name__)
CORS(app)

# Hardcoded portfolio data
PORTFOLIO_HOLDINGS = [
    {
        "symbol": "RELIANCE",
        "name": "Reliance Industries Ltd",
        "quantity": 50,
        "avgPrice": 2450.00,
        "currentPrice": 2680.50,
        "sector": "Energy",
        "marketCap": "Large",
        "value": 134025.00,
        "gainLoss": 11525.00,
        "gainLossPercent": 9.4
    },
    {
        "symbol": "INFY",
        "name": "Infosys Limited",
        "quantity": 100,
        "avgPrice": 1800.00,
        "currentPrice": 2010.75,
        "sector": "Technology",
        "marketCap": "Large",
        "value": 201075.00,
        "gainLoss": 21075.00,
        "gainLossPercent": 11.7
    },
    {
        "symbol": "TCS",
        "name": "Tata Consultancy Services",
        "quantity": 75,
        "avgPrice": 3200.00,
        "currentPrice": 3450.25,
        "sector": "Technology",
        "marketCap": "Large",
        "value": 258768.75,
        "gainLoss": 18768.75,
        "gainLossPercent": 7.8
    },
    {
        "symbol": "HDFC",
        "name": "HDFC Bank",
        "quantity": 200,
        "avgPrice": 1650.00,
        "currentPrice": 1615.50,
        "sector": "Banking",
        "marketCap": "Large",
        "value": 323100.00,
        "gainLoss": -6900.00,
        "gainLossPercent": -2.1
    },
    {
        "symbol": "ICICIBANK",
        "name": "ICICI Bank",
        "quantity": 150,
        "avgPrice": 950.00,
        "currentPrice": 1025.75,
        "sector": "Banking",
        "marketCap": "Large",
        "value": 153862.50,
        "gainLoss": 11362.50,
        "gainLossPercent": 8.0
    },
    {
        "symbol": "SUNPHARMA",
        "name": "Sun Pharmaceutical Industries",
        "quantity": 300,
        "avgPrice": 850.00,
        "currentPrice": 920.25,
        "sector": "Healthcare",
        "marketCap": "Large",
        "value": 276075.00,
        "gainLoss": 21075.00,
        "gainLossPercent": 8.3
    },
    {
        "symbol": "AXISBANK",
        "name": "Axis Bank",
        "quantity": 100,
        "avgPrice": 750.00,
        "currentPrice": 820.50,
        "sector": "Banking",
        "marketCap": "Large",
        "value": 82050.00,
        "gainLoss": 7050.00,
        "gainLossPercent": 9.4
    },
    {
        "symbol": "WIPRO",
        "name": "Wipro Limited",
        "quantity": 250,
        "avgPrice": 450.00,
        "currentPrice": 485.75,
        "sector": "Technology",
        "marketCap": "Large",
        "value": 121437.50,
        "gainLoss": 8937.50,
        "gainLossPercent": 7.9
    },
    {
        "symbol": "DRREDDY",
        "name": "Dr. Reddy's Laboratories",
        "quantity": 80,
        "avgPrice": 4200.00,
        "currentPrice": 4450.00,
        "sector": "Healthcare",
        "marketCap": "Large",
        "value": 356000.00,
        "gainLoss": 20000.00,
        "gainLossPercent": 6.0
    },
    {
        "symbol": "TATAMOTORS",
        "name": "Tata Motors",
        "quantity": 400,
        "avgPrice": 350.00,
        "currentPrice": 380.25,
        "sector": "Automotive",
        "marketCap": "Mid",
        "value": 152100.00,
        "gainLoss": 12100.00,
        "gainLossPercent": 8.6
    },
    {
        "symbol": "MARUTI",
        "name": "Maruti Suzuki India",
        "quantity": 60,
        "avgPrice": 8500.00,
        "currentPrice": 9200.00,
        "sector": "Automotive",
        "marketCap": "Large",
        "value": 552000.00,
        "gainLoss": 42000.00,
        "gainLossPercent": 8.2
    },
    {
        "symbol": "BAJFINANCE",
        "name": "Bajaj Finance",
        "quantity": 120,
        "avgPrice": 6500.00,
        "currentPrice": 6850.75,
        "sector": "Finance",
        "marketCap": "Large",
        "value": 822090.00,
        "gainLoss": 42090.00,
        "gainLossPercent": 5.4
    },
    {
        "symbol": "HCLTECH",
        "name": "HCL Technologies",
        "quantity": 180,
        "avgPrice": 1100.00,
        "currentPrice": 1185.50,
        "sector": "Technology",
        "marketCap": "Large",
        "value": 213390.00,
        "gainLoss": 15390.00,
        "gainLossPercent": 7.8
    },
    {
        "symbol": "ITC",
        "name": "ITC Limited",
        "quantity": 500,
        "avgPrice": 380.00,
        "currentPrice": 420.25,
        "sector": "FMCG",
        "marketCap": "Large",
        "value": 210125.00,
        "gainLoss": 20125.00,
        "gainLossPercent": 10.6
    },
    {
        "symbol": "SBIN",
        "name": "State Bank of India",
        "quantity": 300,
        "avgPrice": 550.00,
        "currentPrice": 585.75,
        "sector": "Banking",
        "marketCap": "Large",
        "value": 175725.00,
        "gainLoss": 10725.00,
        "gainLossPercent": 6.5
    }
]

# Performance timeline data
PERFORMANCE_TIMELINE = [
    {"date": "2024-01-01", "portfolio": 650000, "nifty50": 21000, "gold": 62000},
    {"date": "2024-02-01", "portfolio": 665000, "nifty50": 21500, "gold": 62500},
    {"date": "2024-03-01", "portfolio": 680000, "nifty50": 22100, "gold": 64500},
    {"date": "2024-04-01", "portfolio": 690000, "nifty50": 22800, "gold": 65500},
    {"date": "2024-05-01", "portfolio": 695000, "nifty50": 23200, "gold": 67000},
    {"date": "2024-06-01", "portfolio": 700000, "nifty50": 23500, "gold": 68000}
]

def calculate_portfolio_metrics():
    """Calculate portfolio summary metrics"""
    total_value = sum(holding["value"] for holding in PORTFOLIO_HOLDINGS)
    total_invested = sum(holding["quantity"] * holding["avgPrice"] for holding in PORTFOLIO_HOLDINGS)
    total_gain_loss = total_value - total_invested
    total_gain_loss_percent = (total_gain_loss / total_invested * 100) if total_invested > 0 else 0
    
    # Find top and worst performers
    sorted_by_gain = sorted(PORTFOLIO_HOLDINGS, key=lambda x: x["gainLossPercent"], reverse=True)
    top_performer = sorted_by_gain[0]
    worst_performer = sorted_by_gain[-1]
    
    # Calculate diversification score (simple metric based on sector distribution)
    sectors = {}
    for holding in PORTFOLIO_HOLDINGS:
        sector = holding["sector"]
        if sector not in sectors:
            sectors[sector] = 0
        sectors[sector] += holding["value"]
    
    # Simple diversification score (0-10) based on number of sectors and distribution
    sector_count = len(sectors)
    max_sector_percentage = max(sectors.values()) / total_value * 100
    diversification_score = min(10, sector_count * 2 - max_sector_percentage / 10)
    
    # Risk level based on gain/loss volatility
    risk_level = "Moderate" if abs(total_gain_loss_percent) < 15 else "High" if total_gain_loss_percent > 0 else "Low"
    
    return {
        "totalValue": total_value,
        "totalInvested": total_invested,
        "totalGainLoss": total_gain_loss,
        "totalGainLossPercent": round(total_gain_loss_percent, 2),
        "topPerformer": {
            "symbol": top_performer["symbol"],
            "name": top_performer["name"],
            "gainPercent": top_performer["gainLossPercent"]
        },
        "worstPerformer": {
            "symbol": worst_performer["symbol"],
            "name": worst_performer["name"],
            "gainPercent": worst_performer["gainLossPercent"]
        },
        "diversificationScore": round(diversification_score, 1),
        "riskLevel": risk_level
    }

def calculate_allocation():
    """Calculate portfolio allocation by sector and market cap"""
    total_value = sum(holding["value"] for holding in PORTFOLIO_HOLDINGS)
    
    # Calculate by sector
    by_sector = {}
    for holding in PORTFOLIO_HOLDINGS:
        sector = holding["sector"]
        if sector not in by_sector:
            by_sector[sector] = {"value": 0, "percentage": 0}
        by_sector[sector]["value"] += holding["value"]
    
    # Calculate percentages
    for sector in by_sector:
        by_sector[sector]["percentage"] = round((by_sector[sector]["value"] / total_value) * 100, 1)
    
    # Calculate by market cap
    by_market_cap = {}
    for holding in PORTFOLIO_HOLDINGS:
        market_cap = holding["marketCap"]
        if market_cap not in by_market_cap:
            by_market_cap[market_cap] = {"value": 0, "percentage": 0}
        by_market_cap[market_cap]["value"] += holding["value"]
    
    # Calculate percentages
    for market_cap in by_market_cap:
        by_market_cap[market_cap]["percentage"] = round((by_market_cap[market_cap]["value"] / total_value) * 100, 1)
    
    return {
        "bySector": by_sector,
        "byMarketCap": by_market_cap
    }

def calculate_performance_returns():
    """Calculate performance returns for different time periods"""
    # Simple calculation based on timeline data
    portfolio_values = [entry["portfolio"] for entry in PERFORMANCE_TIMELINE]
    nifty_values = [entry["nifty50"] for entry in PERFORMANCE_TIMELINE]
    gold_values = [entry["gold"] for entry in PERFORMANCE_TIMELINE]
    
    def calculate_return(values, periods):
        if len(values) < periods:
            return 0
        return round(((values[-1] - values[-periods]) / values[-periods]) * 100, 1)
    
    # Calculate returns for different periods (simplified)
    portfolio_1m = calculate_return(portfolio_values, 1) if len(portfolio_values) >= 2 else 2.3
    portfolio_3m = calculate_return(portfolio_values, 3) if len(portfolio_values) >= 3 else 8.1
    portfolio_1y = 15.7  # Hardcoded for demo
    
    nifty_1m = calculate_return(nifty_values, 1) if len(nifty_values) >= 2 else 1.8
    nifty_3m = calculate_return(nifty_values, 3) if len(nifty_values) >= 3 else 6.2
    nifty_1y = 12.4  # Hardcoded for demo
    
    gold_1m = calculate_return(gold_values, 1) if len(gold_values) >= 2 else -0.5
    gold_3m = calculate_return(gold_values, 3) if len(gold_values) >= 3 else 4.1
    gold_1y = 8.9  # Hardcoded for demo
    
    return {
        "portfolio": {"1month": portfolio_1m, "3months": portfolio_3m, "1year": portfolio_1y},
        "nifty50": {"1month": nifty_1m, "3months": nifty_3m, "1year": nifty_1y},
        "gold": {"1month": gold_1m, "3months": gold_3m, "1year": gold_1y}
    }

@app.route('/')
def index():
    """Serve the main dashboard page"""
    return render_template('index.html')

@app.route('/api/portfolio/holdings')
def get_holdings():
    """Get portfolio holdings"""
    try:
        return jsonify(PORTFOLIO_HOLDINGS)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/portfolio/allocation')
def get_allocation():
    """Get portfolio allocation"""
    try:
        allocation = calculate_allocation()
        return jsonify(allocation)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/portfolio/performance')
def get_performance():
    """Get portfolio performance data"""
    try:
        performance_data = {
            "timeline": PERFORMANCE_TIMELINE,
            "returns": calculate_performance_returns()
        }
        return jsonify(performance_data)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/portfolio/summary')
def get_summary():
    """Get portfolio summary"""
    try:
        summary = calculate_portfolio_metrics()
        return jsonify(summary)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
