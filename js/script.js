/* CIVIX Portal - JavaScript Functions */
/* Compatible with Netscape 4.0+ and Internet Explorer 5.0+ */

// Global variables for application state
var currentStep = 1;
var maxSteps = 5;
var formData = {};
var currentFormType = '';
var autoRefreshInterval = null;
var selectedDate = null;
var currentMonth = 11; // December (0-based)
var currentYear = 1999;
var messageData = [];
var currentMessageId = null;

// Initialization functions for each page
function initPage() {
    updateSyncStatus();
    // Show enter button animation after page load
    setTimeout(function() {
        var spinner = document.getElementById('loadingSpinner');
        if (spinner) {
            spinner.style.display = 'none';
        }
    }, 1000);
}

function initGovWatch() {
    updateSyncStatus();
    loadGovWatchFeed();
    updateLastSync();
}

function initEForms() {
    updateSyncStatus();
    showFormStep(1);
    updateStepIndicator();
}

function initHealthTrack() {
    updateSyncStatus();
    initCalendar();
    loadHealthAlerts();
}

function initPricePulse() {
    updateSyncStatus();
    loadPriceData();
    updateMarketSummary();
}

function initEduConnect() {
    updateSyncStatus();
    showTab('results');
    loadScholarships();
}

function initInbox() {
    updateSyncStatus();
    loadMessages();
    updateMessageStats();
}

// Utility functions
function updateSyncStatus() {
    var syncElements = document.getElementsByClassName('sync-status');
    var currentTime = new Date();
    var timeString = formatTime(currentTime);
    
    for (var i = 0; i < syncElements.length; i++) {
        if (syncElements[i].id === 'syncStatus') {
            syncElements[i].innerHTML = 'Last synced: ' + timeString;
        }
    }
}

function formatTime(date) {
    var hours = date.getHours();
    var minutes = date.getMinutes();
    var ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    return hours + ':' + minutes + ' ' + ampm;
}

function formatDate(date) {
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months[date.getMonth()] + ' ' + date.getDate() + ', ' + date.getFullYear();
}

// Main portal functions
function enterPortal() {
    var spinner = document.getElementById('loadingSpinner');
    if (spinner) {
        spinner.style.display = 'block';
    }
    
    setTimeout(function() {
        window.location.href = 'govwatch.html';
    }, 2000);
}

// Authentication-aware enter portal function
function enterPortalWithAuth() {
    if (typeof isLoggedIn !== 'undefined' && isLoggedIn) {
        enterPortal();
    } else if (typeof showAuthModal !== 'undefined') {
        showAuthModal();
    } else {
        // Fallback if auth system isn't loaded
        enterPortal();
    }
}

function showKeyboardHelp() {
    var modal = document.getElementById('keyboardHelp');
    if (modal) {
        modal.style.display = 'block';
    }
}

function hideKeyboardHelp() {
    var modal = document.getElementById('keyboardHelp');
    if (modal) {
        modal.style.display = 'none';
    }
}

// GovWatch functions
function loadGovWatchFeed() {
    var feedContent = document.getElementById('feedContent');
    var loadingRow = document.getElementById('loadingRow');
    
    // Simulate loading delay
    setTimeout(function() {
        if (loadingRow) {
            loadingRow.style.display = 'none';
        }
        
        // Generate sample feed data (in a real app, this would come from an API)
        var feedItems = [
            {
                time: '14:30',
                category: 'Budget',
                department: 'Finance Ministry',
                activity: 'Infrastructure budget approved for Q1 2000',
                impact: 'High'
            },
            {
                time: '13:45',
                category: 'Policy',
                department: 'Health Ministry',
                activity: 'New vaccination program guidelines released',
                impact: 'Medium'
            },
            {
                time: '12:15',
                category: 'Legislation',
                department: 'Parliament',
                activity: 'Agricultural subsidy bill under review',
                impact: 'High'
            },
            {
                time: '11:30',
                category: 'Emergency',
                department: 'Emergency Services',
                activity: 'Weather advisory issued for coastal regions',
                impact: 'Critical'
            }
        ];
        
        for (var i = 0; i < feedItems.length; i++) {
            var row = feedContent.insertRow(-1);
            row.className = 'feed-row';
            
            var timeCell = row.insertCell(0);
            timeCell.innerHTML = feedItems[i].time;
            timeCell.className = 'feed-cell';
            
            var categoryCell = row.insertCell(1);
            categoryCell.innerHTML = feedItems[i].category;
            categoryCell.className = 'feed-cell';
            
            var deptCell = row.insertCell(2);
            deptCell.innerHTML = feedItems[i].department;
            deptCell.className = 'feed-cell';
            
            var activityCell = row.insertCell(3);
            activityCell.innerHTML = feedItems[i].activity;
            activityCell.className = 'feed-cell';
            
            var impactCell = row.insertCell(4);
            impactCell.innerHTML = feedItems[i].impact;
            impactCell.className = 'feed-cell';
            
            // Color code impact levels
            if (feedItems[i].impact === 'Critical') {
                impactCell.style.color = '#CC0000';
                impactCell.style.fontWeight = 'bold';
            } else if (feedItems[i].impact === 'High') {
                impactCell.style.color = '#CC6600';
                impactCell.style.fontWeight = 'bold';
            }
        }
        
        updateFeedStats(feedItems.length);
    }, 1500);
}

function refreshFeed() {
    var feedContent = document.getElementById('feedContent');
    if (feedContent) {
        // Clear existing content
        while (feedContent.rows.length > 0) {
            feedContent.deleteRow(0);
        }
        
        // Add loading row
        var loadingRow = feedContent.insertRow(0);
        loadingRow.id = 'loadingRow';
        var loadingCell = loadingRow.insertCell(0);
        loadingCell.colSpan = 5;
        loadingCell.className = 'loading-cell';
        loadingCell.innerHTML = '<div class="pixel-spinner">⚙️</div>Refreshing feed...';
        
        // Reload feed
        loadGovWatchFeed();
    }
    updateLastSync();
}

function toggleAutoRefresh() {
    var btn = document.getElementById('autoRefreshBtn');
    if (autoRefreshInterval) {
        clearInterval(autoRefreshInterval);
        autoRefreshInterval = null;
        btn.innerHTML = '⏰ Auto-Refresh: OFF';
    } else {
        autoRefreshInterval = setInterval(refreshFeed, 30000); // 30 seconds
        btn.innerHTML = '⏰ Auto-Refresh: ON';
    }
}

function filterFeed() {
    var filter = document.getElementById('categoryFilter').value;
    var rows = document.getElementById('feedContent').rows;
    
    for (var i = 0; i < rows.length; i++) {
        var categoryCell = rows[i].cells[1];
        if (categoryCell) {
            var category = categoryCell.innerHTML.toLowerCase();
            if (filter === 'all' || category === filter) {
                rows[i].style.display = '';
            } else {
                rows[i].style.display = 'none';
            }
        }
    }
}

function updateFeedStats(totalCount) {
    var totalElement = document.getElementById('totalActivities');
    var budgetElement = document.getElementById('budgetAlerts');
    var policyElement = document.getElementById('policyUpdates');
    var updateElement = document.getElementById('lastUpdate');
    
    if (totalElement) totalElement.innerHTML = totalCount;
    if (budgetElement) budgetElement.innerHTML = '2';
    if (policyElement) policyElement.innerHTML = '1';
    if (updateElement) updateElement.innerHTML = formatTime(new Date());
}

function updateLastSync() {
    var syncElement = document.getElementById('lastSync');
    if (syncElement) {
        syncElement.innerHTML = 'Last synced: ' + formatTime(new Date());
    }
}

// E-Forms wizard functions
function showFormStep(step) {
    // Hide all steps
    for (var i = 1; i <= maxSteps; i++) {
        var stepDiv = document.getElementById('formStep' + i);
        if (stepDiv) {
            stepDiv.style.display = 'none';
        }
        
        // Update progress indicators
        var progressStep = document.getElementById('step' + i);
        if (progressStep) {
            progressStep.className = 'progress-step';
            if (i < step) {
                progressStep.className += ' completed';
            } else if (i === step) {
                progressStep.className += ' active';
            }
        }
    }
    
    // Show current step
    var currentStepDiv = document.getElementById('formStep' + step);
    if (currentStepDiv) {
        currentStepDiv.style.display = 'block';
    }
    
    currentStep = step;
    updateNavigationButtons();
    updateStepIndicator();
}

function updateNavigationButtons() {
    var prevBtn = document.getElementById('prevButton');
    var nextBtn = document.getElementById('nextButton');
    
    if (prevBtn) {
        prevBtn.style.display = currentStep > 1 ? 'inline' : 'none';
    }
    
    if (nextBtn) {
        if (currentStep < maxSteps) {
            nextBtn.style.display = 'inline';
            nextBtn.innerHTML = 'Next ➡️ (Alt+N)';
        } else {
            nextBtn.style.display = 'none';
        }
    }
}

function updateStepIndicator() {
    var indicator = document.getElementById('stepIndicator');
    if (indicator) {
        indicator.innerHTML = 'Step ' + currentStep + ' of ' + maxSteps;
    }
}

function nextStep() {
    if (validateCurrentStep()) {
        if (currentStep < maxSteps) {
            showFormStep(currentStep + 1);
        }
    }
}

function previousStep() {
    if (currentStep > 1) {
        showFormStep(currentStep - 1);
    }
}

function validateCurrentStep() {
    if (currentStep === 1) {
        var formType = document.querySelector('input[name="formType"]:checked');
        if (!formType) {
            alert('Please select a form type before continuing.');
            return false;
        }
        formData.formType = formType.value;
    } else if (currentStep === 2) {
        var requiredFields = ['fullName', 'nationalId', 'address'];
        for (var i = 0; i < requiredFields.length; i++) {
            var field = document.getElementById(requiredFields[i]);
            if (!field || !field.value.trim()) {
                alert('Please fill in all required fields.');
                return false;
            }
            formData[requiredFields[i]] = field.value;
        }
    }
    return true;
}

function selectFormType(type) {
    currentFormType = type;
    generateStep3Content(type);
    
    // Enable next button
    var nextBtn = document.getElementById('nextButton');
    if (nextBtn) {
        nextBtn.style.display = 'inline';
    }
}

function generateStep3Content(formType) {
    var step3Content = document.getElementById('formStep3Content');
    if (!step3Content) return;
    
    var content = '';
    
    switch (formType) {
        case 'permit':
            content = '<table class="form-table" width="100%" cellpadding="8" cellspacing="0" border="0">' +
                     '<tr><td class="form-section">' +
                     '<h2 class="form-title">Step 3: Building Permit Details</h2>' +
                     '<table width="100%" cellpadding="4" cellspacing="2" border="0">' +
                     '<tr><td class="form-label">Construction Type:</td>' +
                     '<td class="form-input"><select id="constructionType" class="select-input">' +
                     '<option value="">Select type...</option>' +
                     '<option value="new">New Construction</option>' +
                     '<option value="renovation">Renovation</option>' +
                     '<option value="demolition">Demolition</option></select></td></tr>' +
                     '<tr><td class="form-label">Property Size (sq ft):</td>' +
                     '<td class="form-input"><input type="text" id="propertySize" class="text-input" /></td></tr>' +
                     '<tr><td class="form-label">Estimated Cost:</td>' +
                     '<td class="form-input"><input type="text" id="estimatedCost" class="text-input" /></td></tr>' +
                     '</table></td></tr></table>';
            break;
        case 'business':
            content = '<table class="form-table" width="100%" cellpadding="8" cellspacing="0" border="0">' +
                     '<tr><td class="form-section">' +
                     '<h2 class="form-title">Step 3: Business License Details</h2>' +
                     '<table width="100%" cellpadding="4" cellspacing="2" border="0">' +
                     '<tr><td class="form-label">Business Type:</td>' +
                     '<td class="form-input"><select id="businessType" class="select-input">' +
                     '<option value="">Select type...</option>' +
                     '<option value="retail">Retail</option>' +
                     '<option value="service">Service</option>' +
                     '<option value="manufacturing">Manufacturing</option></select></td></tr>' +
                     '<tr><td class="form-label">Business Name:</td>' +
                     '<td class="form-input"><input type="text" id="businessName" class="text-input" /></td></tr>' +
                     '<tr><td class="form-label">Number of Employees:</td>' +
                     '<td class="form-input"><input type="text" id="numEmployees" class="text-input" /></td></tr>' +
                     '</table></td></tr></table>';
            break;
        case 'subsidy':
            content = '<table class="form-table" width="100%" cellpadding="8" cellspacing="0" border="0">' +
                     '<tr><td class="form-section">' +
                     '<h2 class="form-title">Step 3: Agricultural Subsidy Details</h2>' +
                     '<table width="100%" cellpadding="4" cellspacing="2" border="0">' +
                     '<tr><td class="form-label">Crop Type:</td>' +
                     '<td class="form-input"><select id="cropType" class="select-input">' +
                     '<option value="">Select crop...</option>' +
                     '<option value="citrus">Citrus</option>' +
                     '<option value="sugarcane">Sugarcane</option>' +
                     '<option value="vegetables">Vegetables</option></select></td></tr>' +
                     '<tr><td class="form-label">Farm Size (acres):</td>' +
                     '<td class="form-input"><input type="text" id="farmSize" class="text-input" /></td></tr>' +
                     '<tr><td class="form-label">Annual Production:</td>' +
                     '<td class="form-input"><input type="text" id="annualProduction" class="text-input" /></td></tr>' +
                     '</table></td></tr></table>';
            break;
        case 'tax':
            content = '<table class="form-table" width="100%" cellpadding="8" cellspacing="0" border="0">' +
                     '<tr><td class="form-section">' +
                     '<h2 class="form-title">Step 3: Tax Declaration Details</h2>' +
                     '<table width="100%" cellpadding="4" cellspacing="2" border="0">' +
                     '<tr><td class="form-label">Tax Year:</td>' +
                     '<td class="form-input"><select id="taxYear" class="select-input">' +
                     '<option value="1999">1999</option>' +
                     '<option value="1998">1998</option></select></td></tr>' +
                     '<tr><td class="form-label">Annual Income:</td>' +
                     '<td class="form-input"><input type="text" id="annualIncome" class="text-input" /></td></tr>' +
                     '<tr><td class="form-label">Property Value:</td>' +
                     '<td class="form-input"><input type="text" id="propertyValue" class="text-input" /></td></tr>' +
                     '</table></td></tr></table>';
            break;
    }
    
    step3Content.innerHTML = content;
}

function printSummary() {
    window.print();
}

function submitForm() {
    var encryptionDiv = document.getElementById('encryptionProgress');
    var submitDiv = document.getElementById('submitButtons');
    var resultDiv = document.getElementById('submitResult');
    
    if (encryptionDiv) encryptionDiv.style.display = 'block';
    if (submitDiv) submitDiv.style.display = 'none';
    
    // Simulate AES encryption process
    setTimeout(function() {
        if (encryptionDiv) encryptionDiv.style.display = 'none';
        if (resultDiv) {
            resultDiv.style.display = 'block';
            resultDiv.innerHTML = '<div class="success">✅ Form submitted successfully!</div>' +
                                 '<p>Reference Number: CIVIX-' + new Date().getTime() + '</p>' +
                                 '<p>Your application will be processed within 5-7 business days.</p>';
        }
    }, 3000);
}

// AES-style encryption simulation
function simulateAESEncryption(data) {
    // Simple XOR "encryption" for demonstration
    var key = 'CIVIX1999';
    var encrypted = '';
    for (var i = 0; i < data.length; i++) {
        encrypted += String.fromCharCode(data.charCodeAt(i) ^ key.charCodeAt(i % key.length));
    }
    return btoa(encrypted); // Base64 encode
}

// HealthTrack functions
function initCalendar() {
    displayCalendar(currentMonth, currentYear);
}

function displayCalendar(month, year) {
    var calendarBody = document.getElementById('calendarBody');
    var monthElement = document.getElementById('currentMonth');
    
    if (!calendarBody || !monthElement) return;
    
    var months = ['January', 'February', 'March', 'April', 'May', 'June',
                  'July', 'August', 'September', 'October', 'November', 'December'];
    
    monthElement.innerHTML = months[month] + ' ' + year;
    
    // Clear existing calendar
    calendarBody.innerHTML = '';
    
    var firstDay = new Date(year, month, 1).getDay();
    var daysInMonth = new Date(year, month + 1, 0).getDate();
    
    var date = 1;
    for (var i = 0; i < 6; i++) {
        var row = calendarBody.insertRow();
        
        for (var j = 0; j < 7; j++) {
            var cell = row.insertCell();
            cell.className = 'calendar-day';
            
            if (i === 0 && j < firstDay) {
                cell.innerHTML = '';
                cell.className += ' other-month';
            } else if (date > daysInMonth) {
                cell.innerHTML = '';
                cell.className += ' other-month';
            } else {
                cell.innerHTML = date;
                cell.onclick = function() { selectDate(this); };
                date++;
            }
        }
    }
}

function selectDate(cell) {
    // Remove previous selection
    var selected = document.querySelector('.calendar-day.selected');
    if (selected) {
        selected.className = selected.className.replace(' selected', '');
    }
    
    // Add selection to clicked cell
    cell.className += ' selected';
    selectedDate = cell.innerHTML;
}

function previousMonth() {
    currentMonth--;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    displayCalendar(currentMonth, currentYear);
}

function nextMonth() {
    currentMonth++;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    displayCalendar(currentMonth, currentYear);
}

function lookupRecords() {
    var patientId = document.getElementById('patientId').value;
    var birthDate = document.getElementById('birthDate').value;
    var recordsDiv = document.getElementById('vaccinationRecords');
    
    if (!patientId || !birthDate) {
        alert('Please enter both Patient ID and Date of Birth.');
        return;
    }
    
    recordsDiv.innerHTML = '<div class="loading-cell">' +
                          '<div class="pixel-spinner">🔍</div>Looking up records...</div>';
    
    // Simulate lookup delay
    setTimeout(function() {
        recordsDiv.innerHTML = '<table class="records-table" width="100%" cellpadding="4" cellspacing="0" border="1">' +
                              '<tr class="records-header">' +
                              '<td class="header-cell">Vaccine</td>' +
                              '<td class="header-cell">Date</td>' +
                              '<td class="header-cell">Status</td>' +
                              '</tr>' +
                              '<tr class="record-row">' +
                              '<td class="record-cell">Hepatitis B</td>' +
                              '<td class="record-cell">Jan 15, 1999</td>' +
                              '<td class="record-cell" style="color: #00CC00;">✅ Complete</td>' +
                              '</tr>' +
                              '<tr class="record-row">' +
                              '<td class="record-cell">Measles</td>' +
                              '<td class="record-cell">Mar 22, 1999</td>' +
                              '<td class="record-cell" style="color: #00CC00;">✅ Complete</td>' +
                              '</tr>' +
                              '<tr class="record-row">' +
                              '<td class="record-cell">Polio</td>' +
                              '<td class="record-cell">-</td>' +
                              '<td class="record-cell" style="color: #CC6600;">⚠️ Due</td>' +
                              '</tr>' +
                              '</table>';
        
        // Update coverage statistics
        document.getElementById('coverageRate').innerHTML = '87%';
        document.getElementById('nextDue').innerHTML = 'Polio: Feb 2000';
    }, 2000);
}

function bookAppointment() {
    var appointmentType = document.getElementById('appointmentType').value;
    
    if (!appointmentType) {
        alert('Please select an appointment type.');
        return;
    }
    
    if (!selectedDate) {
        alert('Please select a date from the calendar.');
        return;
    }
    
    var confirmation = confirm('Book ' + appointmentType + ' appointment for ' + 
                              selectedDate + '/' + (currentMonth + 1) + '/' + currentYear + '?');
    
    if (confirmation) {
        alert('Appointment booked successfully!\nReference: APT-' + new Date().getTime());
    }
}

function loadHealthAlerts() {
    var alertsDiv = document.getElementById('healthAlerts');
    if (alertsDiv) {
        alertsDiv.innerHTML = '<p style="color: #CC6600;">⚠️ Flu season reminder: Get vaccinated</p>' +
                             '<p style="color: #00CC00;">✅ Water quality: All clear</p>';
    }
}

// PricePulse functions
function loadPriceData() {
    loadCitrusPrices();
    loadSugarcanePrices();
    loadElectronicsPrices();
}

function loadCitrusPrices() {
    var tbody = document.getElementById('citrusPrices');
    if (!tbody) return;
    
    var prices = [
        ['Orange', 'per kg', '2.50', '2.40', '+0.10', '📈'],
        ['Lemon', 'per kg', '3.20', '3.25', '-0.05', '📉'],
        ['Grapefruit', 'per kg', '2.80', '2.75', '+0.05', '📈'],
        ['Lime', 'per kg', '4.00', '3.90', '+0.10', '📈']
    ];
    
    populatePriceTable(tbody, prices);
}

function loadSugarcanePrices() {
    var tbody = document.getElementById('sugarcanePrices');
    if (!tbody) return;
    
    var prices = [
        ['Raw Sugarcane', 'per ton', '45.00', '44.50', '+0.50', '📈'],
        ['Refined Sugar', 'per kg', '1.20', '1.25', '-0.05', '📉'],
        ['Molasses', 'per liter', '0.80', '0.82', '-0.02', '📉']
    ];
    
    populatePriceTable(tbody, prices);
}

function loadElectronicsPrices() {
    var tbody = document.getElementById('electronicsPrices');
    if (!tbody) return;
    
    var prices = [
        ['Radio (AM/FM)', 'per unit', '35.00', '34.50', '+0.50', '📈'],
        ['Television (14")', 'per unit', '299.00', '295.00', '+4.00', '📈'],
        ['Calculator', 'per unit', '15.50', '15.75', '-0.25', '📉'],
        ['Cassette Player', 'per unit', '45.00', '46.00', '-1.00', '📉']
    ];
    
    populatePriceTable(tbody, prices);
}

function populatePriceTable(tbody, prices) {
    tbody.innerHTML = '';
    
    for (var i = 0; i < prices.length; i++) {
        var row = tbody.insertRow();
        row.className = 'price-row';
        
        for (var j = 0; j < prices[i].length; j++) {
            var cell = row.insertCell();
            cell.innerHTML = prices[i][j];
            cell.className = 'price-cell';
            
            // Color code changes
            if (j === 4) { // Change column
                if (prices[i][j].indexOf('+') === 0) {
                    cell.style.color = '#00CC00';
                } else if (prices[i][j].indexOf('-') === 0) {
                    cell.style.color = '#CC0000';
                }
            }
        }
    }
}

function refreshPrices() {
    var tables = ['citrusPrices', 'sugarcanePrices', 'electronicsPrices'];
    
    for (var i = 0; i < tables.length; i++) {
        var tbody = document.getElementById(tables[i]);
        if (tbody) {
            tbody.innerHTML = '<tr class="loading-row">' +
                             '<td colspan="6" align="center" class="loading-cell">' +
                             '<div class="pixel-spinner">🔄</div>Updating prices...</td></tr>';
        }
    }
    
    setTimeout(function() {
        loadPriceData();
        updateMarketSummary();
        document.getElementById('priceSync').innerHTML = 'Updated: ' + formatTime(new Date());
    }, 2000);
}

function updateMarketSummary() {
    document.getElementById('citrusIndex').innerHTML = '102.5';
    document.getElementById('citrusIndex').className = 'summary-value trend-up';
    
    document.getElementById('sugarIndex').innerHTML = '98.2';
    document.getElementById('sugarIndex').className = 'summary-value trend-down';
    
    document.getElementById('electronicsIndex').innerHTML = '101.8';
    document.getElementById('electronicsIndex').className = 'summary-value trend-up';
    
    document.getElementById('lastPriceUpdate').innerHTML = formatTime(new Date());
}

function togglePriceAlerts() {
    var btn = document.getElementById('alertsBtn');
    var alertsList = document.getElementById('priceAlertsList');
    
    if (btn.innerHTML.indexOf('OFF') > -1) {
        btn.innerHTML = '🔔 Price Alerts: ON';
        alertsList.innerHTML = '<div class="alert-item">Orange price above $2.60</div>' +
                              '<div class="alert-item">Sugar index below 100</div>';
    } else {
        btn.innerHTML = '🔔 Price Alerts: OFF';
        alertsList.innerHTML = '<div class="empty-alert">No price alerts configured</div>';
    }
}

function filterByRegion() {
    // In a real application, this would filter prices by region
    alert('Regional filtering would be implemented here.');
}

function changeCurrency() {
    // In a real application, this would convert currencies
    alert('Currency conversion would be implemented here.');
}

function configurePriceAlerts() {
    alert('Price alert configuration would open here.');
}

function loadHistoricalData() {
    var product = document.getElementById('productSelect').value;
    if (!product) {
        alert('Please select a product first.');
        return;
    }
    alert('Historical data for ' + product + ' would be loaded here.');
}

function showPriceChart() {
    var chartDiv = document.getElementById('historicalChart');
    if (chartDiv) {
        chartDiv.style.display = 'block';
        chartDiv.innerHTML = '<div class="chart-placeholder">' +
                            'ASCII price chart would be displayed here<br/>' +
                            'Price |    *<br/>' +
                            '      |  * * *<br/>' +
                            '      |*     *<br/>' +
                            '      +--------<br/>' +
                            '       Jan Feb Mar</div>';
    }
}

// EduConnect functions
function showTab(tabName) {
    var tabs = ['results', 'scholarships', 'resources'];
    
    // Hide all tab content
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

function lookupResults() {
    var studentId = document.getElementById('studentId').value;
    var examYear = document.getElementById('examYear').value;
    var examType = document.getElementById('examType').value;
    var resultsDiv = document.getElementById('resultsDisplay');
    
    if (!studentId || !examType) {
        alert('Please enter Student ID and select exam type.');
        return;
    }
    
    resultsDiv.innerHTML = '<div class="loading-cell">' +
                          '<div class="pixel-spinner">📊</div>Looking up exam results...</div>';
    
    setTimeout(function() {
        resultsDiv.innerHTML = '<table class="results-table" width="100%" cellpadding="4" cellspacing="0" border="1">' +
                              '<tr class="results-header">' +
                              '<td class="header-cell">Subject</td>' +
                              '<td class="header-cell">Score</td>' +
                              '<td class="header-cell">Grade</td>' +
                              '<td class="header-cell">Status</td>' +
                              '</tr>' +
                              '<tr class="result-row">' +
                              '<td class="result-cell">Mathematics</td>' +
                              '<td class="result-cell">85</td>' +
                              '<td class="result-cell">B+</td>' +
                              '<td class="result-cell" style="color: #00CC00;">Pass</td>' +
                              '</tr>' +
                              '<tr class="result-row">' +
                              '<td class="result-cell">Science</td>' +
                              '<td class="result-cell">92</td>' +
                              '<td class="result-cell">A</td>' +
                              '<td class="result-cell" style="color: #00CC00;">Pass</td>' +
                              '</tr>' +
                              '<tr class="result-row">' +
                              '<td class="result-cell">Language Arts</td>' +
                              '<td class="result-cell">78</td>' +
                              '<td class="result-cell">B</td>' +
                              '<td class="result-cell" style="color: #00CC00;">Pass</td>' +
                              '</tr>' +
                              '<tr class="summary-row">' +
                              '<td class="summary-cell" colspan="2"><strong>Overall GPA:</strong></td>' +
                              '<td class="summary-cell"><strong>3.2</strong></td>' +
                              '<td class="summary-cell" style="color: #00CC00;"><strong>PASSED</strong></td>' +
                              '</tr>' +
                              '</table>';
    }, 2000);
}

function loadScholarships() {
    // Scholarships are already loaded in HTML
}

function applyScholarship(type) {
    var form = document.getElementById('scholarshipForm');
    var title = document.getElementById('formTitle');
    
    var scholarshipTitles = {
        'merit': 'Merit Scholarship Application',
        'agriculture': 'Agricultural Scholarship Application',
        'technology': 'Technology Scholarship Application',
        'community': 'Community Service Scholarship Application'
    };
    
    if (title) title.innerHTML = scholarshipTitles[type] || 'Scholarship Application';
    if (form) form.style.display = 'block';
    
    // Scroll to form
    form.scrollIntoView();
}

function submitScholarshipApplication() {
    var name = document.getElementById('applicantName').value;
    var email = document.getElementById('applicantEmail').value;
    var essay = document.getElementById('essayText').value;
    
    if (!name || !email || !essay) {
        alert('Please fill in all required fields.');
        return;
    }
    
    alert('Scholarship application submitted successfully!\nReference: SCHOL-' + new Date().getTime());
    cancelApplication();
}

function cancelApplication() {
    var form = document.getElementById('scholarshipForm');
    if (form) {
        form.style.display = 'none';
        // Clear form fields
        document.getElementById('applicantName').value = '';
        document.getElementById('applicantEmail').value = '';
        document.getElementById('applicantGPA').value = '';
        document.getElementById('essayText').value = '';
    }
}

// Inbox functions
function loadMessages() {
    var messageList = document.getElementById('messageList');
    var loadingRow = document.getElementById('loadingMessages');
    
    setTimeout(function() {
        if (loadingRow) loadingRow.style.display = 'none';
        
        messageData = [
            {
                id: 1,
                from: 'Mayor\'s Office',
                subject: 'Year 2000 Budget Announcement',
                category: 'Official',
                date: 'Dec 15, 1999 2:30 PM',
                body: 'Citizens, we are pleased to announce the approval of the Year 2000 municipal budget...',
                unread: true,
                urgent: false
            },
            {
                id: 2,
                from: 'Health Department',
                subject: 'Vaccination Schedule Update',
                category: 'Official',
                date: 'Dec 14, 1999 10:15 AM',
                body: 'Important updates to the children\'s vaccination schedule for the new year...',
                unread: true,
                urgent: true
            },
            {
                id: 3,
                from: 'John Smith',
                subject: 'Street Light Repair Request',
                category: 'Citizen',
                date: 'Dec 13, 1999 4:45 PM',
                body: 'The street light on Main Street has been out for three days...',
                unread: false,
                urgent: false
            }
        ];
        
        populateMessageList();
        updateMessageStats();
    }, 1500);
}

function populateMessageList() {
    var messageList = document.getElementById('messageList');
    if (!messageList) return;
    
    messageList.innerHTML = '';
    
    for (var i = 0; i < messageData.length; i++) {
        var row = messageList.insertRow();
        row.className = 'message-row';
        if (messageData[i].unread) row.className += ' unread';
        row.onclick = function(msgId) {
            return function() { openMessage(msgId); };
        }(messageData[i].id);
        
        var statusCell = row.insertCell();
        statusCell.innerHTML = messageData[i].urgent ? '🚨' : (messageData[i].unread ? '📩' : '📧');
        statusCell.className = 'message-cell';
        
        var fromCell = row.insertCell();
        fromCell.innerHTML = messageData[i].from;
        fromCell.className = 'message-cell';
        
        var subjectCell = row.insertCell();
        subjectCell.innerHTML = messageData[i].subject;
        subjectCell.className = 'message-cell';
        
        var categoryCell = row.insertCell();
        categoryCell.innerHTML = messageData[i].category;
        categoryCell.className = 'message-cell';
        
        var dateCell = row.insertCell();
        dateCell.innerHTML = messageData[i].date;
        dateCell.className = 'message-cell';
    }
}

function openMessage(messageId) {
    var message = null;
    for (var i = 0; i < messageData.length; i++) {
        if (messageData[i].id === messageId) {
            message = messageData[i];
            message.unread = false; // Mark as read
            break;
        }
    }
    
    if (!message) return;
    
    currentMessageId = messageId;
    
    document.getElementById('messageFrom').innerHTML = message.from;
    document.getElementById('messageSubject').innerHTML = message.subject;
    document.getElementById('messageDate').innerHTML = message.date;
    document.getElementById('messageCategory').innerHTML = message.category;
    document.getElementById('messageBody').innerHTML = message.body;
    
    document.querySelector('.inbox-area').style.display = 'none';
    document.getElementById('messageContent').style.display = 'block';
    
    // Update message list to reflect read status
    populateMessageList();
    updateMessageStats();
}

function closeMessage() {
    document.querySelector('.inbox-area').style.display = 'block';
    document.getElementById('messageContent').style.display = 'none';
    currentMessageId = null;
}

function refreshInbox() {
    var messageList = document.getElementById('messageList');
    if (messageList) {
        messageList.innerHTML = '<tr id="loadingMessages">' +
                               '<td colspan="5" align="center" class="loading-cell">' +
                               '<div class="pixel-spinner">📨</div>Refreshing messages...</td></tr>';
        loadMessages();
    }
}

function composeMessage() {
    document.getElementById('composeForm').style.display = 'block';
    document.querySelector('.inbox-area').style.display = 'none';
    if (document.getElementById('messageContent').style.display === 'block') {
        document.getElementById('messageContent').style.display = 'none';
    }
}

function cancelCompose() {
    document.getElementById('composeForm').style.display = 'none';
    document.querySelector('.inbox-area').style.display = 'block';
    
    // Clear form
    document.getElementById('composeTo').selectedIndex = 0;
    document.getElementById('composeSubject').value = '';
    document.getElementById('composeMessage').value = '';
}

function sendMessage() {
    var to = document.getElementById('composeTo').value;
    var subject = document.getElementById('composeSubject').value;
    var message = document.getElementById('composeMessage').value;
    
    if (!to || !subject || !message) {
        alert('Please fill in all fields before sending.');
        return;
    }
    
    alert('Message sent successfully!');
    cancelCompose();
}

function saveDraft() {
    alert('Message saved as draft.');
}

function markAllRead() {
    for (var i = 0; i < messageData.length; i++) {
        messageData[i].unread = false;
    }
    populateMessageList();
    updateMessageStats();
}

function filterMessages() {
    var filter = document.getElementById('messageFilter').value;
    var rows = document.getElementById('messageList').rows;
    
    for (var i = 0; i < rows.length; i++) {
        var row = rows[i];
        var show = true;
        
        if (filter === 'unread') {
            show = row.className.indexOf('unread') > -1;
        } else if (filter === 'official') {
            show = row.cells[3] && row.cells[3].innerHTML === 'Official';
        } else if (filter === 'citizen') {
            show = row.cells[3] && row.cells[3].innerHTML === 'Citizen';
        } else if (filter === 'urgent') {
            show = row.cells[0] && row.cells[0].innerHTML === '🚨';
        }
        
        row.style.display = show ? '' : 'none';
    }
}

function updateMessageStats() {
    var total = messageData.length;
    var unread = 0;
    var official = 0;
    
    for (var i = 0; i < messageData.length; i++) {
        if (messageData[i].unread) unread++;
        if (messageData[i].category === 'Official') official++;
    }
    
    document.getElementById('totalMessages').innerHTML = total;
    document.getElementById('unreadMessages').innerHTML = unread;
    document.getElementById('officialNotices').innerHTML = official;
    document.getElementById('lastMessageTime').innerHTML = formatTime(new Date());
}

function replyToMessage() {
    alert('Reply functionality would be implemented here.');
}

function forwardMessage() {
    alert('Forward functionality would be implemented here.');
}

function deleteMessage() {
    if (confirm('Are you sure you want to delete this message?')) {
        alert('Message deleted.');
        closeMessage();
    }
}

// Keyboard event handlers
document.onkeydown = function(e) {
    if (e.keyCode === 27) { // Escape key
        hideKeyboardHelp();
        if (document.getElementById('composeForm').style.display === 'block') {
            cancelCompose();
        }
        if (document.getElementById('messageContent').style.display === 'block') {
            closeMessage();
        }
    }
};

// Initialize page-specific functionality on load
window.onload = function() {
    // Check which page we're on and initialize accordingly
    var path = window.location.pathname;
    
    if (path.indexOf('index.html') > -1 || path === '/') {
        initPage();
    } else if (path.indexOf('govwatch.html') > -1) {
        initGovWatch();
    } else if (path.indexOf('eforms.html') > -1) {
        initEForms();
    } else if (path.indexOf('healthtrack.html') > -1) {
        initHealthTrack();
    } else if (path.indexOf('pricepulse.html') > -1) {
        initPricePulse();
    } else if (path.indexOf('educonnect.html') > -1) {
        initEduConnect();
    } else if (path.indexOf('inbox.html') > -1) {
        initInbox();
    }
};

