// Wrapper to fix Replit's npm cache serving corrupted postcss package
// The package is missing .mjs files, only has .cjs/.js versions
import postcssModule from 'postcss/lib/postcss.js';

// Export both default and named exports
export default postcssModule;
export const {
  stringify,
  parse,
  fromJSON,
  list,
  comment,
  atRule,
  decl,
  rule,
  root,
  document,
  CssSyntaxError,
  Declaration,
  Container,
  Processor,
  Document,
  Comment,
  Warning,
  AtRule,
  Result,
  Input,
  Rule,
  Root,
  Node,
  LazyResult
} = postcssModule;
