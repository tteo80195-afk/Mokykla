// Tik bandymams: paskelbtos pamokos ir tos, kurios dar neatitinka viso standarto.
import paskelbtos from './index.js';
import S2 from './s2/index.js';
import E2 from './e2/index.js';
import S3 from './s3/index.js';
import E3 from './e3/index.js';
import S4 from './s4/index.js';
import S5 from './s5/index.js';
import S6 from './s6/index.js';
import E4 from './e4/index.js';
import E5 from './e5/index.js';
import E6 from './e6/index.js';
import P1 from './p1/index.js';
import L1 from './l1/index.js';
const dar = [S2, E2, S3, E3, S4, S5, S6, E4, E5, E6, P1, L1];
export default [...paskelbtos.filter((p) => !dar.includes(p)), ...dar];
