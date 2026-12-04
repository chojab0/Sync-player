// iOS Info.plist 보정 — 빌드 직전에 한 번 돌려서 확실히 반영되게 한다.
//   ① UIBackgroundModes = [audio]  : 화면을 꺼도·다른 앱으로 가도 재생이 이어지게
//   ② UIRequiredDeviceCapabilities armv7 → arm64 : 요즘 기기에서 설치가 막히지 않게
//   ③ NSFaceIDUsageDescription     : 게스트 참여 2차 인증의 Face ID 확인 (12/04)
// 여러 번 돌려도 결과가 같다(멱등).
//   실행: node scripts/patch-ios-plist.mjs   (또는 npm run ios:plist)
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const plistPath = resolve(here, '..', 'ios', 'App', 'App', 'Info.plist');

if (!existsSync(plistPath)) {
  console.error('Info.plist 를 찾지 못했습니다: ' + plistPath);
  process.exit(1);
}

let plist = readFileSync(plistPath, 'utf8');
const changes = [];

// ① 백그라운드 오디오
if (!plist.includes('<key>UIBackgroundModes</key>')) {
  const block = '\t<key>UIBackgroundModes</key>\n\t<array>\n\t\t<string>audio</string>\n\t</array>\n';
  plist = plist.replace(/\n<\/dict>\s*<\/plist>\s*$/, '\n' + block + '</dict>\n</plist>\n');
  changes.push('UIBackgroundModes 추가 (audio)');
} else {
  const at = plist.indexOf('<key>UIBackgroundModes</key>');
  const end = plist.indexOf('</array>', at);
  const body = plist.slice(at, end === -1 ? at + 400 : end);
  if (!body.includes('<string>audio</string>')) {
    const insertAt = end === -1 ? at : end;
    plist = plist.slice(0, insertAt) + '\t\t<string>audio</string>\n\t' + plist.slice(insertAt);
    changes.push('UIBackgroundModes 에 audio 추가');
  }
}

// ② armv7 → arm64
if (plist.includes('<string>armv7</string>')) {
  plist = plist.replace(/<string>armv7<\/string>/g, '<string>arm64</string>');
  changes.push('UIRequiredDeviceCapabilities armv7 → arm64');
}

// ③ Face ID 사용 설명
if (!plist.includes('<key>NSFaceIDUsageDescription</key>')) {
  const block = '\t<key>NSFaceIDUsageDescription</key>\n\t<string>게스트 참여 2차 인증을 확인하기 위해 Face ID를 사용합니다.</string>\n';
  plist = plist.replace(/\n<\/dict>\s*<\/plist>\s*$/, '\n' + block + '</dict>\n</plist>\n');
  changes.push('NSFaceIDUsageDescription 추가');
}

writeFileSync(plistPath, plist);
console.log(changes.length ? 'Info.plist: ' + changes.join(' · ') : 'Info.plist: 이미 반영됨');
