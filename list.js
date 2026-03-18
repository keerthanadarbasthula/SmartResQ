const XLSX = require('xlsx');
const path = require('path');
const fs = require('fs');

const dbDir = path.join(__dirname, 'DATABASE');
const possibleNames = [
  'smartresq_database.xlsx',
  'smartresq_database_with_driver_contacts.xlsx',
];
let dbFile = possibleNames.map(n => path.join(dbDir, n)).find(p => fs.existsSync(p));
if (!dbFile) {
  console.error('no database file found');
  process.exit(1);
}
console.log('using', dbFile);

const wb = XLSX.readFile(dbFile);
const sheet = wb.Sheets['Ambulances'] || wb.Sheets['ambulances'] || wb.Sheets[wb.SheetNames[0]];
const data = XLSX.utils.sheet_to_json(sheet);
console.log(data.slice(0,5));
