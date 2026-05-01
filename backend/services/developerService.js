import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const developersPath = path.join(__dirname, '../data/developers.json');

export function getDevelopers() {
  const data = fs.readFileSync(developersPath, 'utf8');
  return JSON.parse(data);
}

export function getDeveloperById(id) {
  const developers = getDevelopers();
  return developers.find(dev => dev.id === id);
}
