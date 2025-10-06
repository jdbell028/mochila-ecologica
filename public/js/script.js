document.addEventListener('DOMContentLoaded',()=>{
  const product=document.getElementById('product-figure');
  setTimeout(()=>product.classList.add('visible'),100);
  document.querySelectorAll('a.btn-link').forEach(a=>{
    a.addEventListener('click',e=>{
      e.preventDefault();
      document.getElementById('beneficios').scrollIntoView({behavior:'smooth'});
    });
  });
  document.getElementById('buy-now').addEventListener('click',()=>alert('Compra simulada'));
  document.getElementById('buy-top').addEventListener('click',()=>alert('Compra simulada'));
});