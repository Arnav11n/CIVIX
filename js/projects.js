/* CIVIX Portal - Projects JavaScript Functions */
/* Public Projects Geographic Map functionality */

// Global variables for projects
var projectsData = [];
var filteredProjects = [];

// Initialize projects page
function initProjects() {
    updateSyncStatus();
    loadProjectsData();
    generateASCIIMap();
    updateProjectStatistics();
    updateBudgetChart();
    updateProjectTimeline();
}

// Load projects data (simulated)
function loadProjectsData() {
    projectsData = [
        {
            id: 'proj_001',
            type: 'roads',
            name: 'Highway 15 Extension',
            location: 'Northern Region',
            coordinates: { x: 15, y: 8 },
            status: 'construction',
            budget: 15.5,
            completion: 65,
            startDate: '1999-03-15',
            endDate: '2000-08-30'
        },
        {
            id: 'proj_002',
            type: 'schools',
            name: 'Central Elementary School',
            location: 'Central Region',
            coordinates: { x: 25, y: 15 },
            status: 'planning',
            budget: 8.2,
            completion: 15,
            startDate: '2000-01-10',
            endDate: '2001-06-15'
        },
        {
            id: 'proj_003',
            type: 'hospitals',
            name: 'Regional Medical Center',
            location: 'Southern Region',
            coordinates: { x: 18, y: 22 },
            status: 'construction',
            budget: 25.8,
            completion: 45,
            startDate: '1999-06-01',
            endDate: '2001-12-15'
        },
        {
            id: 'proj_004',
            type: 'utilities',
            name: 'Water Treatment Plant',
            location: 'Coastal Region',
            coordinates: { x: 35, y: 18 },
            status: 'completed',
            budget: 12.3,
            completion: 100,
            startDate: '1998-09-15',
            endDate: '1999-11-30'
        },
        {
            id: 'proj_005',
            type: 'roads',
            name: 'Bridge Reconstruction',
            location: 'Central Region',
            coordinates: { x: 28, y: 12 },
            status: 'construction',
            budget: 6.7,
            completion: 80,
            startDate: '1999-01-20',
            endDate: '2000-03-15'
        },
        {
            id: 'proj_006',
            type: 'schools',
            name: 'Technical Institute',
            location: 'Northern Region',
            coordinates: { x: 12, y: 10 },
            status: 'planning',
            budget: 18.9,
            completion: 5,
            startDate: '2000-04-01',
            endDate: '2002-09-30'
        }
    ];
    
    filteredProjects = projectsData.slice(); // Copy all projects initially
    updateProjectList();
}

// Generate ASCII map with project locations
function generateASCIIMap() {
    var mapDisplay = document.getElementById('mapDisplay');
    var map = '';
    var width = 40;
    var height = 25;
    
    // Initialize map grid
    var grid = [];
    for (var y = 0; y < height; y++) {
        grid[y] = [];
        for (var x = 0; x < width; x++) {
            grid[y][x] = ' ';
        }
    }
    
    // Add geographic features
    // Cities (represented by ╬)
    grid[8][15] = '╬';   // Northern City
    grid[15][25] = '╬';  // Central City
    grid[22][18] = '╬';  // Southern City
    grid[18][35] = '╬';  // Coastal City
    
    // Major roads (represented by ═)
    for (var i = 10; i < 30; i++) {
        grid[15][i] = '═';
    }
    for (var j = 8; j < 22; j++) {
        grid[j][20] = '║';
    }
    
    // Rivers (represented by ~)
    for (var k = 0; k < width; k += 3) {
        if (k + 5 < height) grid[k + 5][30] = '~';
    }
    
    // Add projects to map
    for (var p = 0; p < filteredProjects.length; p++) {
        var project = filteredProjects[p];
        var x = Math.min(project.coordinates.x, width - 1);
        var y = Math.min(project.coordinates.y, height - 1);
        
        var symbol = getProjectSymbol(project.type, project.status);
        grid[y][x] = symbol;
    }
    
    // Convert grid to string
    for (var row = 0; row < height; row++) {
        for (var col = 0; col < width; col++) {
            map += grid[row][col];
        }
        map += '\n';
    }
    
    mapDisplay.innerHTML = map;
}

// Get symbol for project type and status
function getProjectSymbol(type, status) {
    var symbols = {
        'roads': { 'planning': '📋', 'construction': '🚧', 'completed': '🛣️' },
        'schools': { 'planning': '📋', 'construction': '🚧', 'completed': '🏫' },
        'hospitals': { 'planning': '📋', 'construction': '🚧', 'completed': '🏥' },
        'utilities': { 'planning': '📋', 'construction': '🚧', 'completed': '⚡' }
    };
    
    return symbols[type] && symbols[type][status] ? symbols[type][status] : '❓';
}

// Filter projects based on selected criteria
function filterProjects() {
    var typeFilter = document.getElementById('projectFilter').value;
    var statusFilter = document.getElementById('statusFilter').value;
    
    filteredProjects = projectsData.filter(function(project) {
        var typeMatch = typeFilter === 'all' || project.type === typeFilter;
        var statusMatch = statusFilter === 'all' || project.status === statusFilter;
        return typeMatch && statusMatch;
    });
    
    updateProjectList();
    generateASCIIMap();
    updateProjectStatistics();
}

// Update project list table
function updateProjectList() {
    var tbody = document.getElementById('projectData');
    tbody.innerHTML = '';
    
    for (var i = 0; i < filteredProjects.length; i++) {
        var project = filteredProjects[i];
        var row = tbody.insertRow(-1);
        row.className = 'project-row';
        
        // Type
        var typeCell = row.insertCell(0);
        typeCell.innerHTML = getProjectTypeDisplay(project.type);
        
        // Project Name
        var nameCell = row.insertCell(1);
        nameCell.innerHTML = project.name;
        
        // Location
        var locationCell = row.insertCell(2);
        locationCell.innerHTML = project.location;
        
        // Status
        var statusCell = row.insertCell(3);
        statusCell.innerHTML = getStatusDisplay(project.status);
        
        // Budget
        var budgetCell = row.insertCell(4);
        budgetCell.innerHTML = '$' + project.budget + 'M';
        
        // Completion
        var completionCell = row.insertCell(5);
        completionCell.innerHTML = project.completion + '%';
        
        // Color code by status
        if (project.status === 'completed') {
            row.style.backgroundColor = '#E8F5E8';
        } else if (project.status === 'construction') {
            row.style.backgroundColor = '#FFF8E1';
        } else {
            row.style.backgroundColor = '#F0F8FF';
        }
    }
}

// Get display text for project type
function getProjectTypeDisplay(type) {
    var types = {
        'roads': '🛣️ Roads',
        'schools': '🏫 Schools',
        'hospitals': '🏥 Hospitals',
        'utilities': '⚡ Utilities'
    };
    return types[type] || type;
}

// Get display text for status
function getStatusDisplay(status) {
    var statuses = {
        'planning': '📋 Planning',
        'construction': '🚧 Construction',
        'completed': '✅ Completed'
    };
    return statuses[status] || status;
}

// Update project statistics
function updateProjectStatistics() {
    var totalProjects = projectsData.length;
    var activeProjects = projectsData.filter(function(p) { 
        return p.status !== 'completed'; 
    }).length;
    
    var totalBudget = projectsData.reduce(function(sum, p) { 
        return sum + p.budget; 
    }, 0);
    
    var avgCompletion = projectsData.reduce(function(sum, p) { 
        return sum + p.completion; 
    }, 0) / totalProjects;
    
    document.getElementById('totalProjects').innerHTML = totalProjects;
    document.getElementById('activeProjects').innerHTML = activeProjects;
    document.getElementById('totalBudget').innerHTML = '$' + totalBudget.toFixed(1) + 'M';
    document.getElementById('completionRate').innerHTML = avgCompletion.toFixed(0) + '%';
}

// Update budget chart
function updateBudgetChart() {
    var budgetChart = document.getElementById('budgetChart');
    
    // Calculate budget by category
    var budgets = {
        'roads': 0,
        'schools': 0,
        'hospitals': 0,
        'utilities': 0
    };
    
    for (var i = 0; i < projectsData.length; i++) {
        budgets[projectsData[i].type] += projectsData[i].budget;
    }
    
    var totalBudget = Object.values(budgets).reduce(function(a, b) { return a + b; }, 0);
    
    var chart = '';
    for (var type in budgets) {
        var percentage = (budgets[type] / totalBudget * 100).toFixed(1);
        var barLength = Math.floor(percentage / 2);
        var bar = '';
        for (var j = 0; j < barLength; j++) {
            bar += '█';
        }
        
        chart += getProjectTypeDisplay(type) + ': $' + budgets[type].toFixed(1) + 'M (' + percentage + '%)\n';
        chart += bar + '\n\n';
    }
    
    budgetChart.innerHTML = '<pre>' + chart + '</pre>';
}

// Update project timeline
function updateProjectTimeline() {
    var timeline = document.getElementById('projectTimeline');
    var timelineHTML = '';
    
    // Sort projects by start date
    var sortedProjects = projectsData.slice().sort(function(a, b) {
        return new Date(a.startDate) - new Date(b.startDate);
    });
    
    for (var i = 0; i < Math.min(sortedProjects.length, 5); i++) {
        var project = sortedProjects[i];
        var startDate = new Date(project.startDate);
        var endDate = new Date(project.endDate);
        
        timelineHTML += '<div class="timeline-item">';
        timelineHTML += '<strong>' + project.name + '</strong><br/>';
        timelineHTML += 'Start: ' + formatDate(startDate) + '<br/>';
        timelineHTML += 'End: ' + formatDate(endDate) + '<br/>';
        timelineHTML += 'Progress: ' + project.completion + '%<br/>';
        timelineHTML += '</div>';
    }
    
    timeline.innerHTML = timelineHTML;
}

// Zoom to specific region
function zoomToRegion() {
    var region = prompt('Enter region to zoom to (Northern, Central, Southern, Coastal):');
    if (region) {
        alert('Zooming to ' + region + ' region...\n(Feature would center map on selected region)');
    }
}

// Refresh map data
function refreshMap() {
    loadProjectsData();
    generateASCIIMap();
    updateProjectStatistics();
    updateBudgetChart();
    updateProjectTimeline();
    
    var syncElement = document.getElementById('projectSync');
    if (syncElement) {
        syncElement.innerHTML = 'Last updated: ' + formatTime(new Date());
    }
}