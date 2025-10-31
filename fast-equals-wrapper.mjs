// Wrapper to fix Replit's npm cache serving corrupted fast-equals package
// The package is missing ESM dist/esm/ directory, only has dist/cjs/
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const fastEqualsModule = require('fast-equals/dist/cjs/index.cjs');

// Export both default and named exports
export default fastEqualsModule;
export const {
  circularDeepEqual,
  circularShallowEqual,
  createCustomEqual,
  createCustomCircularEqual,
  deepEqual,
  sameValueZeroEqual,
  shallowEqual,
  strictCircularDeepEqual,
  strictCircularShallowEqual,
  strictDeepEqual,
  strictShallowEqual
} = fastEqualsModule;
