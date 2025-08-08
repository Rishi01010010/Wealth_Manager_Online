// Global variables
let portfolioData = {};
let holdingsData = [];
let allocationData = {};
let performanceData = {};
let summaryData = {};

// Chart instances
let sectorChart = null;
let marketCapChart = null;
let performanceChart = null;

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
});

async function initializeDashboard() {
    try {
        showLoading();
        
        // Fetch all data in parallel
        const [holdings, allocation, performance, summary] = await Promise.all([
            fetchData('/api/portfolio/holdings'),
            fetchData('/api/portfolio/allocation'),
            fetchData('/api/portfolio/performance'),
            fetchData('/api/portfolio/summary')
        ]);
        
        // Store data globally
        holdingsData = holdings;
        allocationData = allocation;
        performanceData = performance;
        summaryData = summary;
        
        // Update UI
        updateOverviewCards();
        updateHoldingsTable();
        createCharts();
        updatePerformanceMetrics();
        updateInsights();
        
        hideLoading();
        
        // Initialize search and sort functionality
        initializeTableControls();
        
    } catch (error) {
        console.error('Error initializing dashboard:', error);
        showError('Failed to load portfolio data. Please try again.');
        hideLoading();
    }
}

async function fetchData(endpoint) {
    try {
        const response = await fetch(endpoint);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error(`Error fetching data from ${endpoint}:`, error);
        throw error;
    }
}

function updateOverviewCards() {
    // Update total value
    document.getElementById('totalValue').textContent = formatCurrency(summaryData.totalValue);
    
    // Update total gain/loss
    const totalGainLossElement = document.getElementById('totalGainLoss');
    const totalGainLossPercentElement = document.getElementById('totalGainLossPercent');
    
    totalGainLossElement.textContent = formatCurrency(summaryData.totalGainLoss);
    totalGainLossPercentElement.textContent = `${summaryData.totalGainLossPercent}%`;
    
    if (summaryData.totalGainLoss >= 0) {
        totalGainLossElement.classList.add('positive');
        totalGainLossPercentElement.classList.add('positive');
        totalGainLossElement.classList.remove('negative');
        totalGainLossPercentElement.classList.remove('negative');
    } else {
        totalGainLossElement.classList.add('negative');
        totalGainLossPercentElement.classList.add('negative');
        totalGainLossElement.classList.remove('positive');
        totalGainLossPercentElement.classList.remove('positive');
    }
    
    // Update performance percentage
    document.getElementById('performancePercent').textContent = `${summaryData.totalGainLossPercent}%`;
    
    // Update holdings count
    document.getElementById('holdingsCount').textContent = holdingsData.length;
}

function updateHoldingsTable() {
    const tableBody = document.getElementById('holdingsTableBody');
    tableBody.innerHTML = '';
    
    holdingsData.forEach(holding => {
        const row = document.createElement('tr');
        
        const gainLossClass = holding.gainLoss >= 0 ? 'positive' : 'negative';
        const gainLossPercentClass = holding.gainLossPercent >= 0 ? 'positive' : 'negative';
        
        row.innerHTML = `
            <td><strong>${holding.symbol}</strong></td>
            <td>${holding.name}</td>
            <td>${holding.quantity.toLocaleString()}</td>
            <td>₹${holding.avgPrice.toLocaleString()}</td>
            <td>₹${holding.currentPrice.toLocaleString()}</td>
            <td>₹${holding.value.toLocaleString()}</td>
            <td class="${gainLossClass}">₹${holding.gainLoss.toLocaleString()}</td>
            <td class="${gainLossPercentClass}">${holding.gainLossPercent}%</td>
            <td>${holding.sector}</td>
            <td>${holding.marketCap}</td>
        `;
        
        tableBody.appendChild(row);
    });
}

function createCharts() {
    createSectorChart();
    createMarketCapChart();
    createPerformanceChart();
}

function createSectorChart() {
    const ctx = document.getElementById('sectorChart').getContext('2d');
    
    const sectors = Object.keys(allocationData.bySector);
    const values = sectors.map(sector => allocationData.bySector[sector].value);
    const percentages = sectors.map(sector => allocationData.bySector[sector].percentage);
    
    const colors = [
        '#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe',
        '#00f2fe', '#43e97b', '#38f9d7', '#fa709a', '#fee140'
    ];
    
    sectorChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: sectors.map(sector => `${sector} (${allocationData.bySector[sector].percentage}%)`),
            datasets: [{
                data: values,
                backgroundColor: colors.slice(0, sectors.length),
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true,
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = formatCurrency(context.parsed);
                            const percentage = percentages[context.dataIndex];
                            return `${label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

function createMarketCapChart() {
    const ctx = document.getElementById('marketCapChart').getContext('2d');
    
    const marketCaps = Object.keys(allocationData.byMarketCap);
    const values = marketCaps.map(cap => allocationData.byMarketCap[cap].value);
    const percentages = marketCaps.map(cap => allocationData.byMarketCap[cap].percentage);
    
    const colors = ['#667eea', '#764ba2', '#f093fb'];
    
    marketCapChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: marketCaps.map(cap => `${cap} (${allocationData.byMarketCap[cap].percentage}%)`),
            datasets: [{
                data: values,
                backgroundColor: colors.slice(0, marketCaps.length),
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true,
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = formatCurrency(context.parsed);
                            const percentage = percentages[context.dataIndex];
                            return `${label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

function createPerformanceChart() {
    const ctx = document.getElementById('performanceChart').getContext('2d');
    
    const labels = performanceData.timeline.map(item => {
        const date = new Date(item.date);
        return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    });
    
    const portfolioData = performanceData.timeline.map(item => item.portfolio);
    const niftyData = performanceData.timeline.map(item => item.nifty50);
    const goldData = performanceData.timeline.map(item => item.gold);
    
    performanceChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Portfolio',
                    data: portfolioData,
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'Nifty 50',
                    data: niftyData,
                    borderColor: '#764ba2',
                    backgroundColor: 'rgba(118, 75, 162, 0.1)',
                    borderWidth: 3,
                    fill: false,
                    tension: 0.4
                },
                {
                    label: 'Gold',
                    data: goldData,
                    borderColor: '#f093fb',
                    backgroundColor: 'rgba(240, 147, 251, 0.1)',
                    borderWidth: 3,
                    fill: false,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            const label = context.dataset.label || '';
                            const value = formatCurrency(context.parsed.y);
                            return `${label}: ${value}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    }
                },
                y: {
                    beginAtZero: false,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    },
                    ticks: {
                        callback: function(value) {
                            return formatCurrency(value);
                        }
                    }
                }
            },
            interaction: {
                mode: 'nearest',
                axis: 'x',
                intersect: false
            }
        }
    });
}

function updatePerformanceMetrics() {
    const returns = performanceData.returns;
    
    // Update 1 month returns
    document.getElementById('portfolio1m').textContent = `${returns.portfolio['1month']}%`;
    document.getElementById('nifty1m').textContent = `${returns.nifty50['1month']}%`;
    document.getElementById('gold1m').textContent = `${returns.gold['1month']}%`;
    
    // Update 3 months returns
    document.getElementById('portfolio3m').textContent = `${returns.portfolio['3months']}%`;
    document.getElementById('nifty3m').textContent = `${returns.nifty50['3months']}%`;
    document.getElementById('gold3m').textContent = `${returns.gold['3months']}%`;
    
    // Update 1 year returns
    document.getElementById('portfolio1y').textContent = `${returns.portfolio['1year']}%`;
    document.getElementById('nifty1y').textContent = `${returns.nifty50['1year']}%`;
    document.getElementById('gold1y').textContent = `${returns.gold['1year']}%`;
    
    // Add color classes
    addColorClasses('portfolio1m', returns.portfolio['1month']);
    addColorClasses('nifty1m', returns.nifty50['1month']);
    addColorClasses('gold1m', returns.gold['1month']);
    addColorClasses('portfolio3m', returns.portfolio['3months']);
    addColorClasses('nifty3m', returns.nifty50['3months']);
    addColorClasses('gold3m', returns.gold['3months']);
    addColorClasses('portfolio1y', returns.portfolio['1year']);
    addColorClasses('nifty1y', returns.nifty50['1year']);
    addColorClasses('gold1y', returns.gold['1year']);
}

function addColorClasses(elementId, value) {
    const element = document.getElementById(elementId);
    element.classList.remove('positive', 'negative');
    element.classList.add(value >= 0 ? 'positive' : 'negative');
}

function updateInsights() {
    // Update top performer
    document.getElementById('topPerformerSymbol').textContent = summaryData.topPerformer.symbol;
    document.getElementById('topPerformerName').textContent = summaryData.topPerformer.name;
    document.getElementById('topPerformerGain').textContent = `${summaryData.topPerformer.gainPercent}%`;
    
    // Update worst performer
    document.getElementById('worstPerformerSymbol').textContent = summaryData.worstPerformer.symbol;
    document.getElementById('worstPerformerName').textContent = summaryData.worstPerformer.name;
    document.getElementById('worstPerformerGain').textContent = `${summaryData.worstPerformer.gainPercent}%`;
    
    // Update diversification score
    document.getElementById('diversificationScore').textContent = summaryData.diversificationScore;
    
    // Update risk level
    document.getElementById('riskLevel').textContent = summaryData.riskLevel;
}

function initializeTableControls() {
    const searchInput = document.getElementById('searchInput');
    const sortSelect = document.getElementById('sortSelect');
    
    searchInput.addEventListener('input', filterHoldings);
    sortSelect.addEventListener('change', sortHoldings);
}

function filterHoldings() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const tableBody = document.getElementById('holdingsTableBody');
    const rows = tableBody.getElementsByTagName('tr');
    
    for (let row of rows) {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm) ? '' : 'none';
    }
}

function sortHoldings() {
    const sortBy = document.getElementById('sortSelect').value;
    const tableBody = document.getElementById('holdingsTableBody');
    const rows = Array.from(tableBody.getElementsByTagName('tr'));
    
    rows.sort((a, b) => {
        let aValue, bValue;
        
        switch (sortBy) {
            case 'symbol':
                aValue = a.cells[0].textContent;
                bValue = b.cells[0].textContent;
                return aValue.localeCompare(bValue);
                
            case 'value':
                aValue = parseFloat(a.cells[5].textContent.replace(/[₹,]/g, ''));
                bValue = parseFloat(b.cells[5].textContent.replace(/[₹,]/g, ''));
                return bValue - aValue;
                
            case 'gainLoss':
                aValue = parseFloat(a.cells[6].textContent.replace(/[₹,]/g, ''));
                bValue = parseFloat(b.cells[6].textContent.replace(/[₹,]/g, ''));
                return bValue - aValue;
                
            case 'gainLossPercent':
                aValue = parseFloat(a.cells[7].textContent.replace('%', ''));
                bValue = parseFloat(b.cells[7].textContent.replace('%', ''));
                return bValue - aValue;
                
            case 'sector':
                aValue = a.cells[8].textContent;
                bValue = b.cells[8].textContent;
                return aValue.localeCompare(bValue);
                
            default:
                return 0;
        }
    });
    
    // Re-append sorted rows
    rows.forEach(row => tableBody.appendChild(row));
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

function showLoading() {
    document.getElementById('loadingOverlay').classList.remove('hidden');
}

function hideLoading() {
    document.getElementById('loadingOverlay').classList.add('hidden');
}

function showError(message) {
    document.getElementById('errorMessage').textContent = message;
    document.getElementById('errorModal').style.display = 'flex';
}

function closeErrorModal() {
    document.getElementById('errorModal').style.display = 'none';
}

// Close modal when clicking outside
document.getElementById('errorModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeErrorModal();
    }
});

// Handle window resize for responsive charts
window.addEventListener('resize', function() {
    if (sectorChart) sectorChart.resize();
    if (marketCapChart) marketCapChart.resize();
    if (performanceChart) performanceChart.resize();
});
