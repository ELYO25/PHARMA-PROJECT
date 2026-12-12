import fs from 'fs';
import path from 'path';

// Read sql file
const sqlPath = path.resolve(process.cwd(), 'temp_sql.txt');
if (!fs.existsSync(sqlPath)) {
  console.error("temp_sql.txt not found");
  process.exit(1);
}

const content = fs.readFileSync(sqlPath, 'utf8');

// Simple regex or line parser for INSERT INTO medicaments (id, nom_commercial, principes_actifs_dci, presentation, fabriquant, laboratoire) VALUES ...
const records: Array<{
  codeProduit: string;
  nomCommercial: string;
  dci: string;
  presentation: string;
  fabriquant: string;
  laboratoire: string;
}> = [];

// Match lines starting with '('
const regex = /\(\s*(\d+),\s*'([^']*(?:''[^']*)*)',\s*(?:NULL|'([^']*(?:''[^']*)*)')\s*,\s*(?:NULL|'([^']*(?:''[^']*)*)')\s*,\s*(?:NULL|'([^']*(?:''[^']*)*)')\s*,\s*(?:NULL|'([^']*(?:''[^']*)*)')\s*\)/g;

let match;
while ((match = regex.exec(content)) !== null) {
  const id = match[1];
  const nom = match[2]?.replace(/''/g, "'") || "";
  const dci = match[3]?.replace(/''/g, "'") || "";
  const pres = match[4]?.replace(/''/g, "'") || "";
  const fab = match[5]?.replace(/''/g, "'") || "";
  const lab = match[6]?.replace(/''/g, "'") || "";

  records.push({
    codeProduit: id,
    nomCommercial: nom,
    dci: dci,
    presentation: pres,
    fabriquant: fab,
    laboratoire: lab
  });
}

console.log(`Parsed ${records.length} records from SQL.`);

const tsOutput = `import { MadagascarMedicament } from "./madagascarMedicaments";

export const MADA_PARSED_DATABASE: MadagascarMedicament[] = ${JSON.stringify(records, null, 2)};
`;

fs.writeFileSync(path.resolve(process.cwd(), 'src/data/madaParsed.ts'), tsOutput, 'utf8');
console.log("Written to src/data/madaParsed.ts successfully!");
