const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8');
fs.writeFileSync('Devir.html',read('index.html').replace(/<link .*?>/,()=>'<style>'+read('style.css')+'</style>').replace(/<script src="(.*?)"><\/script>/g,(_,f)=>'<script>'+read(f)+'</script>'));
