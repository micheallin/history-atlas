cd /root/w/ann
export SRC=Q:SG QF="src/ko01.txt src/ko02.txt src/ko03.txt"
export GAP="-194:-58:No event in Korea can be dated to these years in Shiji, Han Shu or Samguk Sagi./《史記》《漢書》《三國史記》都沒有可以定在這些年份的韓國紀錄。|-56:935:Samguk Sagi, the main source, has no entry for this year under any of the three kingdoms./主要史料《三國史記》三國本紀在這一年都沒有記事。"
timeout 110 python3 bwk.py asia-korea -900 935 年 korea src/ko0.txt $QF
export SRC= QF=
GAP="936:1391:The royal annals of Goryeosa give only the date for this year and no event./《高麗史》世家這一年只列年份，沒有記事。" timeout 110 python3 bwk.py asia-korea-2 936 1391 年 korea src/kg1.txt src/kg2.txt
if [ -f src/kj1.txt ]; then timeout 110 python3 bwk.py asia-korea-3 1392 1945 年朝鮮 korea src/kj1.txt src/kj2.txt src/kj3.txt src/kj4.txt; fi
cd /home/user/atlas; for f in data/annals-asia-korea*.js; do node build/validate_annals.js $f; done
