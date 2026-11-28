// samples/ → samples.js ("샘플 데이터 불러오기"용). samples/를 고친 뒤 `node build-samples.js`
const fs = require('fs'), path = require('path');
const out = {};
for (const f of ['assets.csv', 'checks.csv']) out[f] = fs.readFileSync(path.join(__dirname, 'samples', f), 'utf8');
fs.writeFileSync(path.join(__dirname, 'samples.js'), '// build-samples.js로 생성 — samples/ 폴더 내용\nwindow.SAMPLES = ' + JSON.stringify(out, null, 1) + ';\n');
console.log('samples.js written');
