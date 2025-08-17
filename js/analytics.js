/* CIVIX Portal - Analytics JavaScript Functions */
/* Market Insights Dashboard functionality */

// Global variables for analytics
var chartData = {};
var currentProduct = 'citrus';
var currentPeriod = '7days';

// Initialize analytics page
function initAnalytics() {
    updateSyncStatus();
    loadChartData();
    updateChart();
    loadRegionalData();
    generateCorrelationMatrix();
    updateAnalyticsStats();
}

// Load chart data for selected product and period
function loadChartData() {
    // Simulated data generation for different products and periods
    var products = {
        'citrus': generatePriceData(25.50, 0.15, getCurrentPeriodDays()),
        'sugarcane': generatePriceData(18.20, 0.22, getCurrentPeriodDays()),
        'electronics': generatePriceData(450.00, 0.08, getCurrentPeriodDays())
    };
    
    chartData = products;
}

// Generate sample price data with realistic fluctuations
function generatePriceData(basePrice, volatility, days) {
    var data = [];
    var currentPrice = basePrice;
    
    for (var i = 0; i < days; i++) {
        // Add random fluctuation
        var change = (Math.random() - 0.5) * 2 * volatility * basePrice;
        currentPrice += change;
        
        // Ensure price doesn't go negative
        if (currentPrice < basePrice * 0.5) {
            currentPrice = basePrice * 0.5;
        }
        
        data.push({
            day: i + 1,
            price: Math.round(currentPrice * 100) / 100,
            date: getDateString(i)
        });
    }
    
    return data;
}

// Get number of days for current period
function getCurrentPeriodDays() {
    var period = document.getElementById('chartPeriod').value;
    switch(period) {
        case '7days': return 7;
        case '30days': return 30;
        case '90days': return 90;
        case '1year': return 365;
        default: return 7;
    }
}

// Get date string for chart data
function getDateString(daysAgo) {
    var date = new Date();
    date.setDate(date.getDate() - daysAgo);
    return (date.getMonth() + 1) + '/' + date.getDate();
}

// Update chart display
function updateChart() {
    var product = document.getElementById('chartProduct').value;
    var period = document.getElementById('chartPeriod').value;
    currentProduct = product;
    currentPeriod = period;
    
    // Update chart title
    var titles = {
        'citrus': '🍊 Citrus Price Trends',
        'sugarcane': '🌾 Sugarcane Price Trends',
        'electronics': '📱 Electronics Price Trends'
    };
    
    var periodTexts = {
        '7days': 'Last 7 Days',
        '30days': 'Last 30 Days',
        '90days': 'Last 90 Days',
        '1year': 'Last Year'
    };
    
    document.getElementById('chartTitle').innerHTML = titles[product] + ' - ' + periodTexts[period];
    
    // Generate ASCII chart
    generateASCIIChart(product);
    
    // Update statistics
    updateChartStats(product);
}

// Generate ASCII chart visualization
function generateASCIIChart(product) {
    var data = chartData[product];
    if (!data) return;
    
    var chartDisplay = document.getElementById('chartDisplay');
    var chart = '';
    
    // Find min and max values for scaling
    var prices = data.map(function(d) { return d.price; });
    var minPrice = Math.min.apply(Math, prices);
    var maxPrice = Math.max.apply(Math, prices);
    var range = maxPrice - minPrice;
    
    // Chart header
    chart += 'Price ($)\n';
    chart += '   ' + maxPrice.toFixed(2) + ' ┤\n';
    
    // Generate chart lines (10 levels)
    for (var level = 9; level >= 0; level--) {
        var threshold = minPrice + (range * level / 9);
        chart += '   ' + threshold.toFixed(2) + ' ┤';
        
        for (var i = 0; i < Math.min(data.length, 50); i++) {
            var price = data[i].price;
            if (price >= threshold) {
                if (price >= minPrice + range * 0.8) chart += '█';
                else if (price >= minPrice + range * 0.6) chart += '▓';
                else if (price >= minPrice + range * 0.4) chart += '▒';
                else chart += '░';
            } else {
                chart += ' ';
            }
        }
        chart += '\n';
    }
    
    chart += '   ' + minPrice.toFixed(2) + ' ┤';
    for (var j = 0; j < Math.min(data.length, 50); j++) {
        chart += '─';
    }
    chart += '\n';
    
    // X-axis labels
    chart += '      ';
    for (var k = 0; k < Math.min(data.length, 50); k += Math.floor(data.length / 10) || 1) {
        chart += data[k].date + '  ';
    }
    
    chartDisplay.innerHTML = chart;
}

// Update chart statistics
function updateChartStats(product) {
    var data = chartData[product];
    if (!data) return;
    
    var prices = data.map(function(d) { return d.price; });
    var avgPrice = prices.reduce(function(a, b) { return a + b; }, 0) / prices.length;
    var firstPrice = prices[0];
    var lastPrice = prices[prices.length - 1];
    var priceChange = ((lastPrice - firstPrice) / firstPrice * 100);
    
    // Calculate volatility (standard deviation)
    var variance = prices.reduce(function(acc, val) {
        return acc + Math.pow(val - avgPrice, 2);
    }, 0) / prices.length;
    var volatility = Math.sqrt(variance) / avgPrice * 100;
    
    // Calculate volume (simulated)
    var volume = Math.floor(Math.random() * 10000) + 5000;
    
    // Determine forecast
    var forecast = priceChange > 5 ? 'Rising' : priceChange < -5 ? 'Falling' : 'Stable';
    
    // Update display
    document.getElementById('avgPrice').innerHTML = '$' + avgPrice.toFixed(2);
    document.getElementById('priceChange').innerHTML = (priceChange >= 0 ? '+' : '') + priceChange.toFixed(1) + '%';
    document.getElementById('volatility').innerHTML = volatility.toFixed(1) + '%';
    document.getElementById('volume').innerHTML = volume.toLocaleString();
    document.getElementById('forecast').innerHTML = forecast;
    
    // Color code the change
    var changeElement = document.getElementById('priceChange');
    if (priceChange > 0) {
        changeElement.className = 'stats-number trend-up';
    } else if (priceChange < 0) {
        changeElement.className = 'stats-number trend-down';
    } else {
        changeElement.className = 'stats-number trend-neutral';
    }
}

// Load regional data
function loadRegionalData() {
    var regions = [
        { name: 'Northern Region', price: 25.80, change: '+2.1%', share: '35%', trend: '📈' },
        { name: 'Central Region', price: 24.20, change: '-0.5%', share: '28%', trend: '📉' },
        { name: 'Southern Region', price: 26.10, change: '+1.8%', share: '22%', trend: '📈' },
        { name: 'Coastal Region', price: 27.50, change: '+3.2%', share: '15%', trend: '📈' }
    ];
    
    var tbody = document.getElementById('regionalData');
    tbody.innerHTML = '';
    
    for (var i = 0; i < regions.length; i++) {
        var row = tbody.insertRow(-1);
        row.className = 'regional-row';
        
        row.insertCell(0).innerHTML = regions[i].name;
        row.insertCell(1).innerHTML = '$' + regions[i].price;
        row.insertCell(2).innerHTML = regions[i].change;
        row.insertCell(3).innerHTML = regions[i].share;
        row.insertCell(4).innerHTML = regions[i].trend;
        
        // Color code the change
        var changeCell = row.cells[2];
        if (regions[i].change.indexOf('+') === 0) {
            changeCell.className = 'trend-up';
        } else if (regions[i].change.indexOf('-') === 0) {
            changeCell.className = 'trend-down';
        }
    }
}

// Generate correlation matrix (simulated)
function generateCorrelationMatrix() {
    // Correlation matrix is already in the HTML
    // In a real implementation, this would be calculated from actual data
}

// Update analytics statistics
function updateAnalyticsStats() {
    var syncElement = document.getElementById('analyticsSync');
    if (syncElement) {
        syncElement.innerHTML = 'Last updated: ' + formatTime(new Date());
    }
}

// Refresh analytics data
function refreshAnalytics() {
    loadChartData();
    updateChart();
    loadRegionalData();
    updateAnalyticsStats();
}

// Export chart data
function exportChart() {
    var data = chartData[currentProduct];
    if (!data) return;
    
    var csv = 'Date,Price\n';
    for (var i = 0; i < data.length; i++) {
        csv += data[i].date + ',' + data[i].price + '\n';
    }
    
    // Create download link
    var blob = new Blob([csv], { type: 'text/csv' });
    var url = window.URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = currentProduct + '_prices_' + currentPeriod + '.csv';
    a.click();
    window.URL.revokeObjectURL(url);
}