import XLSX from 'xlsx';
import path from 'path';
import fs from 'fs';
import { Pool } from '@neondatabase/serverless';
import ws from 'ws';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Get the current file path
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Setup database connection
if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL environment variable not set');
  process.exit(1);
}

const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });

async function setupTables() {
  try {
    // Create phones table if it doesn't exist
    await pool.query(`
      CREATE TABLE IF NOT EXISTS phones (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        price INTEGER NOT NULL,
        rating INTEGER NOT NULL DEFAULT 0,
        storage TEXT NOT NULL,
        ram TEXT NOT NULL,
        processor TEXT NOT NULL,
        rear_camera TEXT NOT NULL,
        front_camera TEXT NOT NULL,
        camera_sensor TEXT NOT NULL,
        display_type TEXT NOT NULL,
        battery_capacity TEXT NOT NULL,
        display_size TEXT NOT NULL,
        image TEXT NOT NULL,
        features JSONB NOT NULL
      )
    `);
    console.log('Tables created successfully');
  } catch (error) {
    console.error('Error creating tables:', error);
    process.exit(1);
  }
}

async function importData() {
  try {
    // Path to Excel file
    const excelPath = path.join(__dirname, '../attached_assets/miniproject.xlsx');
    
    if (!fs.existsSync(excelPath)) {
      console.error(`Excel file not found at ${excelPath}`);
      process.exit(1);
    }
    
    console.log(`Reading Excel file from ${excelPath}`);
    
    // Read Excel file
    const workbook = XLSX.readFile(excelPath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(worksheet);
    
    console.log(`Found ${data.length} phones in Excel file`);
    
    // Clear existing data
    await pool.query('TRUNCATE TABLE phones RESTART IDENTITY');
    
    // Insert data from Excel
    for (const row of data) {
      // Convert features to an array if it's a string
      let features = row.Features || 'AllRounder';
      if (typeof features === 'string') {
        features = features.split(',').map(f => f.trim());
      } else {
        features = ['AllRounder'];
      }
      
      // Use some sensible defaults for missing values
      const phoneData = {
        name: row.Name || 'Unknown Phone',
        price: parseInt(row.Price) || 10000,
        rating: parseFloat(row.Rating) || 3.5,
        storage: row.Storage || '64GB',
        ram: row.RAM || '4GB',
        processor: row.Processor || 'Unknown',
        rearCamera: row['Rear Camera'] || '12MP',
        frontCamera: row['Front Camera'] || '8MP',
        cameraSensor: row['Camera Sensor'] || 'Unknown',
        displayType: row['Display Type'] || 'AMOLED',
        batteryCapacity: row['Battery Capacity'] || '4000mAh',
        displaySize: row['Display Size'] || '6.5 inches',
        image: row.Image || 'https://via.placeholder.com/300',
        features: JSON.stringify(features)
      };
      
      // Insert into database
      await pool.query(`
        INSERT INTO phones (
          name, price, rating, storage, ram, processor, 
          rear_camera, front_camera, camera_sensor, 
          display_type, battery_capacity, display_size, 
          image, features
        ) VALUES (
          $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14
        )
      `, [
        phoneData.name, 
        phoneData.price, 
        phoneData.rating, 
        phoneData.storage, 
        phoneData.ram, 
        phoneData.processor, 
        phoneData.rearCamera, 
        phoneData.frontCamera, 
        phoneData.cameraSensor, 
        phoneData.displayType, 
        phoneData.batteryCapacity, 
        phoneData.displaySize, 
        phoneData.image, 
        phoneData.features
      ]);
      
      console.log(`Imported ${phoneData.name}`);
    }
    
    console.log('All data imported successfully');
  } catch (error) {
    console.error('Error importing data:', error);
  } finally {
    // Close database connection
    await pool.end();
  }
}

// Run the import process
async function run() {
  await setupTables();
  await importData();
}

run();