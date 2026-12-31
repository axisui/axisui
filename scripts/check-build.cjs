const { spawnSync } = require('node:child_process');
const path = require('node:path');
const result = spawnSync(process.execPath, ['--test', path.join(__dirname, '../tests/build.test.cjs')], { stdio: 'inherit', env: { ...process.env, AXISUI_CHECK_DIST: '1' } });
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
