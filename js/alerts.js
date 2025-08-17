/* CIVIX Portal - Alerts JavaScript Functions */
/* Personalized Alert Center functionality */

// Global variables for alerts
var alertSubscriptions = [];
var alertStats = {
    totalAlerts: 0,
    sentToday: 0,
    sentThisWeek: 0,
    successRate: 95
};

// Initialize alerts page
function initAlerts() {
    updateSyncStatus();
    loadAlertSubscriptions();
    loadUpcomingDeadlines();
    updateAlertStatistics();
    showAlertTab('subscriptions');
}

// Show selected alert tab
function showAlertTab(tabName) {
    // Hide all tab contents
    var tabs = ['subscriptions', 'price', 'deadlines', 'settings'];
    for (var i = 0; i < tabs.length; i++) {
        var content = document.getElementById(tabs[i] + 'Content');
        var button = document.getElementById(tabs[i] + 'Tab');
        if (content) content.style.display = 'none';
        if (button) button.className = 'tab-button';
    }
    
    // Show selected tab
    var selectedContent = document.getElementById(tabName + 'Content');
    var selectedButton = document.getElementById(tabName + 'Tab');
    if (selectedContent) selectedContent.style.display = 'block';
    if (selectedButton) selectedButton.className = 'tab-button active';
}

// Load alert subscriptions (simulated)
function loadAlertSubscriptions() {
    alertSubscriptions = [
        {
            id: 'alert_001',
            type: 'price',
            description: 'Citrus prices above $30.00',
            threshold: '$30.00',
            method: 'Email + SMS',
            status: 'Active',
            created: '1999-11-15'
        },
        {
            id: 'alert_002',
            type: 'deadline',
            description: 'Scholarship application deadlines',
            threshold: '7 days before',
            method: 'Email',
            status: 'Active',
            created: '1999-12-01'
        },
        {
            id: 'alert_003',
            type: 'price',
            description: 'Electronics below $400.00',
            threshold: '$400.00',
            method: 'Portal',
            status: 'Paused',
            created: '1999-10-20'
        }
    ];
    
    updateSubscriptionTable();
}

// Update subscription table
function updateSubscriptionTable() {
    var tbody = document.getElementById('subscriptionData');
    tbody.innerHTML = '';
    
    for (var i = 0; i < alertSubscriptions.length; i++) {
        var alert = alertSubscriptions[i];
        var row = tbody.insertRow(-1);
        row.className = 'subscription-row';
        
        // Type
        var typeCell = row.insertCell(0);
        typeCell.innerHTML = getAlertTypeDisplay(alert.type);
        
        // Description
        var descCell = row.insertCell(1);
        descCell.innerHTML = alert.description;
        
        // Threshold
        var thresholdCell = row.insertCell(2);
        thresholdCell.innerHTML = alert.threshold;
        
        // Method
        var methodCell = row.insertCell(3);
        methodCell.innerHTML = alert.method;
        
        // Status
        var statusCell = row.insertCell(4);
        statusCell.innerHTML = alert.status;
        statusCell.className = alert.status === 'Active' ? 'status-active' : 'status-inactive';
        
        // Actions
        var actionsCell = row.insertCell(5);
        actionsCell.innerHTML = 
            '<button type="button" class="small-button" onclick="editAlert(\'' + alert.id + '\')">Edit</button> ' +
            '<button type="button" class="small-button" onclick="deleteAlert(\'' + alert.id + '\')">Delete</button>';
    }
}

// Get display text for alert type
function getAlertTypeDisplay(type) {
    var types = {
        'price': '💰 Price',
        'deadline': '📅 Deadline',
        'policy': '📋 Policy',
        'health': '🏥 Health'
    };
    return types[type] || type;
}

// Create price alert
function createPriceAlert() {
    var product = document.getElementById('priceProduct').value;
    var threshold = document.getElementById('priceThreshold').value;
    var direction = document.getElementById('priceDirection').value;
    var region = document.getElementById('priceRegion').value;
    
    var emailAlert = document.getElementById('emailAlert').checked;
    var smsAlert = document.getElementById('smsAlert').checked;
    var portalAlert = document.getElementById('portalAlert').checked;
    
    if (!product || !threshold) {
        alert('Please select a product and enter a price threshold.');
        return;
    }
    
    var methods = [];
    if (emailAlert) methods.push('Email');
    if (smsAlert) methods.push('SMS');
    if (portalAlert) methods.push('Portal');
    
    if (methods.length === 0) {
        alert('Please select at least one alert method.');
        return;
    }
    
    // Create new alert subscription
    var newAlert = {
        id: 'alert_' + (alertSubscriptions.length + 1).toString().padStart(3, '0'),
        type: 'price',
        description: product.charAt(0).toUpperCase() + product.slice(1) + ' prices ' + direction + ' $' + threshold,
        threshold: '$' + threshold,
        method: methods.join(' + '),
        status: 'Active',
        created: formatDate(new Date())
    };
    
    alertSubscriptions.push(newAlert);
    updateSubscriptionTable();
    clearPriceForm();
    
    alert('Price alert created successfully!\nYou will be notified when ' + product + ' prices go ' + direction + ' $' + threshold + '.');
}

// Clear price alert form
function clearPriceForm() {
    document.getElementById('priceProduct').value = '';
    document.getElementById('priceThreshold').value = '';
    document.getElementById('priceDirection').value = 'above';
    document.getElementById('priceRegion').value = 'all';
    document.getElementById('emailAlert').checked = false;
    document.getElementById('smsAlert').checked = false;
    document.getElementById('portalAlert').checked = false;
}

// Create deadline alert
function createDeadlineAlert() {
    var type = document.getElementById('deadlineType').value;
    var advance = document.getElementById('deadlineAdvance').value;
    var frequency = document.getElementById('deadlineFrequency').value;
    
    var emailAlert = document.getElementById('deadlineEmail').checked;
    var smsAlert = document.getElementById('deadlineSms').checked;
    var portalAlert = document.getElementById('deadlinePortal').checked;
    
    if (!type) {
        alert('Please select a deadline type.');
        return;
    }
    
    var methods = [];
    if (emailAlert) methods.push('Email');
    if (smsAlert) methods.push('SMS');
    if (portalAlert) methods.push('Portal');
    
    if (methods.length === 0) {
        alert('Please select at least one alert method.');
        return;
    }
    
    // Create new alert subscription
    var newAlert = {
        id: 'alert_' + (alertSubscriptions.length + 1).toString().padStart(3, '0'),
        type: 'deadline',
        description: getDeadlineTypeText(type) + ' deadlines',
        threshold: advance + ' days before',
        method: methods.join(' + '),
        status: 'Active',
        created: formatDate(new Date())
    };
    
    alertSubscriptions.push(newAlert);
    updateSubscriptionTable();
    clearDeadlineForm();
    
    alert('Deadline alert created successfully!\nYou will be notified ' + advance + ' days before ' + getDeadlineTypeText(type) + ' deadlines.');
}

// Get deadline type text
function getDeadlineTypeText(type) {
    var types = {
        'scholarship': 'Scholarship Applications',
        'tax': 'Tax Filing Deadlines',
        'permit': 'Permit Renewals',
        'election': 'Election Registration',
        'health': 'Health Checkup Reminders'
    };
    return types[type] || type;
}

// Clear deadline alert form
function clearDeadlineForm() {
    document.getElementById('deadlineType').value = '';
    document.getElementById('deadlineAdvance').value = '1';
    document.getElementById('deadlineFrequency').value = 'once';
    document.getElementById('deadlineEmail').checked = false;
    document.getElementById('deadlineSms').checked = false;
    document.getElementById('deadlinePortal').checked = false;
}

// Load upcoming deadlines
function loadUpcomingDeadlines() {
    var deadlines = [
        {
            type: 'scholarship',
            title: 'University Merit Scholarship',
            deadline: '2000-01-15',
            daysLeft: 30
        },
        {
            type: 'tax',
            title: 'Annual Income Tax Filing',
            deadline: '2000-04-15',
            daysLeft: 120
        },
        {
            type: 'permit',
            title: 'Business License Renewal',
            deadline: '2000-02-28',
            daysLeft: 74
        }
    ];
    
    var container = document.getElementById('upcomingDeadlines');
    var html = '';
    
    for (var i = 0; i < deadlines.length; i++) {
        var deadline = deadlines[i];
        var urgency = deadline.daysLeft <= 7 ? 'urgent' : deadline.daysLeft <= 30 ? 'warning' : 'normal';
        
        html += '<div class="deadline-item ' + urgency + '">';
        html += '<strong>' + deadline.title + '</strong><br/>';
        html += 'Deadline: ' + formatDate(new Date(deadline.deadline)) + '<br/>';
        html += 'Days left: ' + deadline.daysLeft + '<br/>';
        html += '</div>';
    }
    
    container.innerHTML = html;
}

// Save settings
function saveSettings() {
    var email = document.getElementById('userEmail').value;
    var phone = document.getElementById('userPhone').value;
    
    if (!email) {
        alert('Please enter an email address.');
        return;
    }
    
    // Simulate saving settings
    alert('Settings saved successfully!\nEmail: ' + email + (phone ? '\nPhone: ' + phone : ''));
}

// Test alert system
function testAlert() {
    var email = document.getElementById('userEmail').value;
    
    if (!email) {
        alert('Please enter an email address in settings first.');
        return;
    }
    
    alert('Test alert sent to ' + email + '!\nCheck your email for the test message.');
    
    // Update statistics
    alertStats.sentToday++;
    updateAlertStatistics();
}

// Update alert statistics
function updateAlertStatistics() {
    document.getElementById('totalAlerts').innerHTML = alertSubscriptions.length;
    document.getElementById('sentToday').innerHTML = alertStats.sentToday;
    document.getElementById('sentThisWeek').innerHTML = alertStats.sentThisWeek;
    document.getElementById('successRate').innerHTML = alertStats.successRate + '%';
}

// Edit alert
function editAlert(alertId) {
    var alert = alertSubscriptions.find(function(a) { return a.id === alertId; });
    if (alert) {
        var action = confirm('Edit alert: ' + alert.description + '\n\nToggle status? (OK = Pause/Resume, Cancel = Delete)');
        if (action) {
            alert.status = alert.status === 'Active' ? 'Paused' : 'Active';
            updateSubscriptionTable();
        }
    }
}

// Delete alert
function deleteAlert(alertId) {
    var alert = alertSubscriptions.find(function(a) { return a.id === alertId; });
    if (alert && confirm('Delete alert: ' + alert.description + '?')) {
        alertSubscriptions = alertSubscriptions.filter(function(a) { return a.id !== alertId; });
        updateSubscriptionTable();
        updateAlertStatistics();
    }
}

// Show add alert dialog
function showAddAlert() {
    showAlertTab('price');
}