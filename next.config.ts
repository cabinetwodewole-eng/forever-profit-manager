import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    VITE_BASE44_BACKEND_URL: process.env.VITE_BASE44_BACKEND_URL || 'https://base44.app',
    VITE_BASE44_APP_ID: process.env.VITE_BASE44_APP_ID || '69ed968385255b33d2bfa61d',
  },
};

export default nextConfig;
