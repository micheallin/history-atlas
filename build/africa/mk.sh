# bash mk.sh <id> [min_area]   builds data + regions + checks (needs /tmp/w/site = copy of the site, /tmp/w/ne = Natural Earth 10m)
set -e; cd /home/user/af; D=/tmp/w/site
node $1.js $D/data/$1.js
python3 sreg.py $1 $D/geo/africa.js $D/geo/regions-$1.js /tmp/w/$1-spec.json $2 | cut -c1-600
node validate.js $D/data/$1.js $1
ls -la $D/data/$1.js $D/geo/regions-$1.js | awk '{print $5,$9}'
