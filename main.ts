import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', "I've been guessing since the roundabout. The confident voice was for your benefit. Navigation ended.", 'utf8');
