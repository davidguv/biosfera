import {copyFileSync} from 'node:fs';
copyFileSync(new URL('../THIRD_PARTY_LICENSES.txt', import.meta.url), new URL('../dist/THIRD_PARTY_LICENSES.txt', import.meta.url));
