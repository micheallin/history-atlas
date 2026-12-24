#!/bin/bash
# mk.sh id geo : build data, validate, quotes and regions together
cd ~/w/t; node build/build.js $1 || exit 1
node build/validate.js data/$1.js $1 & python3 build/quotes.py data/$1.js $1 & python3 -I build/regions.py $1 data/$1.js geo/$2.js geo/regions-$1.js & wait
