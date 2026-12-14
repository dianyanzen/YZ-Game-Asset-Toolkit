import os from 'node:os';
import {profileHardware} from './profile.mjs';
const facts={cores:os.availableParallelism?.()??os.cpus().length,ramGiB:os.totalmem()/2**30,availableGiB:os.freemem()/2**30,gpuVerified:false};
console.log(JSON.stringify({platform:os.platform(),arch:os.arch(),...profileHardware(facts)},null,2));
