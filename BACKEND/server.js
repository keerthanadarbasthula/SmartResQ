const express = require("express");
const cors = require("cors");
const XLSX = require("xlsx");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// serve frontend assets (css/js) from FRONTENDD under /FRONTENDD
const projectRoot = path.join(__dirname, "..");
app.use("/FRONTENDD", express.static(path.join(projectRoot, "FRONTENDD")));

// serve the main HTML pages from project root (one-port setup)
app.get("/", (req, res) => res.sendFile(path.join(projectRoot, "index.html")));
app.get("/index.html", (req, res) => res.sendFile(path.join(projectRoot, "index.html")));
app.get("/ambulances.html", (req, res) => res.sendFile(path.join(projectRoot, "ambulances.html")));
app.get("/hospitals.html", (req, res) => res.sendFile(path.join(projectRoot, "hospitals.html")));
app.get("/route.html", (req, res) => res.sendFile(path.join(projectRoot, "route.html")));
app.get("/blood.html", (req, res) => res.sendFile(path.join(projectRoot, "blood.html")));


// Locate the database file in the DATABASE folder.  The workbook must
// contain sheets named "Ambulances", "Hospitals", "EmergencyRequests" and
// (for the new feature) "BloodBanks".  The BloodBanks sheet should have
// columns such as bank_name, blood_group, units_available, location, etc.
//
// Support multiple filename variations so users can add driver contact columns
// without having to rename the file manually.  The code will use the first
// matching file it finds.
const fs = require('fs');
const dbDir = path.join(__dirname, "..", "DATABASE")
const possibleNames = [
    "smartresq_database_cleaned.xlsx",
    "smartresq_updated_database.xlsx",
    "smartresq_complete_system_database.xlsx",
    "smartresq_database.xlsx",
    "smartresq_database_with_driver_contacts.xlsx",
    // future variants can be added here
];
let filePath = possibleNames
    .map(n => path.join(dbDir, n))
    .find(p => fs.existsSync(p));

if (!filePath) {
    throw new Error("No database workbook found in DATABASE directory.");
}

// Helper to read from Excel, tolerant to sheet name variations
function readExcelByCandidates(candidates) {
    const workbook = XLSX.readFile(filePath);

    // 1) Try exact name match
    let chosen = candidates.find(name => workbook.Sheets[name]);

    // 2) Case‑insensitive exact match
    if (!chosen) {
        const lowerMap = {};
        for (const sheetName of workbook.SheetNames) {
            lowerMap[sheetName.toLowerCase()] = sheetName;
        }
        for (const cand of candidates) {
            const key = String(cand).toLowerCase();
            if (lowerMap[key]) {
                chosen = lowerMap[key];
                break;
            }
        }
    }

    // 3) Fuzzy match: any sheet that CONTAINS the keyword (e.g. "Ambulances Data")
    if (!chosen) {
        const lowerNames = workbook.SheetNames.map(name => name.toLowerCase());
        for (const cand of candidates) {
            const key = String(cand).toLowerCase();
            const idx = lowerNames.findIndex(name => name.includes(key));
            if (idx !== -1) {
                chosen = workbook.SheetNames[idx];
                break;
            }
        }
    }

    if (!chosen) {
        console.error(
            "No matching sheet found. Available sheets:",
            workbook.SheetNames,
            "Tried candidates:",
            candidates
        );
        return [];
    }

    const sheet = workbook.Sheets[chosen];
    const json = XLSX.utils.sheet_to_json(sheet);
    console.log(`Loaded sheet "${chosen}" with ${json.length} rows`);
    return json;
}

// Debug endpoint: see workbook sheets + sample columns
app.get("/debug/sheets", (req, res) => {
    try {
        const workbook = XLSX.readFile(filePath);
        const sheetSummaries = workbook.SheetNames.map((name) => {
            const sheet = workbook.Sheets[name];
            const rows = XLSX.utils.sheet_to_json(sheet);
            const sample = rows && rows.length > 0 ? rows[0] : null;
            return {
                sheet: name,
                rowCount: Array.isArray(rows) ? rows.length : 0,
                sampleKeys: sample ? Object.keys(sample) : [],
            };
        });
        res.json({
            filePath,
            sheetNames: workbook.SheetNames,
            sheets: sheetSummaries,
        });
    } catch (e) {
        res.status(500).json({ error: String(e?.message || e) });
    }
});

// Get Ambulances
app.get("/ambulances", (req, res) => {
    const data = readExcelByCandidates([
        "Ambulances",
        "AMBULANCES",
        "Ambulance",
        "AMBULANCE"
    ]);
    res.json(data);
});

// Get Hospitals
app.get("/hospitals", (req, res) => {
    const data = readExcelByCandidates([
        "Hospitals",
        "HOSPITALS",
        "Hospital",
        "HOSPITAL"
    ]);
    res.json(data);
});

// Get Emergency Requests
app.get("/requests", (req, res) => {
    const data = readExcelByCandidates([
        "EmergencyRequests",
        "EMERGENCYREQUESTS",
        "Requests",
        "REQUESTS"
    ]);
    res.json(data);
});

// Get Blood Banks (optional ?group=)
app.get("/bloodbanks", (req, res) => {
    const data = readExcelByCandidates([
        "BloodBanks",
        "BLOODBANKS",
        "Blood Banks",
        "BLOOD BANKS",
        "blood_banks",
        "BLOOD_BANKS",
        "Blood_Banks",
        "Bank Name",
        "BANK NAME",
        "bank name",
        // broad fallbacks (fuzzy match will pick sheets containing these words)
        "blood",
        "bank"
    ]);
    res.json(data);
});

// Helpful: explain why some pages show empty output
app.get("/health", (req, res) => {
    try {
        const workbook = XLSX.readFile(filePath);
        res.json({
            ok: true,
            filePath,
            sheetNames: workbook.SheetNames,
            note: workbook.SheetNames.length === 1 && workbook.SheetNames[0].toLowerCase().includes("blood")
                ? "Your current Excel file only contains blood bank data. Add Ambulances/Hospitals sheets to this workbook, or switch filePath to a workbook that has them."
                : "Workbook loaded."
        });
    } catch (e) {
        res.status(500).json({ ok: false, error: String(e?.message || e) });
    }
});
app.listen(5000, () => {
    console.log("Server running on port 5000");
});