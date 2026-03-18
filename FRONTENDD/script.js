const API_BASE = "http://localhost:5000";
const TIMEOUT = 10000; // 10 seconds

async function loadAmbulances() {
    await fetchData(
        "/ambulances",
        "ambulanceList",
        "ambulanceLoading",
        "ambulanceError",
        (ambulances) => {
            if (!ambulances || ambulances.length === 0) {
                return '<div class="no-data">No ambulances available</div>';
            }
            
            const MIN_DISPLAY = 5;
            const MAX_DISPLAY = 10;
            const totalCount = ambulances.length;
            const displayCount = Math.min(Math.max(totalCount, MIN_DISPLAY), MAX_DISPLAY);
            const displayAmbulances = ambulances.slice(0, displayCount);
            const hasMore = totalCount > MAX_DISPLAY;
            
            // helper in case the spreadsheet has phone / driver columns under various names
            function getPhone(item) {
                // explicit common keys first (include your "phn_number" column)
                if (item.phone) return item.phone;
                if (item.phone_number) return item.phone_number;
                if (item.phn_number) return item.phn_number;
                if (item.driver_phone) return item.driver_phone;
                if (item.contact) return item.contact;
                if (item.contact_number) return item.contact_number;

                // fallback: any column that looks like a phone/contact field
                const phoneKey = Object.keys(item).find(k => {
                    const key = k.toLowerCase();
                    return key.includes('phone') || key.includes('contact');
                });
                return phoneKey ? item[phoneKey] : '';
            }

            function getDriverName(item) {
                if (item.driver_name) return item.driver_name;
                if (item.driver) return item.driver;

                // fallback: any column whose header mentions both "driver" and "name"
                const key = Object.keys(item).find(k => {
                    const lower = k.toLowerCase();
                    return lower.includes('driver') && lower.includes('name');
                });
                return key ? item[key] : '';
            }

            let html = displayAmbulances.map(a => {
                const phone = getPhone(a);

                // build call button only if we have a number
                const callButton = phone
                    ? `<button 
                            class="btn-primary" 
                            style="margin-top:8px; padding:6px 12px; font-size:0.9em;"
                            onclick="window.location.href='tel:${sanitize(phone)}'">
                            Call Driver
                       </button>`
                    : '';

                const driverName = getDriverName(a) || 'Unknown';

                return `
                <div class="list-item">
                    <div class="list-item-title">${sanitize(a.ambulance_number || 'N/A')}</div>
                    <div class="list-item-detail">
                        Status: ${sanitize(a.status || 'Unknown')}<br/>
                        Driver: ${sanitize(driverName)}
                        ${callButton}
                    </div>
                </div>
            `;
            }).join('');
            
            if (hasMore) {
                html += `<div class="info-message" style="margin-top: 10px; padding: 10px; background: #e3f2fd; border-left: 4px solid #2196f3; border-radius: 4px;">
                    <strong>Showing 1-${displayCount} of ${totalCount} ambulances</strong>
                </div>`;
            }
            
            return html;
        }
    );
}

async function loadHospitals() {
    await fetchData(
        "/hospitals",
        "hospitalList",
        "hospitalLoading",
        "hospitalError",
        (hospitals) => {
            if (!hospitals || hospitals.length === 0) {
                return '<div class="no-data">No hospitals available</div>';
            }
            
            const MIN_DISPLAY = 5;
            const MAX_DISPLAY = 10;
            const totalCount = hospitals.length;
            const displayCount = Math.min(Math.max(totalCount, MIN_DISPLAY), MAX_DISPLAY);
            const displayHospitals = hospitals.slice(0, displayCount);
            const hasMore = totalCount > MAX_DISPLAY;
            
            let html = displayHospitals.map(h => `
                <div class="list-item">
                    <div class="list-item-title">${sanitize(h.hospital_name || 'N/A')}</div>
                    <div class="list-item-detail">Available Beds: ${sanitize(h.beds_available || '0')}</div>
                </div>
            `).join('');
            
            if (hasMore) {
                html += `<div class="info-message" style="margin-top: 10px; padding: 10px; background: #e3f2fd; border-left: 4px solid #2196f3; border-radius: 4px;">
                    <strong>Showing 1-${displayCount} of ${totalCount} hospitals</strong>
                </div>`;
            }
            
            return html;
        }
    );
}

// New feature: blood bank search by blood group
async function loadBloodBanks() {
    const group = document.getElementById('bloodGroup').value;

    // Always get all records; we filter on the frontend to be robust to column names
    await fetchData(
        '/bloodbanks',
        "bloodList",
        "bloodLoading",
        "bloodError",
        (banks) => {
            if (!banks || banks.length === 0) {
                return '<div class="no-data">No matching bank records found</div>';
            }

            // helpers to handle different column header names
            function getBankName(b) {
                if (b.bank_name) return b.bank_name;
                const key = Object.keys(b).find(k => k.toLowerCase().includes('bank'));
                return key ? b[key] : 'Unknown';
            }

            function getGroup(b) {
                if (b.blood_group) return b.blood_group;
                const key = Object.keys(b).find(k => k.toLowerCase().includes('group'));
                return key ? b[key] : '';
            }

            function getUnits(b) {
                if (b.units_available) return b.units_available;
                const key = Object.keys(b).find(k => k.toLowerCase().includes('unit'));
                return key ? b[key] : '0';
            }

            function getLocation(b) {
                if (b.location) return b.location;
                const key = Object.keys(b).find(k => k.toLowerCase().includes('location') || k.toLowerCase().includes('area'));
                return key ? b[key] : 'N/A';
            }

            const normalize = (s) => String(s ?? '').toUpperCase().replace(/\s+/g, '');

            // Two supported formats:
            // 1) Row format: each row has blood_group + units_available
            // 2) Matrix format: each row is a bank, and columns are A+, A-, B+, ... holding units
            const sampleKeys = Object.keys(banks[0] || {});
            const isRowFormat = sampleKeys.some(k => normalize(k) === 'BLOOD_GROUP') || banks.some(b => b.blood_group != null);

            function findMatrixGroupKey(row, selectedGroup) {
                if (!selectedGroup) return null;
                const target = normalize(selectedGroup);
                const keys = Object.keys(row);
                // exact match after normalization (handles headers like "A +" as well)
                const exact = keys.find(k => normalize(k) === target);
                if (exact) return exact;
                // sometimes headers contain extra text like "A+ Units"
                const contains = keys.find(k => normalize(k).includes(target));
                return contains || null;
            }

            let rowsToShow = banks;
            if (!isRowFormat) {
                // Matrix format needs a selected group to pick the right column
                if (!group) {
                    return '<div class="no-data">Select a blood group to view units for each bank.</div>';
                }
                // Filter to banks that have some units for that selected group
                rowsToShow = banks.filter(b => {
                    const key = findMatrixGroupKey(b, group);
                    if (!key) return false;
                    const units = b[key];
                    return units != null && String(units).trim() !== '' && String(units).trim() !== '0';
                });
                if (rowsToShow.length === 0) {
                    // fall back to showing all banks even if units are 0/blank
                    rowsToShow = banks;
                }
            } else if (group) {
                // Row format: filter by selected group (but fall back to all if no match)
                const target = normalize(group);
                const filtered = banks.filter(b => normalize(getGroup(b)) === target);
                rowsToShow = filtered.length > 0 ? filtered : banks;
            }

            const MIN_DISPLAY = 5;
            const MAX_DISPLAY = 20;
            const totalCount = rowsToShow.length;
            const displayCount = Math.min(Math.max(totalCount, MIN_DISPLAY), MAX_DISPLAY);
            const displayBanks = rowsToShow.slice(0, displayCount);
            const hasMore = totalCount > MAX_DISPLAY;

            // header row to make column meanings clear
            let html = `
                <div class="list-item list-header">
                    <div class="list-item-title">Bank Name</div>
                    <div class="list-item-detail">Group • Units • Location</div>
                </div>
            `;
            html += displayBanks.map(b => {
                let groupLabel = group || getGroup(b) || '';
                let unitsVal = '';

                if (isRowFormat) {
                    groupLabel = getGroup(b) || groupLabel;
                    unitsVal = getUnits(b);
                } else {
                    const key = findMatrixGroupKey(b, group);
                    unitsVal = key ? b[key] : '';
                }

                return `
                    <div class="list-item">
                        <div class="list-item-title">${sanitize(getBankName(b))}</div>
                        <div class="list-item-detail">Group: ${sanitize(groupLabel)} • Units: ${sanitize(unitsVal ?? '0')}<br/>
                            Location: ${sanitize(getLocation(b))}
                        </div>
                    </div>
                `;
            }).join('');

            if (hasMore) {
                html += `<div class="info-message" style="margin-top: 10px; padding: 10px; background: #e3f2fd; border-left: 4px solid #2196f3; border-radius: 4px;">
                    <strong>Showing 1-${displayCount} of ${totalCount} banks</strong>
                </div>`;
            }

            return html;
        }
    );
}

async function fetchData(endpoint, listElementId, loadingElementId, errorElementId, formatFn) {
    const listElement = document.getElementById(listElementId);
    const loadingElement = document.getElementById(loadingElementId);
    const errorElement = document.getElementById(errorElementId);

    // if any element is missing (different page), abort silently
    if (!listElement || !loadingElement || !errorElement) {
        console.warn(`fetchData called on page without elements: ${listElementId}, ${loadingElementId}, ${errorElementId}`);
        return;
    }

    try {
        // Clear previous errors and data
        errorElement.classList.add("hidden");
        listElement.innerHTML = "";
        loadingElement.classList.remove("hidden");

        // Fetch with timeout
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), TIMEOUT);

        const response = await fetch(`${API_BASE}${endpoint}`, {
            signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
            throw new Error(`Server error: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();

        // Validate data structure
        if (!Array.isArray(data)) {
            throw new Error("Invalid data format received from server");
        }

        // Clear loading state
        loadingElement.classList.add("hidden");

        // Render data
        listElement.innerHTML = formatFn(data);

    } catch (error) {
        loadingElement.classList.add("hidden");
        let errorMessage = "Unknown error occurred";

        if (error.name === "AbortError") {
            errorMessage = "Request timed out. Please check your connection and try again.";
        } else if (error instanceof TypeError) {
            errorMessage = "Unable to connect to server. Make sure the backend is running at http://localhost:5000.";
        } else if (error instanceof SyntaxError) {
            errorMessage = "Invalid response from server.";
        } else {
            errorMessage = error.message || errorMessage;
        }

        // Provide retry action and a hint for starting the server
        errorElement.innerHTML = `
            <div>${sanitize(errorMessage)}</div>
            <div style="margin-top:8px">
                <button class="btn-primary" onclick="retryFetch('${endpoint}')">Retry</button>
                <button class="btn-secondary" onclick="showBackendHelp()" style="margin-left:8px">How to start backend</button>
            </div>
        `;
        errorElement.classList.remove("hidden");
        console.error(`Error fetching ${endpoint}:`, error);
    }
}

function sanitize(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// Retry helper called by the retry button in error UI
function retryFetch(endpoint) {
    if (endpoint === '/ambulances') return loadAmbulances();
    if (endpoint === '/hospitals') return loadHospitals();
    // fallback: reload page
    location.reload();
}

// Show simple instructions to start the backend
function showBackendHelp() {
    const help = `
        Backend should run on port 5000. From project root run:\n\n        cd BACKEND && npm install && npm start\n\n        Or run the provided start.bat on Windows to start both backend and a simple frontend server.`;
    alert(help);
}

