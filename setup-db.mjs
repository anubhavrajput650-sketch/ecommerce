import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

async function setup() {
  try {
    console.log('Installing dependencies...');
    const { stdout, stderr } = await execAsync('npm install', { cwd: 'c:\\vs code\\Phython\\ecommerce' });
    console.log(stdout);
    if (stderr) console.error(stderr);
    
    console.log('Running Prisma migrations...');
    const migrate = await execAsync('npm run prisma:migrate', { cwd: 'c:\\vs code\\Phython\\ecommerce\\apps\\api' });
    console.log(migrate.stdout);
    
    console.log('Database setup complete!');
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

setup();
