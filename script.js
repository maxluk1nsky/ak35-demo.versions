(function(){
  var ba=document.getElementById('ba'),r=document.getElementById('rng');
  r.addEventListener('input',function(){ba.style.setProperty('--p',r.value+'%')});
  var f=document.getElementById('f');
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var bad=[].some.call(f.querySelectorAll('[required]'),function(x){return x.type==='checkbox'?!x.checked:!x.value.trim()});
    if(bad){f.reportValidity&&f.reportValidity();return}
    document.getElementById('ok').style.display='block';f.reset();
  });
  var c=document.getElementById('ck');
  function hide(){c.style.display='none'}
  document.getElementById('ckY').onclick=hide;document.getElementById('ckN').onclick=hide;
})();
