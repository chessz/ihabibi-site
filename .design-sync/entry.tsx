// design-sync bundle entry — re-exports the site's shared components as named
// exports (they are default exports in src/, which `export *` would miss).
import './process-shim';

export { default as Container } from '../src/components/Container';
export { default as Header } from '../src/components/Header';
export { default as Footer } from '../src/components/Footer';
export { default as PricingSection } from '../src/components/PricingSection';
