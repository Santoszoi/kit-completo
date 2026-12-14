// Embed the Vite production assets for an offline, double-clickable demo.
import {readFileSync, writeFileSync} from 'node:fs';
const read = path => readFileSync('dist/' + path, 'utf8');
let html = read('index.html').replace(/<script[^>]*src="\/([^"]+)"[^>]*><\/script>/g,
  (_, path) => '<script type="module">' + read(path).replaceAll('</script','<\\/script') + '</script>');
html = html.replace(/<link[^>]*href="\/([^"]+\.css)"[^>]*>/g, (_, path) => '<style>' + read(path) + '</style>');
writeFileSync('DEMO.html', html);
