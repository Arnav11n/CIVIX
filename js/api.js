/* CIVIX Portal - API JavaScript Functions */
/* Developer API Documentation functionality */

// Global variables for API management
var apiKeys = [];
var usageStats = {
    requestsToday: 0,
    requestsThisHour: 0,
    remainingQuota: 1000,
    avgResponseTime: 45
};

// Initialize API page
function initAPI() {
    updateSyncStatus();
    loadAPIKeys();
    updateUsageStatistics();
    showAPITab('overview');
}

// Show selected API tab
function showAPITab(tabName) {
    // Hide all tab contents
    var tabs = ['overview', 'endpoints', 'examples', 'keys'];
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

// Load API keys (simulated)
function loadAPIKeys() {
    apiKeys = [
        {
            id: 'key_001',
            name: 'Development Key',
            organization: 'Local NGO Coalition',
            type: 'ngo',
            key: 'civix_dev_abc123def456',
            status: 'Active',
            created: '1999-11-01',
            lastUsed: '1999-12-14',
            requestsToday: 45,
            quotaUsed: 320
        }
    ];
    
    updateAPIKeysList();
}

// Update API keys list
function updateAPIKeysList() {
    var container = document.getElementById('apiKeysList');
    
    if (apiKeys.length === 0) {
        container.innerHTML = '<div class="empty-state">No API keys registered. Request a new key above.</div>';
        return;
    }
    
    var html = '';
    for (var i = 0; i < apiKeys.length; i++) {
        var key = apiKeys[i];
        html += '<div class="api-key-item">';
        html += '<table width="100%" cellpadding="4" cellspacing="0" border="1">';
        html += '<tr>';
        html += '<td class="key-info-cell">';
        html += '<strong>' + key.name + '</strong><br/>';
        html += 'Organization: ' + key.organization + '<br/>';
        html += 'Type: ' + getOrgTypeDisplay(key.type) + '<br/>';
        html += 'Created: ' + formatDate(new Date(key.created)) + '<br/>';
        html += 'Last used: ' + formatDate(new Date(key.lastUsed));
        html += '</td>';
        html += '<td class="key-stats-cell" width="30%">';
        html += 'Requests today: ' + key.requestsToday + '<br/>';
        html += 'Quota used: ' + key.quotaUsed + '/1000<br/>';
        html += 'Status: <span class="status-' + key.status.toLowerCase() + '">' + key.status + '</span>';
        html += '</td>';
        html += '<td class="key-actions-cell" width="20%">';
        html += '<button type="button" class="small-button" onclick="showAPIKey(\'' + key.id + '\')">View Key</button><br/>';
        html += '<button type="button" class="small-button" onclick="regenerateKey(\'' + key.id + '\')">Regenerate</button><br/>';
        html += '<button type="button" class="small-button" onclick="revokeKey(\'' + key.id + '\')">Revoke</button>';
        html += '</td>';
        html += '</tr>';
        html += '</table>';
        html += '</div>';
    }
    
    container.innerHTML = html;
}

// Get organization type display text
function getOrgTypeDisplay(type) {
    var types = {
        'ngo': 'NGO/Non-profit',
        'academic': 'Academic Institution',
        'startup': 'Startup/Small Business',
        'individual': 'Individual Developer'
    };
    return types[type] || type;
}

// Request new API key
function requestAPIKey() {
    var orgName = document.getElementById('orgName').value;
    var orgType = document.getElementById('orgType').value;
    var purpose = document.getElementById('apiPurpose').value;
    var email = document.getElementById('contactEmail').value;
    
    if (!orgName || !orgType || !purpose || !email) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Validate email format
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // Create new API key
    var newKey = {
        id: 'key_' + (apiKeys.length + 1).toString().padStart(3, '0'),
        name: orgName + ' API Key',
        organization: orgName,
        type: orgType,
        key: 'civix_' + orgType + '_' + generateRandomString(12),
        status: 'Pending',
        created: formatDate(new Date()),
        lastUsed: 'Never',
        requestsToday: 0,
        quotaUsed: 0
    };
    
    apiKeys.push(newKey);
    updateAPIKeysList();
    clearAPIKeyForm();
    
    alert('API key request submitted successfully!\n\n' +
          'Your request will be reviewed within 24 hours.\n' +
          'You will receive an email at ' + email + ' when approved.\n\n' +
          'Request ID: ' + newKey.id);
}

// Generate random string for API key
function generateRandomString(length) {
    var chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    var result = '';
    for (var i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

// Clear API key request form
function clearAPIKeyForm() {
    document.getElementById('orgName').value = '';
    document.getElementById('orgType').value = '';
    document.getElementById('apiPurpose').value = '';
    document.getElementById('contactEmail').value = '';
}

// Show API key
function showAPIKey(keyId) {
    var key = apiKeys.find(function(k) { return k.id === keyId; });
    if (key) {
        if (key.status === 'Pending') {
            alert('API Key: ' + key.name + '\n\nStatus: Pending Approval\n\nYour key is currently under review. You will receive an email when it is approved.');
        } else {
            alert('API Key: ' + key.name + '\n\nKey: ' + key.key + '\n\nIMPORTANT: Keep this key secure and do not share it publicly.\nUse it in the X-API-Key header for all API requests.');
        }
    }
}

// Regenerate API key
function regenerateKey(keyId) {
    var key = apiKeys.find(function(k) { return k.id === keyId; });
    if (key && confirm('Regenerate API key for ' + key.name + '?\n\nThe old key will be immediately invalidated.')) {
        key.key = 'civix_' + key.type + '_' + generateRandomString(12);
        key.lastUsed = 'Never';
        key.requestsToday = 0;
        key.quotaUsed = 0;
        updateAPIKeysList();
        alert('API key regenerated successfully!\n\nNew key: ' + key.key + '\n\nUpdate your applications with the new key immediately.');
    }
}

// Revoke API key
function revokeKey(keyId) {
    var key = apiKeys.find(function(k) { return k.id === keyId; });
    if (key && confirm('Revoke API key for ' + key.name + '?\n\nThis action cannot be undone.')) {
        key.status = 'Revoked';
        updateAPIKeysList();
        alert('API key revoked successfully.\n\nThe key is now permanently disabled.');
    }
}

// Update usage statistics
function updateUsageStatistics() {
    // Calculate total usage from all keys
    var totalRequests = 0;
    var totalQuotaUsed = 0;
    
    for (var i = 0; i < apiKeys.length; i++) {
        if (apiKeys[i].status === 'Active') {
            totalRequests += apiKeys[i].requestsToday;
            totalQuotaUsed += apiKeys[i].quotaUsed;
        }
    }
    
    usageStats.requestsToday = totalRequests;
    usageStats.requestsThisHour = Math.floor(totalRequests / 4); // Rough estimate
    usageStats.remainingQuota = 1000 - totalQuotaUsed;
    
    document.getElementById('requestsToday').innerHTML = usageStats.requestsToday;
    document.getElementById('requestsThisHour').innerHTML = usageStats.requestsThisHour;
    document.getElementById('remainingQuota').innerHTML = usageStats.remainingQuota;
    document.getElementById('avgResponseTime').innerHTML = usageStats.avgResponseTime + 'ms';
    
    // Update sync status
    var syncElement = document.getElementById('apiSync');
    if (syncElement) {
        syncElement.innerHTML = 'Last updated: ' + formatTime(new Date());
    }
}

// Simulate API endpoint testing
function testEndpoint(endpoint) {
    alert('Testing endpoint: ' + endpoint + '\n\n' +
          'This would make a test API call and show the response.\n' +
          'Feature available in production environment.');
}

// Copy code example to clipboard
function copyCodeExample(exampleId) {
    // In a real implementation, this would copy the code to clipboard
    alert('Code example copied to clipboard!\n\n(Feature would copy the code snippet for easy pasting into your application)');
}