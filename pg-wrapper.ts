// Workaround for corrupted npm packages in Replit npm cache
// pg, cors, and other packages are missing ES module exports, only have CommonJS
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const pg = require('pg');

export const Pool = pg.Pool;
export const Client = pg.Client;
export default pg;
