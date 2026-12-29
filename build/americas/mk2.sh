# mk2.sh <story> <geo>
cd /tmp/w/am; node build.js $1 /tmp/w/site/data && node /mnt/project-files/atlas-template/build/validate.js /tmp/w/site/data/$1.js $1 && python3 -I /tmp/w/src/nreg.py $1 $2 /tmp/w/src/$1.json && node /tmp/w/src/chkreg.js $1
