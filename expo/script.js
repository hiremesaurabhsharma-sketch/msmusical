// MS Musical Works multipage site — shared script
(function(){
  // Mobile menu
  var burger=document.getElementById('burger'), nav=document.getElementById('mainNav');
  if(burger&&nav){burger.addEventListener('click',function(){
    var open=nav.classList.toggle('open');
    burger.setAttribute('aria-expanded',open?'true':'false');
  });}

  // Catalogue filter
  var btns=document.querySelectorAll('.filter-btn');
  if(btns.length){
    var cards=document.querySelectorAll('.card[data-cat]');
    var count=document.getElementById('catCount');
    btns.forEach(function(b){b.addEventListener('click',function(){
      btns.forEach(function(x){x.classList.remove('active');});
      b.classList.add('active');
      var f=b.getAttribute('data-filter'), shown=0;
      cards.forEach(function(c){
        var show=(f==='All'||c.getAttribute('data-cat')===f);
        c.style.display=show?'':'none'; if(show)shown++;
      });
      if(count)count.textContent='Showing '+shown+' products'+(f==='All'?'':' in '+f);
    });});
  }

  // Gallery lightbox
  var items=Array.prototype.slice.call(document.querySelectorAll('.gal-item'));
  var lb=document.getElementById('lightbox');
  if(items.length&&lb){
    var img=document.getElementById('lbImg'),cap=document.getElementById('lbCap'),wa=document.getElementById('lbWa'),idx=0;
    function show(i){
      idx=(i+items.length)%items.length;
      var name=items[idx].getAttribute('data-name')||'Product';
      img.src=items[idx].getAttribute('data-full'); img.alt=name; cap.textContent=name;
      wa.href='https://wa.me/919088145949?text='+encodeURIComponent('Hello MS Musical Works, bulk enquiry for: '+name);
      lb.hidden=false;
    }
    items.forEach(function(it,i){it.addEventListener('click',function(){show(i);});});
    lb.querySelector('.lb-close').addEventListener('click',function(){lb.hidden=true;});
    lb.querySelector('.lb-prev').addEventListener('click',function(){show(idx-1);});
    lb.querySelector('.lb-next').addEventListener('click',function(){show(idx+1);});
    lb.addEventListener('click',function(e){if(e.target===lb)lb.hidden=true;});
    document.addEventListener('keydown',function(e){
      if(lb.hidden)return;
      if(e.key==='Escape')lb.hidden=true;
      if(e.key==='ArrowLeft')show(idx-1);
      if(e.key==='ArrowRight')show(idx+1);
    });
  }

  // Enquiry forms -> WhatsApp / email with validation
  document.querySelectorAll('.enquiry-form').forEach(function(form){
    function collect(){
      var d={kind:form.getAttribute('data-kind')||'Enquiry'};
      ['name','business','country','message'].forEach(function(k){
        var el=form.querySelector('[name="'+k+'"]'); d[k]=el?el.value.trim():'';
      });
      return d;
    }
    function validate(d){
      var err=form.querySelector('.form-error');
      if(!d.name||!d.country||!d.message){
        if(err)err.textContent='Please fill your name, country and products/quantities.';
        return false;
      }
      if(err)err.textContent=''; return true;
    }
    function text(d){
      return 'Hello MS Musical Works, '+d.kind+'.\nName: '+d.name+
        (d.business?'\nBusiness: '+d.business:'')+
        '\nCountry: '+d.country+'\nProducts & quantities: '+d.message;
    }
    form.addEventListener('submit',function(e){
      e.preventDefault(); var d=collect(); if(!validate(d))return;
      window.open('https://wa.me/919088145949?text='+encodeURIComponent(text(d)),'_blank');
    });
    var mailBtn=form.querySelector('[data-mailto]');
    if(mailBtn)mailBtn.addEventListener('click',function(){
      var d=collect(); if(!validate(d))return;
      window.location.href='mailto:musicalworksgloble@gmail.com?subject='+
        encodeURIComponent(d.kind+' — MS Musical Works')+'&body='+encodeURIComponent(text(d));
    });
  });
})();
