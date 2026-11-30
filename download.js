const button=document.querySelector('#get');
const status=document.querySelector('#status');
button.addEventListener('click',async()=>{
  button.disabled=true;
  status.textContent='正在下载安装包…';
  try{
    const chunks=await Promise.all(['app.part1','app.part2'].map(async path=>{
      const response=await fetch(path);
      if(!response.ok)throw Error('Download failed');
      return response.arrayBuffer();
    }));
    const url=URL.createObjectURL(new Blob(chunks,{type:'application/vnd.android.package-archive'}));
    const link=document.createElement('a');
    link.href=url;
    link.download='字间万象-测试版.apk';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
    status.textContent='安装包已交给浏览器，请在下载记录中查看。';
  }catch{
    status.textContent='下载失败，请检查网络后重试。';
  }finally{
    button.disabled=false;
  }
});
