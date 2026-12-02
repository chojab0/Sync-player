// 안드로이드 적응형 아이콘 XML 보정 — @capacitor/assets 는 앞·뒷면 모두 16.7% 안쪽으로 넣는다.
// 뒷면까지 안쪽으로 들어가면 아이콘 테두리에 각진 사각형이 보여서, 뒷면은 화면 끝까지 채운다.
//   실행: node scripts/patch-android-icon.mjs   (assets 생성 뒤에)
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const resDir = resolve(here, '..', 'android', 'app', 'src', 'main', 'res', 'mipmap-anydpi-v26');

const XML = `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@mipmap/ic_launcher_background" />
    <foreground>
        <inset android:drawable="@mipmap/ic_launcher_foreground" android:inset="16.7%" />
    </foreground>
</adaptive-icon>
`;

let touched = 0;
for (const name of ['ic_launcher.xml', 'ic_launcher_round.xml']) {
  const p = resolve(resDir, name);
  if (!existsSync(p)) continue;
  const now = readFileSync(p, 'utf8');
  if (now === XML) continue;
  writeFileSync(p, XML);
  touched++;
}
console.log(touched ? 'adaptive-icon XML 보정: ' + touched + '개' : 'adaptive-icon XML: 이미 반영됨');
