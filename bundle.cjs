const fs=require('fs'), {join}=require('path');
const read=p=>fs.readFileSync(join('docs',p),'utf8');
const uri=(file,mime)=>'data:'+mime+';base64,'+fs.readFileSync(join('docs',file)).toString('base64');
const files=[1,2,3,4,5,6].map(i=>uri('media/'+i+'.webp','image/webp'));
let app=read('app.js').replace(/const media=.*?;/,"const media="+JSON.stringify(files)+";").replace("const cv='Peace-Odufuwa-CV.pdf';","const cv='"+uri('Peace-Odufuwa-CV.pdf','application/pdf')+"';");
const css=read('style.css').replace(/url\("(fonts\/[^"]+)"\)/g,(_,name)=>'url("'+uri(name,'font/woff')+'")');
const html=read('index.html')
 .replace('<link rel="stylesheet" href="style.css?v=3">',()=>'<style>'+css+'</style>')
 .replace('<script src="app.js?v=3"></script>',()=>'<script>'+app+'</script>')
 .replace('href="Peace-Odufuwa-CV.pdf"',()=> 'download="Peace-Odufuwa-CV.pdf" href="'+uri('Peace-Odufuwa-CV.pdf','application/pdf')+'"')
 .replace('</body>',()=>'<template id="font-licences">'+read('fonts/licences.txt').replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</template>\n</body>');
new Function(app);
for(const ref of ['src="app.js?v=3"', 'href="style.css?v=3"', 'media/','url("fonts/'])if(html.includes(ref))throw Error('Non-inline resource: '+ref);
fs.writeFileSync(process.argv[2]||'docs/Peace-Odufuwa-Portfolios.html',html);
console.log(html.length, (html.match(/data:image\/webp;base64/g)||[]).length+' inline images');
