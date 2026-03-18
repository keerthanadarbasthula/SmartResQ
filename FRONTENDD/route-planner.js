// ============================================
// Nizamabad District Configuration
// ============================================

// All Nizamabad District Areas and Localities
const nizamabadAreas = {
    'Nizamabad City': [
        'gangasthan phase 1',
        'gangasthan phase 2',
        'gupanpally',
        'kanteshwar',
        'manikbandar',
        'rr chourastha','vinayak nagar',
        'Old Bus Stand Area',
        'Talab Area',
        'Clock Tower',
        'Shankar Nagar',
        'Indra Nagar'
    ],
    'Bodhan': [
        'Bodhan City Center',
        'Bodhan Residential Area',
        'Bodhan Market'
    ],
    'Farooqnagar': [
        'Farooqnagar Center',
        'Farooqnagar Residential'
    ],
    'Kamthee': [
        'Kamthee Town',
        'Kamthee Village'
    ],
    'Armoor': [
        'Armoor Center',
        'Armoor Village'
    ],
    'Dicholi': [
        'Dicholi Township'
    ]
};

// Nizamabad District Locations with Real Coordinates and Hospital Classification
const nizamabadLocations = {
    // Government Hospitals (Priority)
    'HD1': { 
        name: 'Government Hospital, Nizamabad', 
        lat: 18.6735, 
        lon: 78.1047, 
        type: 'Hospital',
        hospitalType: 'Government',
        city: 'Nizamabad'
    },
    'HD2': { 
        name: 'Government Medical College Hospital, Bodhan', 
        lat: 18.7100, 
        lon: 78.2500, 
        type: 'Hospital',
        hospitalType: 'Government',
        city: 'Bodhan'
    },
    // Private Hospitals
    'HD3': { 
        name: 'Apollo Hospital, Nizamabad', 
        lat: 18.6800, 
        lon: 78.1100, 
        type: 'Hospital',
        hospitalType: 'Private',
        city: 'Nizamabad'
    },
    'HD4': { 
        name: 'Yashoda Hospital, Bodhan', 
        lat: 18.7050, 
        lon: 78.2450, 
        type: 'Hospital',
        hospitalType: 'Private',
        city: 'Bodhan'
    },
    'HD5': { 
        name: 'Asha Hospital, Nizamabad', 
        lat: 18.6900, 
        lon: 78.0950, 
        type: 'Hospital',
        hospitalType: 'Private',
        city: 'Nizamabad'
    },
    'HD6': { 
        name: 'Primary Health Center, Farooqnagar', 
        lat: 18.5500, 
        lon: 78.1800, 
        type: 'Hospital',
        hospitalType: 'Government',
        city: 'Farooqnagar'
    },
    
    // Ambulance Stations
    'AS1': { 
        name: 'Ambulance Station - North', 
        lat: 18.7050, 
        lon: 78.1200, 
        type: 'Ambulance Station',
        city: 'Nizamabad'
    },
    'AS2': { 
        name: 'Ambulance Station - South', 
        lat: 18.6500, 
        lon: 78.1000, 
        type: 'Ambulance Station',
        city: 'Nizamabad'
    },
    'AS3': { 
        name: 'Ambulance Station - Bodhan', 
        lat: 18.7100, 
        lon: 78.2500, 
        type: 'Ambulance Station',
        city: 'Bodhan'
    },
    'AS4': { 
        name: 'Ambulance Station - Farooqnagar', 
        lat: 18.5500, 
        lon: 78.1800, 
        type: 'Ambulance Station',
        city: 'Farooqnagar'
    },
    
    // Local Areas (Starting Locations)
    'LA1': {
        name: 'Gangasthan Phase 1',
        lat: 18.6740,
        lon: 78.0980,
        type: 'Local Area',
        city: 'Nizamabad'
    },
    'LA2': {
        name: 'Gangasthan Phase 2',
        lat: 18.6720,
        lon: 78.1100,
        type: 'Local Area',
        city: 'Nizamabad'
    },
    'LA3': {
        name: 'Kanteshwar',
        lat: 18.6850,
        lon: 78.1250,
        type: 'Local Area',
        city: 'Nizamabad'
    },
    'LA4': {
        name: 'Gupanpally',
        lat: 18.6780,
        lon: 78.1150,
        type: 'Local Area',
        city: 'Nizamabad'
    },
    'LA5': {
        name: 'Mubaraknagar',
        lat: 18.6600,
        lon: 78.1050,
        type: 'Local Area',
        city: 'Nizamabad'
    },
    'LA6': {
        name: 'Bodhan City Center',
        lat: 18.7150,
        lon: 78.2550,
        type: 'Local Area',
        city: 'Bodhan'
    },
    // Additional Nizamabad local areas
    'LA7': {
        name: 'Old Bus Stand',
        lat: 18.6720,
        lon: 78.1100,
        type: 'Local Area',
        city: 'Nizamabad'
    },
    'LA8': {
        name: 'Arsapally',
        lat: 18.6760,
        lon: 78.1200,
        type: 'Local Area',
        city: 'Nizamabad'
    },
    'LA9': {
        name: 'Talab Area',
        lat: 18.6850,
        lon: 78.1250,
        type: 'Local Area',
        city: 'Nizamabad'
    },
    'LA10': {
        name: 'Clock Tower',
        lat: 18.6780,
        lon: 78.1150,
        type: 'Local Area',
        city: 'Nizamabad'
    },
    
    // Fire and Police Stations
    'FH1': { 
        name: 'Fire Station - Main', 
        lat: 18.6830, 
        lon: 78.1150, 
        type: 'Fire Station',
        city: 'Nizamabad'
    },
    'PH1': { 
        name: 'Police Station - Central', 
        lat: 18.6900, 
        lon: 78.1080, 
        type: 'Police Station',
        city: 'Nizamabad'
    }
};

// ============================================
// Traffic Zones and Congestion Patterns
// ============================================
const trafficZones = {
    'peak_congestion': [
        { lat: 18.6780, lon: 78.1150, radius: 0.02 }, // Clock Tower area
        { lat: 18.6720, lon: 78.1100, radius: 0.02 }, // Bus Stand
        { lat: 18.7100, lon: 78.2500, radius: 0.015 } // Bodhan Market
    ],
    'moderate_traffic': [
        { lat: 18.6735, lon: 78.1047, radius: 0.015 }, // Main Hospital
        { lat: 18.6600, lon: 78.1050, radius: 0.015 }  // Shankar Nagar
    ]
};

// ============================================
// Distance and Route Calculation
// ============================================

// Haversine formula for accurate distance calculation between two points
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

// Calculate if a point is in traffic congestion
function isInTrafficZone(lat, lon, zoneType = 'peak_congestion') {
    const zones = trafficZones[zoneType] || [];
    for (let zone of zones) {
        const dist = calculateDistance(lat, lon, zone.lat, zone.lon);
        if (dist <= zone.radius) return true;
    }
    return false;
}

// Calculate traffic impact on route
function calculateRouteTraffic(startLat, startLon, endLat, endLon) {
    const midpointLat = (startLat + endLat) / 2;
    const midpointLon = (startLon + endLon) / 2;
    
    let trafficFactor = 1.0;
    let trafficStatus = 'CLEAR';
    
    // Check if route passes through congestion zones
    if (isInTrafficZone(midpointLat, midpointLon, 'peak_congestion')) {
        trafficFactor = 1.8;
        trafficStatus = 'CONGESTED';
    } else if (isInTrafficZone(midpointLat, midpointLon, 'moderate_traffic')) {
        trafficFactor = 1.4;
        trafficStatus = 'MODERATE';
    }
    
    return { trafficFactor, trafficStatus };
}

// Get marker color based on type
function getMarkerColor(type, hospitalType = null) {
    if (type === 'Hospital') {
        return hospitalType === 'Government' ? '#2e7d32' : '#6a1b9a';
    }
    
    const colors = {
        'Hospital': '#e74c3c',           // Red
        'Ambulance Station': '#f39c12',  // Orange
        'Fire Station': '#e67e22',       // Dark Orange
        'Police Station': '#3498db'      // Blue
    };
    return colors[type] || '#95a5a6';
}

// Get traffic color
function getTrafficColor(trafficStatus) {
    const colors = {
        'CLEAR': '#27ae60',       // Green
        'MODERATE': '#f39c12',    // Orange
        'CONGESTED': '#c0392b'    // Dark Red
    };
    return colors[trafficStatus] || '#95a5a6';
}

// ============================================
// Hospital and Location Management
// ============================================

// Get all hospitals
function getAllHospitals() {
    return Object.entries(nizamabadLocations)
        .filter(([key, loc]) => loc.type === 'Hospital')
        .map(([key, loc]) => ({ key, ...loc }));
}

// Get government hospitals only
function getGovtHospitals() {
    return getAllHospitals().filter(h => h.hospitalType === 'Government');
}

// Get private hospitals only
function getPrivateHospitals() {
    return getAllHospitals().filter(h => h.hospitalType === 'Private');
}

// Find hospitals based on preference
function getHospitalsByPreference(preference) {
    if (preference === 'govt') {
        return getGovtHospitals();
    } else if (preference === 'private') {
        return getPrivateHospitals();
    }
    return getAllHospitals();
}

// Find nearest hospital of given type
function findNearestHospital(lat, lon, preference = 'govt') {
    const hospitals = getHospitalsByPreference(preference);
    let nearest = null;
    let minDistance = Infinity;
    
    for (let hospital of hospitals) {
        const dist = calculateDistance(lat, lon, hospital.lat, hospital.lon);
        if (dist < minDistance) {
            minDistance = dist;
            nearest = hospital;
        }
    }
    
    return nearest;
}

// Find nearest ambulance station
function findNearestAmbulance(location) {
    let nearest = null;
    let minDistance = Infinity;

    for (let key in nizamabadLocations) {
        const loc = nizamabadLocations[key];
        if (loc.type === 'Ambulance Station') {
            const dist = calculateDistance(location.lat, location.lon, loc.lat, loc.lon);
            if (dist < minDistance) {
                minDistance = dist;
                nearest = key;
            }
        }
    }

    return nearest ? `${nearest} - ${nizamabadLocations[nearest].name} (${minDistance.toFixed(1)} km)` : 'AS1 - Ambulance Station - North (6.5 km)';
}

// ============================================
// UI Population Functions
// ============================================

// Display hospital statistics
function displayHospitalStats() {
    const govtHospitals = getGovtHospitals();
    const privateHospitals = getPrivateHospitals();
    
    document.getElementById('govtHospitalCount').textContent = govtHospitals.length;
    document.getElementById('privateHospitalCount').textContent = privateHospitals.length;
    
    // Display government hospitals
    const govtList = document.getElementById('govtHospitalsList');
    govtList.innerHTML = '';
    govtHospitals.forEach(h => {
        const div = document.createElement('div');
        div.className = 'area-item govt';
        div.innerHTML = `<span>${h.key} - ${h.name}</span><br><small>${h.city}</small>`;
        govtList.appendChild(div);
    });
    
    // Display private hospitals
    const privateList = document.getElementById('privateHospitalsList');
    privateList.innerHTML = '';
    privateHospitals.forEach(h => {
        const div = document.createElement('div');
        div.className = 'area-item private';
        div.innerHTML = `<span>${h.key} - ${h.name}</span><br><small>${h.city}</small>`;
        privateList.appendChild(div);
    });
}

// Display all Nizamabad areas
function displayNizamabadAreas() {
    const areasList = document.getElementById('areasList');
    areasList.innerHTML = '';
    
    for (let city in nizamabadAreas) {
        nizamabadAreas[city].forEach(area => {
            const div = document.createElement('div');
            div.className = 'area-item';
            div.innerHTML = `<strong>${area}</strong> - ${city}`;
            areasList.appendChild(div);
        });
    }
}

// Populate location dropdowns
function populateLocationSelects() {
    const startSelect = document.getElementById('startLocation');
    const endSelect = document.getElementById('endLocation');

    // Start locations: all non-hospital locations
    for (let key in nizamabadLocations) {
        const location = nizamabadLocations[key];
        if (location.type !== 'Hospital') {
            const option = document.createElement('option');
            option.value = key;
            option.textContent = `${key} - ${location.name} (${location.city})`;
            startSelect.appendChild(option);
        }
    }

    // End locations: hospitals with type indicator (all by default)
    updateHospitalOptions();
    
    // Add event listener to preference dropdown
    const preferenceSelect = document.getElementById('hospitalPreference');
    if (preferenceSelect) {
        preferenceSelect.addEventListener('change', updateHospitalOptions);
    }
}

// Update hospital options based on preference
function updateHospitalOptions() {
    const preference = document.getElementById('hospitalPreference').value;
    const endSelect = document.getElementById('endLocation');
    
    // Clear existing hospital options (keep the first placeholder option)
    while (endSelect.options.length > 1) {
        endSelect.remove(1);
    }
    
    let hospitals = [];
    
    if (preference === 'govt') {
        hospitals = getGovtHospitals();
    } else if (preference === 'private') {
        hospitals = getPrivateHospitals();
    } else {
        hospitals = getAllHospitals();
    }
    
    // Get the key for each hospital
    const allKeys = Object.keys(nizamabadLocations);
    
    // Add filtered hospitals to dropdown
    hospitals.forEach(hospital => {
        const key = allKeys.find(k => nizamabadLocations[k].name === hospital.name);
        if (key) {
            const option = document.createElement('option');
            option.value = key;
            option.textContent = `${key} - ${hospital.name} [${hospital.hospitalType}]`;
            endSelect.appendChild(option);
        }
    });
}

// ============================================
// Map Drawing Functions
// ============================================

// Shared helper to set up canvas
function prepareCanvas(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return null;
    const ctx = canvas.getContext('2d');
    const width = canvas.offsetWidth;
    const height = 450;
    canvas.width = width;
    canvas.height = height;
    return { canvas, ctx, width, height };
}

// Draw comprehensive map
function drawMap(canvasId, startKey, endKey, trafficStatus) {
    const prepared = prepareCanvas(canvasId);
    if (!prepared) return;
    const { ctx, width, height } = prepared;

    // Background
    ctx.fillStyle = '#e8f4f8';
    ctx.fillRect(0, 0, width, height);

    const minLat = 18.5, maxLat = 18.8;
    const minLon = 77.9, maxLon = 78.3;
    const padX = width * 0.1;
    const padY = height * 0.1;
    const mapWidth = width - 2 * padX;
    const mapHeight = height - 2 * padY;
    const toCanvasX = (lon) => padX + ((lon - minLon) / (maxLon - minLon)) * mapWidth;
    const toCanvasY = (lat) => padY + ((maxLat - lat) / (maxLat - minLat)) * mapHeight;

    // Draw grid
    ctx.strokeStyle = '#bdc3c7';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= 4; i++) {
        const x = padX + (i * mapWidth / 4);
        ctx.beginPath();
        ctx.moveTo(x, padY);
        ctx.lineTo(x, padY + mapHeight);
        ctx.stroke();
        const y = padY + (i * mapHeight / 4);
        ctx.beginPath();
        ctx.moveTo(padX, y);
        ctx.lineTo(padX + mapWidth, y);
        ctx.stroke();
    }

    // Draw border
    ctx.strokeStyle = '#34495e';
    ctx.lineWidth = 2;
    ctx.strokeRect(padX, padY, mapWidth, mapHeight);

    // Draw roads
    ctx.strokeStyle = '#f0ad4e';
    ctx.lineWidth = 2;
    const keys = Object.keys(nizamabadLocations);
    for (let i = 0; i < keys.length; i++) {
        for (let j = i + 1; j < keys.length; j++) {
            const loc1 = nizamabadLocations[keys[i]];
            const loc2 = nizamabadLocations[keys[j]];
            ctx.beginPath();
            ctx.moveTo(toCanvasX(loc1.lon), toCanvasY(loc1.lat));
            ctx.lineTo(toCanvasX(loc2.lon), toCanvasY(loc2.lat));
            ctx.stroke();
        }
    }

    // Draw selected route with arrow
    if (startKey && endKey) {
        const startLoc = nizamabadLocations[startKey];
        const endLoc = nizamabadLocations[endKey];
        const startX = toCanvasX(startLoc.lon);
        const startY = toCanvasY(startLoc.lat);
        const endX = toCanvasX(endLoc.lon);
        const endY = toCanvasY(endLoc.lat);

        // Route line with traffic-dependent color
        const routeColor = getTrafficColor(trafficStatus);
        ctx.strokeStyle = routeColor;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();

        // Arrow at destination
        const headlen = 15;
        const angle = Math.atan2(endY - startY, endX - startX);
        ctx.fillStyle = routeColor;
        ctx.beginPath();
        ctx.moveTo(endX, endY);
        ctx.lineTo(endX - headlen * Math.cos(angle - Math.PI / 6), endY - headlen * Math.sin(angle - Math.PI / 6));
        ctx.lineTo(endX - headlen * Math.cos(angle + Math.PI / 6), endY - headlen * Math.sin(angle + Math.PI / 6));
        ctx.closePath();
        ctx.fill();
    }

    // Draw all locations with appropriate colors
    for (let key in nizamabadLocations) {
        const location = nizamabadLocations[key];
        const x = toCanvasX(location.lon);
        const y = toCanvasY(location.lat);

        // Determine color based on type
        let markerColor = location.type === 'Hospital' 
            ? getMarkerColor('Hospital', location.hospitalType)
            : getMarkerColor(location.type);

        // Draw marker circle
        ctx.fillStyle = markerColor;
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, 2 * Math.PI);
        ctx.fill();

        // Draw border
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Draw label
        ctx.fillStyle = '#2c3e50';
        ctx.font = 'bold 11px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(key, x, y - 15);
    }

    // Draw legend
    const legendX = padX + 10;
    const legendY = height - 130;

    ctx.font = 'bold 12px Arial';
    ctx.fillStyle = '#2c3e50';
    ctx.fillText('LEGEND:', legendX, legendY);

    const legendItems = [
        { label: 'Govt Hospital', color: '#2e7d32' },
        { label: 'Private Hospital', color: '#6a1b9a' },
        { label: 'Ambulance Station', color: '#f39c12' },
        { label: 'Local Area', color: '#95a5a6' }
    ];

    legendItems.forEach((item, index) => {
        const y = legendY + 20 + (index * 18);
        ctx.fillStyle = item.color;
        ctx.beginPath();
        ctx.arc(legendX + 10, y, 5, 0, 2 * Math.PI);
        ctx.fill();
        ctx.fillStyle = '#2c3e50';
        ctx.font = '11px Arial';
        ctx.textAlign = 'left';
        ctx.fillText(item.label, legendX + 25, y + 4);
    });

    // Draw title
    ctx.fillStyle = '#7f8c8d';
    ctx.font = '10px Arial';
    ctx.textAlign = 'left';
    ctx.fillText('Nizamabad District - Route Map', padX + 5, padY - 5);
}

// ============================================
// Route Calculation and Display
// ============================================

function calculateRoute() {
    const startKey = document.getElementById('startLocation').value;
    const preference = document.getElementById('hospitalPreference').value;
    const endKey = document.getElementById('endLocation').value;

    const routeLoading = document.getElementById('routeLoading');
    const routeError = document.getElementById('routeError');
    const routeResult = document.getElementById('routeResult');

    try {
        // Clear previous results
        routeError.classList.add('hidden');
        routeResult.classList.add('hidden');
        routeLoading.classList.remove('hidden');

        // Validate input
        if (!startKey) {
            throw new Error('Please select a start location');
        }

        if (!nizamabadLocations[startKey] || !nizamabadLocations[endKey]) {
            throw new Error('Invalid location selected');
        }

        // If no specific hospital selected but preference is set, find nearest hospital
        let destinationKey = endKey;
        if (!endKey) {
            const startLocation = nizamabadLocations[startKey];
            const nearestHospital = findNearestHospital(startLocation.lat, startLocation.lon, preference);
            if (!nearestHospital) {
                throw new Error('No hospital found matching your preference');
            }
            destinationKey = Object.keys(nizamabadLocations).find(key => 
                nizamabadLocations[key].name === nearestHospital.name
            );
        }

        if (!destinationKey) {
            throw new Error('Please select an end location');
        }

        if (startKey === destinationKey) {
            throw new Error('Start and end locations must be different');
        }

        // Simulate processing delay
        setTimeout(() => {
            try {
                const startLocation = nizamabadLocations[startKey];
                const endLocation = nizamabadLocations[destinationKey];

                // Calculate distance
                const distance = calculateDistance(
                    startLocation.lat, startLocation.lon,
                    endLocation.lat, endLocation.lon
                );

                // Calculate traffic impact
                const { trafficFactor, trafficStatus } = calculateRouteTraffic(
                    startLocation.lat, startLocation.lon,
                    endLocation.lat, endLocation.lon
                );

                // Calculate estimated time (base 40 km/h, adjusted for traffic)
                const baseTime = (distance / 40) * 60;
                const timeMinutes = Math.round(baseTime * trafficFactor);

                // Ambulance availability
                const ambulanceStatus = startLocation.type === 'Ambulance Station' ? 
                    'Available - 5 Ambulances' : 
                    'Nearest Station: ' + findNearestAmbulance(startLocation);

                // Update UI
                routeLoading.classList.add('hidden');
                document.getElementById('startLocationName').textContent = `${startKey} - ${startLocation.name}`;
                document.getElementById('destHospitalName').textContent = `${destinationKey} - ${endLocation.name} (${endLocation.hospitalType})`;
                document.getElementById('routeDistance').textContent = distance.toFixed(2) + ' km';
                document.getElementById('routeTime').textContent = timeMinutes + ' minutes (' + 
                    (trafficStatus === 'CLEAR' ? 'Light Traffic' : trafficStatus === 'MODERATE' ? 'Moderate Traffic' : 'Heavy Traffic') + ')';
                
                // Traffic status with color
                const trafficElement = document.getElementById('trafficStatus');
                trafficElement.textContent = trafficStatus;
                trafficElement.className = 'value traffic-indicator traffic-' + trafficStatus.toLowerCase();
                
                document.getElementById('ambulanceStatus').textContent = ambulanceStatus;

                // Map drawing handled visually via Google Maps embed; no canvas drawing needed here
                routeResult.classList.remove('hidden');

            } catch (error) {
                routeLoading.classList.add('hidden');
                routeError.textContent = error.message;
                routeError.classList.remove('hidden');
                console.error('Error:', error);
            }
        }, 800);

    } catch (error) {
        routeLoading.classList.add('hidden');
        routeError.textContent = error.message;
        routeError.classList.remove('hidden');
        console.error('Route error:', error);
    }
}

// ============================================
// Initialization
// ============================================

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    populateLocationSelects();
    displayHospitalStats();
});

// Get marker color based on type
function getMarkerColor(type) {
    const colors = {
        'Hospital': '#e74c3c',           // Red
        'Ambulance Station': '#f39c12',  // Orange
        'Fire Station': '#e67e22',       // Dark Orange
        'Police Station': '#3498db'      // Blue
    };
    return colors[type] || '#95a5a6';
}

// Populate location dropdowns
function populateLocationSelects() {
    const startSelect = document.getElementById('startLocation');
    const endSelect = document.getElementById('endLocation');

    // Clear any existing dynamic options (keep placeholder)
    while (startSelect.options.length > 1) {
        startSelect.remove(1);
    }

    // Start locations: only Nizamabad local areas
    for (let key in nizamabadLocations) {
        const location = nizamabadLocations[key];
        if (location.type === 'Local Area' && location.city === 'Nizamabad') {
            const option = document.createElement('option');
            option.value = key;
            option.textContent = location.name;
            startSelect.appendChild(option);
        }
    }

    // End locations: only hospitals (all cities)
    while (endSelect.options.length > 1) {
        endSelect.remove(1);
    }
    for (let key in nizamabadLocations) {
        const location = nizamabadLocations[key];
        if (location.type === 'Hospital') {
            const option = document.createElement('option');
            option.value = key;
            option.textContent = `${location.name} [${location.hospitalType}]`;
            endSelect.appendChild(option);
        }
    }
}

// Shared helper to set up canvas and helper functions
function prepareCanvas(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return null;
    const ctx = canvas.getContext('2d');
    const width = canvas.offsetWidth;
    const height = 450;
    canvas.width = width;
    canvas.height = height;
    return { canvas, ctx, width, height };
}

// Draw map on given canvas (id) with optional route highlight
function drawMap(canvasId, startKey, endKey, trafficStatus) {
    const prepared = prepareCanvas(canvasId);
    if (!prepared) return;
    const { ctx, width, height } = prepared;

    // fill background
    ctx.fillStyle = '#e8f4f8';
    ctx.fillRect(0, 0, width, height);

    const minLat = 18.5, maxLat = 18.8;
    const minLon = 77.9, maxLon = 78.3;
    const padX = width * 0.1;
    const padY = height * 0.1;
    const mapWidth = width - 2 * padX;
    const mapHeight = height - 2 * padY;
    const toCanvasX = (lon) => padX + ((lon - minLon) / (maxLon - minLon)) * mapWidth;
    const toCanvasY = (lat) => padY + ((maxLat - lat) / (maxLat - minLat)) * mapHeight;

    // grid and border
    ctx.strokeStyle = '#bdc3c7';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= 4; i++) {
        const x = padX + (i * mapWidth / 4);
        ctx.beginPath();
        ctx.moveTo(x, padY);
        ctx.lineTo(x, padY + mapHeight);
        ctx.stroke();
        const y = padY + (i * mapHeight / 4);
        ctx.beginPath();
        ctx.moveTo(padX, y);
        ctx.lineTo(padX + mapWidth, y);
        ctx.stroke();
    }
    ctx.strokeStyle = '#34495e';
    ctx.lineWidth = 2;
    ctx.strokeRect(padX, padY, mapWidth, mapHeight);

    // draw roads
    ctx.strokeStyle = '#f0ad4e';
    ctx.lineWidth = 2;
    const keys = Object.keys(nizamabadLocations);
    for (let i = 0; i < keys.length; i++) {
        for (let j = i + 1; j < keys.length; j++) {
            const loc1 = nizamabadLocations[keys[i]];
            const loc2 = nizamabadLocations[keys[j]];
            ctx.beginPath();
            ctx.moveTo(toCanvasX(loc1.lon), toCanvasY(loc1.lat));
            ctx.lineTo(toCanvasX(loc2.lon), toCanvasY(loc2.lat));
            ctx.stroke();
        }
    }

    // highlight route if provided
    if (startKey && endKey) {
        const start = nizamabadLocations[startKey];
        const end = nizamabadLocations[endKey];
        // choose safe or unsafe color
        const routeColor = trafficStatus === 'CONGESTED' ? '#c0392b' : '#27ae60';
        ctx.strokeStyle = routeColor;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(toCanvasX(start.lon), toCanvasY(start.lat));
        ctx.lineTo(toCanvasX(end.lon), toCanvasY(end.lat));
        ctx.stroke();
        const headlen = 15;
        const angle = Math.atan2(toCanvasY(end.lat)-toCanvasY(start.lat), toCanvasX(end.lon)-toCanvasX(start.lon));
        ctx.fillStyle = routeColor;
        ctx.beginPath();
        ctx.moveTo(toCanvasX(end.lon), toCanvasY(end.lat));
        ctx.lineTo(toCanvasX(end.lon) - headlen * Math.cos(angle - Math.PI/6), toCanvasY(end.lat) - headlen * Math.sin(angle - Math.PI/6));
        ctx.lineTo(toCanvasX(end.lon) - headlen * Math.cos(angle + Math.PI/6), toCanvasY(end.lat) - headlen * Math.sin(angle + Math.PI/6));
        ctx.closePath();
        ctx.fill();
    }

    // Draw selected route with arrow
    if (startKey && endKey) {
        const startLoc = nizamabadLocations[startKey];
        const endLoc = nizamabadLocations[endKey];
        const startX = toCanvasX(startLoc.lon);
        const startY = toCanvasY(startLoc.lat);
        const endX = toCanvasX(endLoc.lon);
        const endY = toCanvasY(endLoc.lat);

        // Draw route line
        ctx.strokeStyle = '#e74c3c';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();

        // Draw arrow
        const headlen = 15;
        const angle = Math.atan2(endY - startY, endX - startX);
        ctx.fillStyle = '#e74c3c';
        ctx.beginPath();
        ctx.moveTo(endX, endY);
        ctx.lineTo(endX - headlen * Math.cos(angle - Math.PI / 6), endY - headlen * Math.sin(angle - Math.PI / 6));
        ctx.lineTo(endX - headlen * Math.cos(angle + Math.PI / 6), endY - headlen * Math.sin(angle + Math.PI / 6));
        ctx.closePath();
        ctx.fill();
    }

    // Draw all locations
    for (let key in nizamabadLocations) {
        const location = nizamabadLocations[key];
        const x = toCanvasX(location.lon);
        const y = toCanvasY(location.lat);

        // Draw marker circle
        ctx.fillStyle = getMarkerColor(location.type);
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, 2 * Math.PI);
        ctx.fill();

        // Draw border
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Draw label
        ctx.fillStyle = '#2c3e50';
        ctx.font = 'bold 11px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(key, x, y - 15);
    }

    // Draw legend
    const legendX = padX + 10;
    const legendY = height - 100;
    const legendTypes = ['Hospital', 'Ambulance Station', 'Fire Station', 'Police Station'];

    ctx.font = 'bold 12px Arial';
    ctx.fillStyle = '#2c3e50';
    ctx.fillText('LEGEND:', legendX, legendY);

    legendTypes.forEach((type, index) => {
        const y = legendY + 20 + (index * 18);
        ctx.fillStyle = getMarkerColor(type);
        ctx.beginPath();
        ctx.arc(legendX + 10, y, 5, 0, 2 * Math.PI);
        ctx.fill();
        ctx.fillStyle = '#2c3e50';
        ctx.font = '11px Arial';
        ctx.textAlign = 'left';
        ctx.fillText(type, legendX + 25, y + 4);
    });

    // Draw coordinates
    ctx.fillStyle = '#7f8c8d';
    ctx.font = '10px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(`Nizamabad District`, padX + 5, padY - 5);
}

// Calculate route
function calculateRoute() {
    const startKey = document.getElementById('startLocation').value;
    const endKey = document.getElementById('endLocation').value;

    const routeLoading = document.getElementById('routeLoading');
    const routeError = document.getElementById('routeError');
    const routeResult = document.getElementById('routeResult');

    try {
        // Clear previous results
        routeError.classList.add('hidden');
        routeResult.classList.add('hidden');
        routeLoading.classList.remove('hidden');

        // Validate input
        if (!startKey || !endKey) {
            throw new Error('Please select both start and end locations');
        }

        if (startKey === endKey) {
            throw new Error('Start and end locations must be different');
        }

        if (!nizamabadLocations[startKey] || !nizamabadLocations[endKey]) {
            throw new Error('Invalid location selected');
        }

        // Simulate processing delay
        setTimeout(() => {
            try {
                const startLocation = nizamabadLocations[startKey];
                const endLocation = nizamabadLocations[endKey];

                // Calculate distance
                const distance = calculateDistance(
                    startLocation.lat, startLocation.lon,
                    endLocation.lat, endLocation.lon
                );

                // Calculate estimated time (average 40 km/h in city)
                const timeMinutes = Math.round((distance / 40) * 60);

                // Determine traffic status
                const trafficStatus = timeMinutes > 20 ? 'CONGESTED' : timeMinutes > 10 ? 'MODERATE' : 'CLEAR';

                // Ambulance availability
                const ambulanceStatus = startLocation.type === 'Ambulance Station' ? 
                    'Available - 5 Ambulances' : 
                    'Nearest Station: ' + findNearestAmbulance(startLocation);

                // Update UI
                routeLoading.classList.add('hidden');
                document.getElementById('routeDistance').textContent = distance.toFixed(2) + ' km';
                document.getElementById('routeTime').textContent = timeMinutes + ' minutes';
                // Traffic status with color background (uses classes in route.html)
                const trafficEl = document.getElementById('trafficStatus');
                trafficEl.textContent = trafficStatus;
                trafficEl.className = `value traffic-indicator traffic-${trafficStatus.toLowerCase()}`;
                document.getElementById('ambulanceStatus').textContent = ambulanceStatus;

                // Map drawing handled visually via Google Maps embed; no canvas drawing needed here
                routeResult.classList.remove('hidden');

            } catch (error) {
                routeLoading.classList.add('hidden');
                routeError.textContent = error.message;
                routeError.classList.remove('hidden');
                console.error('Error:', error);
            }
        }, 800);

    } catch (error) {
        routeLoading.classList.add('hidden');
        routeError.textContent = error.message;
        routeError.classList.remove('hidden');
        console.error('Route error:', error);
    }
}

// Find nearest ambulance station
function findNearestAmbulance(location) {
    let nearest = null;
    let minDistance = Infinity;

    for (let key in nizamabadLocations) {
        const loc = nizamabadLocations[key];
        if (loc.type === 'Ambulance Station') {
            const dist = calculateDistance(location.lat, location.lon, loc.lat, loc.lon);
            if (dist < minDistance) {
                minDistance = dist;
                nearest = key;
            }
        }
    }

    return nearest ? `${nearest} (${minDistance.toFixed(1)} km)` : 'AS1 (6.5 km)';
}

// Draw a full map in the lower card
function drawFullDemoMap() {
    const prepared = prepareCanvas('fullDemoMap');
    if (!prepared) return;
    const { ctx, width, height } = prepared;

    // simple background
    ctx.fillStyle = '#e8f4f8';
    ctx.fillRect(0, 0, width, height);

    // reuse same drawing logic but without route
    const minLat = 18.5, maxLat = 18.8;
    const minLon = 77.9, maxLon = 78.3;
    const padX = width * 0.1;
    const padY = height * 0.1;
    const mapWidth = width - 2 * padX;
    const mapHeight = height - 2 * padY;
    const toCanvasX = (lon) => padX + ((lon - minLon) / (maxLon - minLon)) * mapWidth;
    const toCanvasY = (lat) => padY + ((maxLat - lat) / (maxLat - minLat)) * mapHeight;

    // border
    ctx.strokeStyle = '#34495e';
    ctx.lineWidth = 2;
    ctx.strokeRect(padX, padY, mapWidth, mapHeight);

    // roads
    ctx.strokeStyle = '#f0ad4e';
    ctx.lineWidth = 2;
    const keys = Object.keys(nizamabadLocations);
    for (let i = 0; i < keys.length; i++) {
        for (let j = i + 1; j < keys.length; j++) {
            const loc1 = nizamabadLocations[keys[i]];
            const loc2 = nizamabadLocations[keys[j]];
            ctx.beginPath();
            ctx.moveTo(toCanvasX(loc1.lon), toCanvasY(loc1.lat));
            ctx.lineTo(toCanvasX(loc2.lon), toCanvasY(loc2.lat));
            ctx.stroke();
        }
    }

    // markers
    for (let key in nizamabadLocations) {
        const loc = nizamabadLocations[key];
        const x = toCanvasX(loc.lon);
        const y = toCanvasY(loc.lat);
        ctx.fillStyle = getMarkerColor(loc.type);
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, 2 * Math.PI);
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#2c3e50';
        ctx.font = 'bold 11px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(key, x, y - 15);
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    populateLocationSelects();
    drawFullDemoMap();
});
