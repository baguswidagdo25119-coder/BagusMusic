#!/usr/bin/env bash
# Gagal jika ada folder berisi lebih dari 100 file (tidak termasuk subfolder).
# node_modules, .next, .git, dan folder hasil build dikecualikan.
find . \( -path ./node_modules -o -path ./.next -o -path ./.git \) -prune -o -type f -print \
  | sed 's|/[^/]*$||' | sort | uniq -c \
  | awk '$1>100 {print "MELEBIHI 100 FILE: " $2 " (" $1 " file)"; bad=1} END{if(bad) exit 1; print "OK"}'
