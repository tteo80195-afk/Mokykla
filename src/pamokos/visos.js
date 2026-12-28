// Tik bandymams: paskelbtos pamokos ir tos, kurios dar neatitinka viso standarto.
import paskelbtos from './index.js';
import S2 from './s2/index.js';
export default [...paskelbtos.filter((p) => p !== S2), S2];
