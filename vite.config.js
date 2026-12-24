import { readdirSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Changes on every build, so image URLs that 404'd before a deploy are fetched again.
  define: {
    __BUILD_ID__: JSON.stringify(Date.now().toString(36)),
    // Public files are served unchanged. Index covers without probing missing URLs.
    __HISTORY_COVER_FILES__: JSON.stringify(
      readdirSync(new URL('./public/istoria-lumii/images/', import.meta.url))
        .filter((name) => name.startsWith('hero-') && name.endsWith('.webp'))
    )
  },
  server: {
    port: 5173,
    open: false
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'lucide-react'],
          'data-star-wars': [
            './src/data/erasAndMedia.js',
            './src/data/charactersAndPlanets.js',
            './src/data/cloneWarsChronology.js',
            './src/data/andorRebelsChronology.js'
          ],
          'data-prestige-tv': [
            './src/data/showsMadMenSopranos.js',
            './src/data/showsWireSeveranceAndor.js',
            './src/data/showsStarWarsTv.js',
            './src/data/showsTrueDetective.js'
          ],
          'data-classic-tv': [
            './src/data/showsColumbo.js',
            './src/data/showsTwilightZone.js'
          ],
          'data-more-tv': [
            './src/data/showsMoonlightingMindhunter.js',
            './src/data/showsBandOfBrothersTwinPeaks.js'
          ],
          'data-tng': [
            './src/data/showsStarTrekTng.js',
            './src/data/showsTngPart1.js',
            './src/data/showsTngPart2.js'
          ],
          'data-sitcoms': [
            './src/data/showsSeinfeld.js',
            './src/data/showsSeinfeldPart1.js',
            './src/data/showsSeinfeldPart2.js',
            './src/data/showsTheOfficeUs.js',
            './src/data/showsOfficePart1.js',
            './src/data/showsOfficePart2.js'
          ]
        }
      }
    }
  }
});
