// GitHub Pages has no SPA routing. Serving index.html as 404.html lets deep links
// such as /projects/amrpa load the app, which then renders the right page.
import { copyFileSync, writeFileSync } from 'node:fs';
copyFileSync('dist/index.html', 'dist/404.html');
writeFileSync('dist/.nojekyll', '');
console.log('Wrote dist/404.html and dist/.nojekyll');
