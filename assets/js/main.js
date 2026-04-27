/* ======================================================
   360° PANORAMIC LOADER — Beach + Mountain + Firecamp
====================================================== */
(function(){
  var c=document.getElementById('ldrC'),ctx=c.getContext('2d'),W,H,ang=0,prog=0;
  function resize(){
    var dpr=window.devicePixelRatio||1,cw=c.offsetWidth,ch=c.offsetHeight;
    c.width=cw*dpr;c.height=ch*dpr;ctx.scale(dpr,dpr);W=cw;H=ch;
  }
  resize();window.addEventListener('resize',resize);

  function draw(a){
    ctx.clearRect(0,0,W,H);
    /* Sky */
    var sk=ctx.createLinearGradient(0,0,0,H*0.6);
    sk.addColorStop(0,'#020810');sk.addColorStop(0.5,'#0d1e3a');sk.addColorStop(1,'#1a3a20');
    ctx.fillStyle=sk;ctx.fillRect(0,0,W,H);
    /* Stars */
    ctx.fillStyle='rgba(255,255,255,0.8)';
    for(var s=0;s<100;s++){
      var sx=(Math.sin(s*137.5+a*0.18)*0.5+0.5)*W,sy=(Math.cos(s*79.3)*0.5+0.5)*H*0.42,ss=Math.sin(s+a*2)*0.5+1;
      ctx.beginPath();ctx.arc(sx,sy,ss,0,6.28);ctx.fill();
    }
    /* Moon */
    var mx=W*0.8+Math.sin(a*0.3)*W*0.08,my=H*0.12;
    ctx.fillStyle='rgba(255,240,180,0.88)';ctx.beginPath();ctx.arc(mx,my,20,0,6.28);ctx.fill();
    var mg=ctx.createRadialGradient(mx,my,2,mx,my,50);
    mg.addColorStop(0,'rgba(255,240,180,0.2)');mg.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=mg;ctx.beginPath();ctx.arc(mx,my,50,0,6.28);ctx.fill();
    /* Far mountains */
    function mtns(yOff,col1,col2,spd,sc){
      ctx.fillStyle=col1;ctx.beginPath();ctx.moveTo(-20,H);
      for(var x=0;x<=W+20;x+=15){
        var y=H*yOff+Math.sin(x/80+a*spd)*H*0.09*sc+Math.sin(x/35+a*spd*0.5)*H*0.035*sc;
        ctx.lineTo(x,y);
      }
      ctx.lineTo(W+20,H);ctx.closePath();ctx.fill();
      /* Snow caps */
      ctx.fillStyle='rgba(220,235,255,0.75)';
      for(var p=0;p<7;p++){
        var px=(p/6)*W+Math.sin(a*spd+p)*W*0.04;
        var py=H*yOff+Math.sin(px/80+a*spd)*H*0.09*sc;
        ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px-14,py+25);ctx.lineTo(px+14,py+25);ctx.closePath();ctx.fill();
      }
    }
    mtns(0.38,'#0e1f36','#192c47',0.28,1.4);
    mtns(0.46,'#122438','#1b3250',0.45,1.15);
    mtns(0.52,'#142a2c','#1c3c3e',0.65,0.9);
    /* Hilly forest */
    ctx.fillStyle='#091c0f';ctx.beginPath();ctx.moveTo(-20,H);
    for(var xh=0;xh<=W+20;xh+=10){ctx.lineTo(xh,H*0.57+Math.sin(xh/50+a*0.7)*H*0.065);}
    ctx.lineTo(W+20,H);ctx.closePath();ctx.fill();
    /* Lake */
    for(var wv=0;wv<4;wv++){
      var wg=ctx.createLinearGradient(0,H*0.6,0,H*0.7);
      wg.addColorStop(0,wv===0?'#1b5a8a':'#0e3d60');wg.addColorStop(1,'#051422');
      ctx.fillStyle=wg;ctx.beginPath();ctx.moveTo(0,H);ctx.lineTo(0,H*0.62+wv*3.5);
      for(var wx=0;wx<=W;wx+=7){ctx.lineTo(wx,H*0.62+wv*3.5+Math.sin(wx/44+a*2.5+wv)*4.5);}
      ctx.lineTo(W,H);ctx.closePath();ctx.fill();
    }
    /* Moon reflection */
    ctx.fillStyle='rgba(255,240,150,0.1)';ctx.beginPath();ctx.ellipse(W*0.8,H*0.65,W*0.04,H*0.018,0,0,6.28);ctx.fill();
    /* Sand */
    var sd=ctx.createLinearGradient(0,H*0.68,0,H*0.78);
    sd.addColorStop(0,'#c8923a');sd.addColorStop(1,'#8a5c18');
    ctx.fillStyle=sd;ctx.beginPath();ctx.moveTo(0,H);
    for(var xs=0;xs<=W;xs+=9){ctx.lineTo(xs,H*0.7+Math.sin(xs/68+a*0.45)*6.5);}
    ctx.lineTo(W,H);ctx.closePath();ctx.fill();
    /* Firecamp */
    var fx=W*0.5+Math.sin(a*0.15)*W*0.03,fy=H*0.685;
    /* logs */
    ctx.strokeStyle='#5a3000';ctx.lineWidth=5;
    ctx.beginPath();ctx.moveTo(fx-22,fy+4);ctx.lineTo(fx+5,fy-4);ctx.stroke();
    ctx.beginPath();ctx.moveTo(fx+22,fy+4);ctx.lineTo(fx-5,fy-4);ctx.stroke();
    /* glow */
    var fg=ctx.createRadialGradient(fx,fy,3,fx,fy,60);
    fg.addColorStop(0,'rgba(255,140,30,0.3)');fg.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=fg;ctx.beginPath();ctx.arc(fx,fy,60,0,6.28);ctx.fill();
    /* flames */
    var fls=[[0,0],[7,-10],[-7,-13],[3,-20],[-3,-26],[5,-16]];
    fls.forEach(function(f,i){
      var fh=20+Math.sin(a*9+i)*7;
      var fc=ctx.createRadialGradient(fx+f[0],fy+f[1],1,fx+f[0],fy+f[1],11+i*1.5);
      fc.addColorStop(0,'rgba(255,255,120,0.95)');fc.addColorStop(0.4,'rgba(255,110,20,0.85)');fc.addColorStop(1,'rgba(255,40,0,0)');
      ctx.fillStyle=fc;
      ctx.beginPath();ctx.moveTo(fx+f[0],fy+f[1]);
      ctx.bezierCurveTo(fx+f[0]-7,fy+f[1]-fh*0.4,fx+f[0]+7,fy+f[1]-fh*0.7,fx+f[0],fy+f[1]-fh);
      ctx.bezierCurveTo(fx+f[0]-4,fy+f[1]-fh*0.55,fx+f[0]+4,fy+f[1]-fh*0.28,fx+f[0],fy+f[1]);
      ctx.fill();
    });
    /* People around fire */
    for(var pp=0;pp<5;pp++){
      var pang=(pp/5)*Math.PI*2,pdist=42+Math.sin(pp*1.4)*7;
      var ppx=fx+Math.cos(pang)*pdist,ppy=fy+Math.sin(pang)*pdist*0.38;
      ctx.fillStyle='rgba(15,8,3,0.92)';
      ctx.beginPath();ctx.arc(ppx,ppy-11,6.5,0,6.28);ctx.fill();
      ctx.beginPath();ctx.moveTo(ppx,ppy-5);ctx.lineTo(ppx-7,ppy+9);ctx.lineTo(ppx+7,ppy+9);ctx.closePath();ctx.fill();
    }
    /* Palms */
    [0.1,0.26,0.6,0.76,0.88].forEach(function(xr,pi){
      var px=(xr+Math.sin(a*0.17+pi)*0.035)*W,py=H*0.7+Math.sin(px/68+a*0.45)*6.5,ph=52+Math.sin(pi*17)*13;
      ctx.strokeStyle='#5a3400';ctx.lineWidth=4;
      ctx.beginPath();ctx.moveTo(px,py);ctx.bezierCurveTo(px+8,py-ph*0.35,px-7,py-ph*0.65,px+4,py-ph);ctx.stroke();
      for(var l=0;l<5;l++){
        var la=(l/5)*Math.PI*2+a*0.33;
        ctx.strokeStyle=['#1a7a1a','#228B22','#2ecc40','#196015','#197518'][l%5];
        ctx.lineWidth=3;ctx.beginPath();
        var lx=px+4+Math.cos(la)*30,lyv=(py-ph)+Math.sin(la)*14;
        ctx.moveTo(px+4,py-ph);ctx.quadraticCurveTo(px+4+Math.cos(la)*15,(py-ph)+Math.sin(la)*7,lx,lyv);ctx.stroke();
      }
    });
    /* Tents */
    [[0.33,0],[0.66,0],[0.43,0]].forEach(function(t,ti){
      var tx=(t[0]+Math.sin(a*0.1+ti)*0.018)*W,tpy=H*0.7+Math.sin(tx/68+a*0.45)*6.5;
      ctx.fillStyle=['#c5a020','#2a7a38','#a03020'][ti];
      ctx.beginPath();ctx.moveTo(tx,tpy-26);ctx.lineTo(tx-18,tpy+2);ctx.lineTo(tx+18,tpy+2);ctx.closePath();ctx.fill();
      ctx.fillStyle='rgba(0,0,0,0.35)';ctx.beginPath();ctx.moveTo(tx-4,tpy+2);ctx.lineTo(tx+4,tpy+2);ctx.lineTo(tx+2,tpy-8);ctx.lineTo(tx-2,tpy-8);ctx.closePath();ctx.fill();
    });
    /* Birds */
    ctx.strokeStyle='rgba(170,195,215,0.55)';ctx.lineWidth=1.5;
    for(var b=0;b<4;b++){
      var bx=(a*28+b*165)%W,by=H*0.15+Math.sin(b+a)*17;
      ctx.beginPath();ctx.moveTo(bx,by);ctx.quadraticCurveTo(bx+6,by-5,bx+13,by);ctx.moveTo(bx+13,by);ctx.quadraticCurveTo(bx+20,by-5,bx+27,by);ctx.stroke();
    }
    /* Mist */
    var mist=ctx.createLinearGradient(0,H*0.5,0,H*0.59);
    mist.addColorStop(0,'rgba(190,205,215,0)');mist.addColorStop(0.5,'rgba(175,190,205,0.055)');mist.addColorStop(1,'rgba(175,190,205,0)');
    ctx.fillStyle=mist;ctx.fillRect(0,H*0.5,W,H*0.09);
    /* Vignette */
    var vig=ctx.createRadialGradient(W/2,H/2,H*0.14,W/2,H/2,H*0.82);
    vig.addColorStop(0,'rgba(0,0,0,0)');vig.addColorStop(1,'rgba(0,0,0,0.68)');
    ctx.fillStyle=vig;ctx.fillRect(0,0,W,H);
  }

  var st=Date.now(),dur=4800;
  function loop(){
    var el=Date.now()-st;prog=Math.min(el/dur,1);ang+=0.016;draw(ang);
    var bar=document.getElementById('ldrB'),pct=document.getElementById('ldrP');
    if(bar)bar.style.width=(prog*100)+'%';
    if(pct)pct.textContent=Math.round(prog*100)+'%';
    if(prog<1){requestAnimationFrame(loop);}
    else{setTimeout(function(){
      var ldr=document.getElementById('kt-loader');
      ldr.style.transition='opacity .9s ease';ldr.style.opacity='0';
      setTimeout(function(){ldr.style.display='none'},500);
    },100);}
  }
  loop();
})();

/* ======================================================
   3D EARTH — exact provided source
====================================================== */
(function(){
  var TP='https://s3-us-west-2.amazonaws.com/s.cdpn.io/123879/';
  if(!window.requestAnimationFrame){window.requestAnimationFrame=(function(){return window.mozRequestAnimationFrame||window.msRequestAnimationFrame||window.oRequestAnimationFrame||window.webkitRequestAnimationFrame||function(cb){window.setTimeout(cb,1000/60)}})();}
  var cam,scn,ren,sph,sploud,wrp,brp,rtp,scY=0,deg=90,eR=80;
  (function(){var d=new Date();deg=(d.getUTCHours()*60+d.getUTCMinutes())/3.9907+90;})();
  setInterval(function(){var d=new Date();deg=(d.getUTCHours()*60+d.getUTCMinutes())/3.9907+90;},60000);
  window.addEventListener('scroll',function(){scY=window.scrollY;},false);

  var cv=document.getElementById('earthBg');
  scn=new THREE.Scene();
  brp=new THREE.Object3D();brp.position.set(0,0,0);scn.add(brp);
  wrp=new THREE.Object3D();wrp.position.set(0,0,0);scn.add(wrp);
  rtp=new THREE.Object3D();rtp.position.set(0,0,eR*4);brp.add(rtp);
  cam=new THREE.PerspectiveCamera(45,window.innerWidth/window.innerHeight,1,10000);rtp.add(cam);
  ren=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
  ren.setSize(window.innerWidth,window.innerHeight);
  ren.setPixelRatio(Math.min(window.devicePixelRatio,2));
  ren.shadowMap.enabled=true;

  scn.add(new THREE.AmbientLight(0x222222));
  var sl=new THREE.PointLight(0xffeecc,1,5000);sl.position.set(-400,0,100);scn.add(sl);
  [[-400,0,250],[-400,0,-150],[-400,150,100],[-400,-150,100]].forEach(function(p){
    var l=new THREE.PointLight(0xffffff,0.6,4000);l.position.set(p[0],p[1],p[2]);scn.add(l);
  });

  var ldr=new THREE.TextureLoader();ldr.setCrossOrigin('https://s.codepen.io');
  var mat=new THREE.MeshPhongMaterial({color:'#ffffff',shininess:5,map:ldr.load(TP+'ColorMap.jpg'),specularMap:ldr.load(TP+'SpecMask.jpg'),specular:'#666666',bumpMap:ldr.load(TP+'Bump.jpg')});
  sph=new THREE.Mesh(new THREE.SphereGeometry(eR,128,128),mat);
  sph.rotation.y=-1*(8.7*Math.PI/17);wrp.add(sph);

  var cldr=new THREE.TextureLoader();cldr.setCrossOrigin('https://s.codepen.io');
  var cmat=new THREE.MeshPhongMaterial({alphaMap:cldr.load(TP+'alphaMap.jpg'),transparent:true});
  sploud=new THREE.Mesh(new THREE.SphereGeometry(eR+0.2,128,128),cmat);scn.add(sploud);

  var gldr=new THREE.TextureLoader();gldr.setCrossOrigin('https://s.codepen.io');
  var spr=new THREE.Sprite(new THREE.SpriteMaterial({map:gldr.load(TP+'glow.png'),color:0x0099ff,transparent:false,blending:THREE.AdditiveBlending}));
  spr.scale.set(eR*2.5,eR*2.5,1);sploud.add(spr);

  var urls=[TP+'test.jpg',TP+'test.jpg',TP+'test.jpg',TP+'test.jpg',TP+'test.jpg',TP+'test.jpg'];
  var cubeldr=new THREE.CubeTextureLoader();cubeldr.setCrossOrigin('https://s.codepen.io');
  var tc=cubeldr.load(urls);tc.format=THREE.RGBFormat;
  var sh=THREE.ShaderLib['cube'];sh.uniforms['tCube'].value=tc;
  scn.add(new THREE.Mesh(new THREE.BoxGeometry(2000,2000,2000),new THREE.ShaderMaterial({fragmentShader:sh.fragmentShader,vertexShader:sh.vertexShader,uniforms:sh.uniforms,depthWrite:false,side:THREE.BackSide})));

  var sun=new THREE.Mesh(new THREE.SphereGeometry(100,16,16),new THREE.MeshLambertMaterial({color:'#ffff55',emissive:'#ffff55'}));
  sun.position.set(-9500,0,0);sun.rotation.y=Math.PI;scn.add(sun);

  window.addEventListener('resize',function(){cam.aspect=window.innerWidth/window.innerHeight;cam.updateProjectionMatrix();ren.setSize(window.innerWidth,window.innerHeight);},false);

  function upd(){cam.updateProjectionMatrix();wrp.rotation.y=deg*Math.PI/180+(scY*0.003);sploud.rotation.y+=0.00025;brp.rotation.y-=0.00025;}
  function anim(){requestAnimationFrame(anim);upd();ren.render(scn,cam);}
  anim();
})();

/* ======================================================
   SITE INTERACTIONS
====================================================== */
document.addEventListener('DOMContentLoaded',function(){
  /* Navbar */
  var nav=document.getElementById('kt-nav');
  window.addEventListener('scroll',function(){nav.classList.toggle('scrolled',window.scrollY>80);});

  /* Drawer */
  var hbtn=document.getElementById('hbtn'),dr=document.getElementById('mob-dr'),ov=document.getElementById('mob-ov'),cls=document.getElementById('mob-cls');
  function openD(){dr.classList.add('open');ov.classList.add('show')}
  function closeD(){dr.classList.remove('open');ov.classList.remove('show')}
  if(hbtn)hbtn.addEventListener('click',openD);
  if(cls)cls.addEventListener('click',closeD);
  if(ov)ov.addEventListener('click',closeD);
  document.querySelectorAll('.ml').forEach(function(l){l.addEventListener('click',closeD);});

  /* Smooth scroll — offset for fixed navbar */
  function scrollToSection(id){
    var target=document.querySelector(id);
    if(!target)return;
    var navH=document.getElementById('kt-nav').offsetHeight||70;
    var top=target.getBoundingClientRect().top+window.scrollY-navH-8;
    window.scrollTo({top:top,behavior:'smooth'});
  }
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(e){
      var href=this.getAttribute('href');
      if(href&&href.length>1&&document.querySelector(href)){
        e.preventDefault();scrollToSection(href);
      }
    });
  });

  /* Active nav highlight — tracks current section on scroll */
  var navLinks=document.querySelectorAll('a.dl[href^="#"]');
  var mobLinks=document.querySelectorAll('a.ml[href^="#"]');
  var sections=[];
  navLinks.forEach(function(a){
    var id=a.getAttribute('href');
    var el=document.querySelector(id);
    if(el)sections.push({id:id,el:el});
  });
  function setActiveNav(id){
    navLinks.forEach(function(a){
      a.classList.toggle('nav-active',a.getAttribute('href')===id);
    });
    mobLinks.forEach(function(a){
      a.classList.toggle('nav-active',a.getAttribute('href')===id);
    });
  }
  function updateActiveNav(){
    var navH=document.getElementById('kt-nav').offsetHeight||70;
    var scrollMid=window.scrollY+navH+80;
    var current='#hero';
    sections.forEach(function(s){
      if(s.el.offsetTop<=scrollMid)current=s.id;
    });
    setActiveNav(current);
  }
  window.addEventListener('scroll',updateActiveNav,{passive:true});
  updateActiveNav();

  /* Scroll Reveal — robust fix */
  function initReveal(){
    document.body.classList.add('sr-ready');
    var els=document.querySelectorAll('.rv,.rvl,.rvr');
    var ro=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){
          var el=en.target;
          el.classList.add('show');
          ro.unobserve(el);
        }
      });
    },{threshold:0,rootMargin:'0px 0px 0px 0px'});
    els.forEach(function(el){
      var rect=el.getBoundingClientRect();
      if(rect.top<window.innerHeight&&rect.bottom>0){
        el.classList.add('show');
      } else {
        ro.observe(el);
      }
    });
  }
  var loaderDone=false;
  function triggerReveal(){
    if(!loaderDone){loaderDone=true;setTimeout(initReveal,80);}
  }
  /* Hook 1: transitionend on loader opacity fade */
  var ldrEl=document.getElementById('kt-loader');
  if(ldrEl){
    ldrEl.addEventListener('transitionend',function(e){
      if(e.propertyName==='opacity')triggerReveal();
    });
  }
  /* Hook 2: polling fallback (catches display:none too) */
  function checkLoader(){
    var ldr=document.getElementById('kt-loader');
    if(!ldr||ldr.style.display==='none'||parseFloat(ldr.style.opacity||'1')<=0.05){
      triggerReveal();
    } else { setTimeout(checkLoader,100); }
  }
  checkLoader();
  window.addEventListener('scroll',function(){
    if(!loaderDone)return;
    document.querySelectorAll('.rv,.rvl,.rvr').forEach(function(el){
      if(!el.classList.contains('show')){
        var rect=el.getBoundingClientRect();
        if(rect.top<window.innerHeight-20&&rect.bottom>0){el.classList.add('show');}
      }
    });
  },{passive:true});

  /* Counters */
  var counted=false;
  var firstCnt=document.querySelector('.cnt');
  if(firstCnt){
    new IntersectionObserver(function(entries){
      if(entries[0].isIntersecting&&!counted){
        counted=true;
        document.querySelectorAll('.cnt').forEach(function(el){
          var tgt=+el.getAttribute('data-t'),cur=0,step=tgt/120;
          var iv=setInterval(function(){cur+=step;if(cur>=tgt){el.textContent=tgt.toLocaleString();clearInterval(iv);}else el.textContent=Math.floor(cur).toLocaleString();},16);
        });
      }
    },{threshold:0.5}).observe(firstCnt.closest('.row'));
  }

  /* FAQ */
  document.querySelectorAll('.faqq').forEach(function(q){
    q.addEventListener('click',function(){
      var it=this.closest('.faqit'),was=it.classList.contains('act');
      document.querySelectorAll('.faqit').forEach(function(i){i.classList.remove('act');});
      if(!was)it.classList.add('act');
    });
  });

  /* Float social */
  var fbtn=document.getElementById('fbtn'),fpnl=document.getElementById('fpnl');
  if(fbtn){
    fbtn.addEventListener('click',function(e){e.stopPropagation();fpnl.classList.toggle('open');});
    document.addEventListener('click',function(){fpnl.classList.remove('open');});
  }

  /* Draggable float */
  var fw=document.getElementById('ktf'),isDrg=false,sx=0,sy=0,tx=0,ty=0;
  if(fbtn){
    fbtn.addEventListener('mousedown',function(e){
      sx=e.clientX-tx;sy=e.clientY-ty;
      var mm=function(e){isDrg=true;tx=e.clientX-sx;ty=e.clientY-sy;fw.style.transform='translate('+tx+'px,'+ty+'px)';};
      var mu=function(){document.removeEventListener('mousemove',mm);document.removeEventListener('mouseup',mu);};
      document.addEventListener('mousemove',mm);document.addEventListener('mouseup',mu);
    });
  }

  /* Forms */
  var bf=document.getElementById('bookForm');
  if(bf)bf.addEventListener('submit',function(e){
    e.preventDefault();
    var btn=this.querySelector('button[type=submit]');
    btn.innerHTML='<i class="fas fa-check-circle"></i> Booking Confirmed!';
    btn.style.background='linear-gradient(135deg,#0d7c66,#11a98a)';
    setTimeout(function(){btn.innerHTML='<i class="fas fa-campground"></i> Confirm My Booking';btn.style.background='';},3500);
    bf.reset();
  });

  var cf=document.getElementById('contactForm');
  if(cf)cf.addEventListener('submit',function(e){
    e.preventDefault();
    var btn=this.querySelector('button[type=submit]');
    btn.innerHTML='<i class="fas fa-check-circle"></i> Message Sent!';
    btn.style.background='linear-gradient(135deg,#0d7c66,#11a98a)';
    setTimeout(function(){btn.innerHTML='<i class="fas fa-paper-plane"></i> Send Message';btn.style.background='';},3000);
    cf.reset();
  });

  /* Bottom nav active — sync with scroll */
  var bnLinks=document.querySelectorAll('.bna');
  function updateBottomNav(){
    var navH=document.getElementById('kt-nav').offsetHeight||70;
    var scrollMid=window.scrollY+navH+80;
    var current='#hero';
    sections.forEach(function(s){if(s.el.offsetTop<=scrollMid)current=s.id;});
    bnLinks.forEach(function(a){
      a.classList.toggle('act',a.getAttribute('href')===current);
    });
  }
  window.addEventListener('scroll',updateBottomNav,{passive:true});
  bnLinks.forEach(function(a){
    a.addEventListener('click',function(){
      bnLinks.forEach(function(x){x.classList.remove('act');});
      this.classList.add('act');
    });
  });

  /* Button ripple effect */
  document.querySelectorAll('.bg,.bfire,.bo,.dl.book').forEach(function(btn){
    btn.addEventListener('click',function(e){
      var r=document.createElement('span');
      var rect=btn.getBoundingClientRect();
      var size=Math.max(rect.width,rect.height)*2;
      r.style.cssText='position:absolute;width:'+size+'px;height:'+size+'px;'
        +'left:'+(e.clientX-rect.left-size/2)+'px;'
        +'top:'+(e.clientY-rect.top-size/2)+'px;'
        +'background:rgba(255,255,255,0.3);border-radius:50%;'
        +'transform:scale(0);animation:ripple-anim .6s ease-out forwards;pointer-events:none;z-index:10;';
      btn.appendChild(r);
      setTimeout(function(){if(r.parentNode)r.parentNode.removeChild(r);},700);
    });
  });
});

document.addEventListener("DOMContentLoaded", function () {

  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll("#kt-nav .dl");

  function setActiveLink() {
    let scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute("id");

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        
        navLinks.forEach(link => {
          link.classList.remove("active");

          if (link.getAttribute("href") === "#" + sectionId) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  // On Scroll
  window.addEventListener("scroll", setActiveLink);

  // On Click (Immediate active)
  navLinks.forEach(link => {
    link.addEventListener("click", function () {
      navLinks.forEach(l => l.classList.remove("active"));
      this.classList.add("active");
    });
  });

});

  const sections = document.querySelectorAll("section");
  const bottomNavLinks = document.querySelectorAll("#btnav .bna");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (pageYOffset >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    bottomNavLinks.forEach(link => {
      link.classList.remove("act");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("act");
      }
    });
  });

  document.addEventListener('DOMContentLoaded', function () {

  function handleFormSubmit(formId, buttonText) {
    const form = document.getElementById(formId);
    if (!form) return;

    form.addEventListener('submit', async function (e) {
      e.preventDefault();

      const btn = form.querySelector('button[type="submit"]');
      const originalHTML = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      btn.disabled = true;

      // Remove redirect so Web3Forms doesn't redirect
      const redirectField = form.querySelector('input[name="redirect_url"]');
      if (redirectField) redirectField.remove();

      try {
        const formData = new FormData(form);
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData
        });

        const result = await response.json();

        if (result.success) {
          // Hide the submit button area
          btn.closest('.col-12').style.display = 'none';

          // Insert success message after the last form row
          const successMsg = document.createElement('div');
          successMsg.className = 'col-12';
          successMsg.innerHTML = `
            <div style="
              text-align:center;
              padding:24px 16px;
              background:rgba(34,197,94,0.08);
              border:1px solid rgba(34,197,94,0.3);
              border-radius:12px;
              margin-top:8px;
            ">
              <div style="font-size:48px;margin-bottom:10px">✅</div>
              <div style="font-weight:700;font-size:16px;color:#22c55e;margin-bottom:6px">
                ${buttonText}
              </div>
              <div style="font-size:13px;color:var(--text-muted)">
                We'll get back to you within 2 hours.
              </div>
            </div>
          `;
          form.querySelector('.row').appendChild(successMsg);
        } else {
          btn.innerHTML = originalHTML;
          btn.disabled = false;
          alert('Something went wrong. Please try again.');
        }

      } catch (err) {
        btn.innerHTML = originalHTML;
        btn.disabled = false;
        alert('Network error. Please try again.');
      }
    });
  }

  handleFormSubmit('bookForm',  'Booking Request Sent!');
  handleFormSubmit('contactForm', 'Message Sent Successfully!');

});