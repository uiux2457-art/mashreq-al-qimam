const net = require('node:net');
const {spawn} = require('node:child_process');
const host = '127.0.0.1';
process.chdir(__dirname);
function selectPort(port) {
  const probe = net.createServer();
  probe.once('error', err => {
    if (port < 3050 && ['EADDRINUSE','EACCES'].includes(err.code)) selectPort(port + 1);
    else { console.error(err.message); process.exitCode = 1; }
  });
  probe.listen(port,host,()=>probe.close(()=>start(port)));
}
function start(port) {
  const url = 'http://' + host + ':' + port;
  console.log('Starting Mashreq Al Qimam. Keep this window open. Press Ctrl+C to stop.');
  const child = spawn(process.execPath,[require.resolve('next/dist/bin/next'),'dev','--webpack','--hostname',host,'--port',String(port)],{stdio:'inherit'});
  let done=false;
  child.on('exit', code=>{done=true;process.exitCode=code ?? 1;});
  child.on('error',err=>{done=true; console.error(err.message);process.exitCode=1;});
  async function check() {
    if(done) return;
    try {
      const res=await fetch(url,{signal:AbortSignal.timeout(120000)});
      await res.text();
      if(done) return;
      if(!res.ok) { console.error('HTTP '+res.status+' - check server output.'); return; }
      console.log('Website ready: '+url);
      if(process.platform==='win32') {
        spawn('rundll32.exe',['url.dll,FileProtocolHandler',url],{stdio:'ignore'}).on('error',()=>console.log('Open '+url+' in your browser.'));
      }
    } catch { if(!done) setTimeout(check,700); }
  }
  check();
}
selectPort(3000);
