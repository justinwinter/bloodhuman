#!/bin/sh
# Link BloodHuman.app from mac/bloodhuman.o. Needs only the clang that comes with Xcode.
set -eu
cd "$(dirname "$0")"
A=BloodHuman.app/Contents
mkdir -p $A/MacOS $A/Resources
cp bloodhuman.icns $A/Resources/
clang --target=arm64-apple-macosx15.0 -Oz -flto -Wl,-dead_strip -Wl,-x -Wl,-S -Wl,-no_function_starts -Wl,-dead_strip_dylibs  \
  bloodhuman.o -framework AppKit -framework QuartzCore -framework CoreText -framework CoreGraphics -framework IOSurface \
   -o $A/MacOS/bloodhuman
strip -x $A/MacOS/bloodhuman
cat > $A/Info.plist <<P
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>CFBundleIdentifier</key><string>com.openhearthlabs.bloodhuman</string><key>CFBundleName</key><string>BloodHuman</string>
<key>CFBundleExecutable</key><string>bloodhuman</string><key>CFBundleIconFile</key><string>bloodhuman</string><key>CFBundlePackageType</key><string>APPL</string>
<key>CFBundleShortVersionString</key><string>0.1</string><key>LSMinimumSystemVersion</key><string>15.0</string><key>NSHighResolutionCapable</key><true/>
</dict></plist>
P
xattr -cr BloodHuman.app
codesign -s - -f BloodHuman.app
ls -l $A/MacOS/bloodhuman
