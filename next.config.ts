import type { NextConfig } from 'next';
const configuracao: NextConfig = { poweredByHeader: false, ...(process.env.NEXT_PUBLIC_DEMO === 'true' ? { output: 'export' as const, trailingSlash: true } : {}) };
export default configuracao;
