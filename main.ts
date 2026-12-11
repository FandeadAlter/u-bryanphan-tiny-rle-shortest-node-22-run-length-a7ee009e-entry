p='/input/',f=require('fs'),q=p+f.readdirSync(p)
f.writeFileSync(q.replace(/in/g,'out'),`${f.readFileSync(q)}`.replace(/^.*\n|(.)\1*/g,(m,c)=>m.length+c||''))