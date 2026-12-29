cd /tmp/w; for f in north central south; do echo "== $f"; python3 ann/src/chkann.py ann/n3/$f.txt; python3 ann/new/num.py ann/n3/$f.txt; done
