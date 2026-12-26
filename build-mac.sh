#!/bin/bash
set -eu
cd "$(dirname "$0")"
app=.build/Veil.app/Contents
mkdir -p "$app/MacOS" "$app/Resources"
mkdir -p .build/Veil.iconset
for size in 16 32 128 256 512; do
  sips -Z "$size" Veil.png --out ".build/Veil.iconset/icon_${size}x${size}.png" >/dev/null
  sips -Z "$((2*size))" Veil.png --out ".build/Veil.iconset/icon_${size}x${size}@2x.png" >/dev/null
done
iconutil -c icns .build/Veil.iconset -o "$app/Resources/Veil.icns"
cp Veil.html "$app/Resources/"
cat > "$app/Info.plist" <<'PLIST'
<?xml version="1.0" encoding="UTF-8"?>
<plist version="1.0"><dict>
<key>CFBundleIconFile</key><string>Veil.icns</string>
<key>CFBundleName</key><string>Veil</string>
<key>CFBundleExecutable</key><string>Veil</string>
<key>CFBundleIdentifier</key><string>local.qw.Veil</string>
<key>CFBundleVersion</key><string>1</string>
<key>CFBundlePackageType</key><string>APPL</string>
<key>CFBundleShortVersionString</key><string>0.1.0</string>
<key>LSMinimumSystemVersion</key><string>14.0</string>
</dict></plist>
PLIST
swiftc -swift-version 5 -target arm64-apple-macosx14.0 -module-cache-path "$PWD/.build/cache" -O main.swift -o "$app/MacOS/Veil"
codesign -s - --force .build/Veil.app
codesign --verify --deep --strict .build/Veil.app
cd .build
./Veil.app/Contents/MacOS/Veil --verify
ditto -c -k --keepParent Veil.app Veil-Mac-arm64.zip
