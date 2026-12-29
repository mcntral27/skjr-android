import fs from 'node:fs';
import path from 'node:path';

// 1. Set versionName = "1.0" dan versionCode = 1 di android/app/build.gradle
const gradlePath = path.resolve('android/app/build.gradle');
if (fs.existsSync(gradlePath)) {
  let gradle = fs.readFileSync(gradlePath, 'utf-8');
  gradle = gradle.replace(/versionCode\s+\d+/, 'versionCode 1');
  gradle = gradle.replace(/versionName\s+"[^"]+"/, 'versionName "1.0"');
  fs.writeFileSync(gradlePath, gradle, 'utf-8');
  console.log('[OK] build.gradle diperbarui (versionName: 1.0, versionCode: 1)');
}

// 2. Pastikan nama aplikasi di strings.xml adalah SakuAjar
const stringsPath = path.resolve('android/app/src/main/res/values/strings.xml');
if (fs.existsSync(stringsPath)) {
  let xml = fs.readFileSync(stringsPath, 'utf-8');
  xml = xml.replace(/<string name="app_name">.*?<\/string>/, '<string name="app_name">SakuAjar</string>');
  xml = xml.replace(/<string name="title_activity_main">.*?<\/string>/, '<string name="title_activity_main">SakuAjar</string>');
  fs.writeFileSync(stringsPath, xml, 'utf-8');
  console.log('[OK] strings.xml diperbarui (app_name: SakuAjar)');
}

// 3. Tambahkan requestLegacyExternalStorage di AndroidManifest.xml untuk kompatibilitas Android 10
const manifestPath = path.resolve('android/app/src/main/AndroidManifest.xml');
if (fs.existsSync(manifestPath)) {
  let manifest = fs.readFileSync(manifestPath, 'utf-8');
  if (!manifest.includes('requestLegacyExternalStorage')) {
    manifest = manifest.replace(
      '<application',
      '<application\n        android:requestLegacyExternalStorage="true"'
    );
  }
  fs.writeFileSync(manifestPath, manifest, 'utf-8');
  console.log('[OK] AndroidManifest.xml dikonfigurasi.');
}
