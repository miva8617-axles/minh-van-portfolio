/* MINH VAN Portfolio 2.0 — local visual content editor
   Enable with ?edit=1. Changes are saved in this browser only.
   Export JSON, then apply approved edits to the repository source. */
(()=>{
  const params=new URLSearchParams(location.search);
  if(!params.has('edit')) return;
  const launch=document.querySelector('.editor-launch');
  const panel=document.createElement('aside');
  panel.className='editor-panel';
  panel.hidden=true;
  panel.innerHTML='<h3>Portfolio Editor</h3><p>Chọn nội dung trên trang để chỉnh sửa. Bản lưu nằm trong trình duyệt này, không tự ghi lên GitHub.</p><div class="editor-actions"><button class="edit">Bật sửa chữ</button><button class="save">Lưu thay đổi</button><button class="export">Tải JSON</button><button class="reset">Khôi phục</button><button class="close">Đóng</button></div><div class="editor-status" aria-live="polite"></div>';
  document.body.append(panel);
  launch.hidden=false;
  launch.addEventListener('click',()=>{panel.hidden=!panel.hidden;});
  const status=panel.querySelector('.editor-status');
  const keyFor=lang=>'mv-portfolio-edits-'+lang;
  const read=lang=>{try{return JSON.parse(localStorage.getItem(keyFor(lang))||'{}')}catch{return {}}};
  let active=false;
  function apply(){
    const edits=read(document.documentElement.lang||'vi');
    document.querySelectorAll('[data-i18n]').forEach(el=>{
      const key=el.dataset.i18n;
      if(Object.prototype.hasOwnProperty.call(edits,key))el.innerHTML=edits[key];
    });
  }
  function enable(){
    active=true;
    document.querySelectorAll('[data-i18n]').forEach(el=>{el.contentEditable='true';el.spellcheck=true;});
    status.textContent='Chế độ chỉnh sửa đang bật. Bấm vào dòng chữ để sửa.';
  }
  function disable(){
    active=false;
    document.querySelectorAll('[data-i18n]').forEach(el=>el.removeAttribute('contenteditable'));
  }
  panel.querySelector('.edit').addEventListener('click',enable);
  panel.querySelector('.save').addEventListener('click',()=>{
    const lang=document.documentElement.lang||'vi',edits=read(lang);
    document.querySelectorAll('[data-i18n]').forEach(el=>{edits[el.dataset.i18n]=el.innerHTML;});
    localStorage.setItem(keyFor(lang),JSON.stringify(edits));
    status.textContent='Đã lưu trong trình duyệt. Hãy tải JSON để lưu bản chỉnh sửa.';
    disable();
  });
  panel.querySelector('.export').addEventListener('click',()=>{
    const payload={language:document.documentElement.lang||'vi',edits:read(document.documentElement.lang||'vi')};
    const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob),a=document.createElement('a');
    a.href=url;a.download='minh-van-portfolio-content.json';a.click();URL.revokeObjectURL(url);
    status.textContent='Đã xuất file JSON nội dung.';
  });
  panel.querySelector('.reset').addEventListener('click',()=>{
    localStorage.removeItem(keyFor(document.documentElement.lang||'vi'));
    location.reload();
  });
  panel.querySelector('.close').addEventListener('click',()=>{disable();panel.hidden=true;});
  launch.title='Mở bảng chỉnh sửa nội dung';
  document.addEventListener('mv:languagechange',apply);
  apply();
  // Click the Edit button twice to enter content editing mode.
})();