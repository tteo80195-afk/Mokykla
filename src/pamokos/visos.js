// Tik bandymams: paskelbtos pamokos ir tos, kurios dar neatitinka viso standarto.
import paskelbtos from './index.js';
import S2 from './s2/index.js';
import E2 from './e2/index.js';
export default [...paskelbtos.filter((p) => p !== S2 && p !== E2), S2, E2];
