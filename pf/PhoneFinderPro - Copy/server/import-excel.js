const xlsx = require('xlsx');
const fs = require('fs');
const path = require('path');
const { db } = require('./db');
const { phones } = require('../shared/schema');

// Check if Excel file exists
const excelPath = path.join(__dirname, '../attached_assets/miniproject.xlsx');

async function importExcelData() {
  console.log('Starting Excel import...');
  
  try {
    // Read Excel file
    const workbook = xlsx.readFile(excelPath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const data = xlsx.utils.sheet_to_json(worksheet);
    
    console.log(`Found ${data.length} phones in Excel file`);

    // Transform data to match our schema
    const phonesData = data.map((row, index) => {
      return {
        id: index + 1,
        name: row.Name || 'Unknown',
        price: parseInt(row.Price) || 0,
        rating: parseFloat(row.Rating) || 3.5,
        storage: row.Storage || '64GB',
        ram: row.RAM || '4GB',
        processor: row.Processor || 'Unknown',
        rearCamera: row['Rear Camera'] || 'Unknown',
        frontCamera: row['Front Camera'] || 'Unknown',
        cameraSensor: row['Camera Sensor'] || 'Unknown',
        displayType: row['Display Type'] || 'Unknown',
        batteryCapacity: row['Battery Capacity'] || 'Unknown',
        displaySize: row['Display Size'] || 'Unknown',
        image: row.Image || 'https://via.placeholder.com/300',
        features: typeof row.Features === 'string' 
          ? row.Features.split(',')
          : ['AllRounder']
      };
    });

    // Insert data into database
    console.log('Inserting phones into database...');
    for (const phone of phonesData) {
      await db.insert(phones).values(phone).onConflictDoNothing();
    }
    
    console.log('Data import completed successfully!');
  } catch (error) {
    console.error('Error importing Excel data:', error);
  }
}

// Run the import function
importExcelData();