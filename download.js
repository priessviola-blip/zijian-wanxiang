const button=document.querySelector('#get');
const status=document.querySelector('#status');
button.addEventListener('click',async()=>{
  button.disabled=true;
  status.textContent='正在下载安装包…';
  try{
    const chunks=await Promise.all(["luckybox-1.1.0-1.bin","luckybox-1.1.0-2.bin","luckybox-1.1.0-3.bin","luckybox-1.1.0-4.bin","luckybox-1.1.0-5.bin","luckybox-1.1.0-6.bin","luckybox-1.1.0-7.bin","luckybox-1.1.0-8.bin","luckybox-1.1.0-9.bin","luckybox-1.1.0-10.bin","luckybox-1.1.0-11.bin","luckybox-1.1.0-12.bin","luckybox-1.1.0-13.bin"].map(async path=>{
      const response=await fetch(path);
      if(!response.ok)throw Error('Download failed');
      return response.arrayBuffer();
    }));
    const url=URL.createObjectURL(new Blob(chunks,{type:'application/vnd.android.package-archive'}));
    const link=document.createElement('a');
    link.href=url;
    link.download='命运盲盒-1.1.0.apk';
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
