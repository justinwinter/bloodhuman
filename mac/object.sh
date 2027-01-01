#!/bin/bash
# Compile BloodHuman to one small Mac object, mac/bloodhuman.o. Needs Blood 0.0.28 and LLVM 19. Runs on Linux or a Mac.
set -euo pipefail
# Homebrew's llvm@19 has the same tools without the -19 in their names.
if ! command -v llvm-link-19 >/dev/null; then
  llvm=$(brew --prefix llvm@19)/bin
  llvm-link-19() { "$llvm/llvm-link" "$@"; }
  opt-19() { "$llvm/opt" "$@"; }
  clang-19() { "$llvm/clang" "$@"; }
fi
cd "$(dirname "$0")/../src"
out=$(mktemp -d)
trap 'rm -r "$out"' EXIT
blood build main.blood --target macos-arm64 --emit ir -o "$out/ir"
llvm-link-19 -S "$out"/ir/*.ll -o "$out/all.ll"
# Function names are only used in crash reports. Ship without them, like any stripped app.
sed -i.bak -E 's/^(@\.fn_[0-9a-f]+ = .*constant) \[[0-9]+ x i8\] c"[^"]*"/\1 [1 x i8] zeroinitializer/' "$out/all.ll"
# A Blood trap ends the program, so nothing ever unwinds and the unwind tables can go.
opt-19 -internalize-public-api-list=main,_main -force-attribute=minsize -force-attribute=optsize \
  -force-attribute=nounwind -force-remove-attribute=uwtable \
  -passes='internalize,globaldce,forceattrs,default<Oz>,mergefunc,default<Oz>' "$out/all.ll" -o "$out/small.bc"
clang-19 --target=arm64-apple-macosx15.0 -mcpu=apple-m1 -Oz -Wno-override-module -c "$out/small.bc" -o ../mac/bloodhuman.o
ls -l ../mac/bloodhuman.o
