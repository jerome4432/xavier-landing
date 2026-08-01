const nav=document.getElementById('nav');
  addEventListener('scroll',()=>nav.classList.toggle('on',scrollY>24),{passive:true});

  // révélations
  const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}}),{threshold:.12});
  document.querySelectorAll('[data-r]').forEach(el=>io.observe(el));

  // téléphone: arrivée par la droite + tour sur lui-même
  const spin=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');spin.unobserve(x.target);}}),{threshold:.3});
  document.querySelectorAll('[data-spin]').forEach(el=>spin.observe(el));

  // VSL : autoplay muet, son au premier clic, mini-coin au scroll
  const vid=document.getElementById('vid'), vsl=document.getElementById('vsl'),
        slot=document.getElementById('vslslot'), pipx=document.getElementById('pipx');
  if(vid){
    vid.play&&vid.play().catch(()=>{});
    let closed=false;
    function enableSound(){
      if(!vid.muted) return;
      vid.muted=false; vid.volume=1; vsl.classList.add('on');
      vid.play&&vid.play().catch(()=>{});
    }
    document.addEventListener('click',enableSound,{once:true});
    pipx&&pipx.addEventListener('click',ev=>{ev.stopPropagation();closed=true;vsl.classList.remove('pip');});
    function pip(){
      if(closed) return;
      const r=slot.getBoundingClientRect();
      const gone=r.bottom<120;
      vsl.classList.toggle('pip',gone);
    }
    addEventListener('scroll',pip,{passive:true}); pip();
  }

  // rail de l'ascension
  const rail=document.getElementById('rail');
  if(rail){
    const dots=[...rail.querySelectorAll('i')], rows=[...document.querySelectorAll('.asc .row')];
    function mark(){
      rows.forEach((rw,i)=>{
        const r=rw.getBoundingClientRect();
        if(dots[i]) dots[i].classList.toggle('on', r.top < innerHeight*0.66);
      });
    }
    addEventListener('scroll',mark,{passive:true}); mark();
  }
