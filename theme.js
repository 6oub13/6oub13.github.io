// The portfolio has one fixed dark palette, applied before styles or first paint.
(()=>{
 const root=document.documentElement;
 root.dataset.theme='dark';root.style.colorScheme='dark';root.style.backgroundColor='#0b0b0a';
 root.removeAttribute('data-changing-theme');
 root.dataset.edition='a';
 const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content='#0b0b0a';
})();
