// Preload the same mandatory kernel used by the browser for the full suite.
import {readFileSync} from 'node:fs';
import {createGravityKernel} from '../gravity-wasm.js';
import {setDefaultGravityKernel} from '../gravity.js';
setDefaultGravityKernel(await createGravityKernel(readFileSync(new URL('../gravity-kernel.wasm',import.meta.url))));
