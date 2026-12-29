# usage: bash mk.sh <id> <geo> <story.js>
set -e
D=/tmp/w/site; T=/mnt/project-files/atlas-template/build
node $3 $D/data/$1.js
python3 -I $T/europe/regions_eu.py $1 $D/data/$1.js $D/geo/$2.js $D/geo/regions-$1.js
case $1 in coldwar|neweurope) python3 -I $T/europe/shapes_pw.py $1 $D/data/$1.js $D/geo/regions-$1.js /tmp/w/ned;; esac
node $T/validate.js $D/data/$1.js $1
ls -la $D/data/$1.js $D/geo/regions-$1.js
