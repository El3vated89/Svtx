import { execSync } from 'child_process';
try {
  execSync('git checkout servtrax-product-site/index.html');
  console.log('Restored');
} catch(e) {
  console.error(e.toString());
}
