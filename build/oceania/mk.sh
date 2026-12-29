# bash mk.sh <id> <geo> [tolerance]
set -e; cd "$(dirname "$0")"; D=/tmp/w/site
node $1.js $D/data/$1.js
python3 -I oreg.py $1 $D/geo/$2.js $D/geo/regions-$1.js /tmp/w/$1-spec.json $3
node validate.js $D/data/$1.js $1
wc -c $D/data/$1.js $D/geo/regions-$1.js | head -2
