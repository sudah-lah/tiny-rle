f=require('fs'),i=f.readdirSync('/input')[0],s=f.readFileSync('/input/'+i,'utf8').split('\n')
f.writeFileSync('/output/'+i.replace('.in','.out'),s.slice(1,1+ +s[0]).map(l=>l.replace(/([A-Z])\1*/g,(m,c)=>m.length+c)).join("\n"))
