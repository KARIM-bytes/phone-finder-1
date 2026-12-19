import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import * as schema from "../shared/schema";

neonConfig.webSocketConstructor = ws;

// In development mode, we'll create a mock pool and db
let pool: Pool;
let db: any;

if (process.env.NODE_ENV === 'development') {
  console.log('Running in development mode with mock database');
  // Create mock implementations
  pool = {} as Pool;
  db = {} as any;
} else {
  // Production mode - require real database connection
  if (!process.env.DATABASE_URL) {
    throw new Error(
      "DATABASE_URL must be set for production. Did you forget to provision a database?",
    );
  }
  pool = new Pool({ connectionString: process.env.DATABASE_URL });
  db = drizzle({ client: pool, schema });
}

export { pool, db };