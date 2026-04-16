// Initialize Vercel Speed Insights
import { injectSpeedInsights } from 'https://cdn.jsdelivr.net/npm/@vercel/speed-insights@2.0.0/dist/index.mjs';

// Inject the Speed Insights tracking script
injectSpeedInsights({
  debug: false // Set to true if you want to see debug logs in development
});
