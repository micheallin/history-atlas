# bash mk.sh <id> <geo> [min_area]   builds data + regions + checks
set -e; cd /home/user/sea; D=/tmp/w/site
node $1.js $D/data/$1.js
python3 sreg.py $1 $D/geo/$2.js $D/geo/regions-$1.js /tmp/w/$1-spec.json $3
node validate.js $D/data/$1.js $1
ls -la $D/data/$1.js $D/geo/regions-$1.js | cut -c20-
