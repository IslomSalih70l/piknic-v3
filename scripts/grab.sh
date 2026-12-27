#!/bin/zsh
# move newest Gemini download to raw/<name>.<ext>
setopt nullglob
name=$1; f=""
for i in {1..120}; do
  files=(~/Downloads/Gemini_Generated_Image*.(jpeg|jpg|png|webp))
  if (( ${#files} )); then f=${files[1]}; break; fi
  sleep 1
done
[ -z "$f" ] && { echo "none"; exit 1; }
sleep 1
ext=${f##*.}
mv "$f" ~/Projects/piknic/raw/$name.$ext && sips -g pixelWidth -g pixelHeight ~/Projects/piknic/raw/$name.$ext | tail -2 | tr '\n' ' '; echo $name
