// Mobile menu
const menu=document.getElementById('menu'),links=document.getElementById('links');
if(menu){menu.addEventListener('click',()=>{const o=links.classList.toggle('open');menu.setAttribute('aria-expanded',o)})}

// Animated counters (home page)
document.querySelectorAll('[data-count]').forEach(el=>{
  const end=+el.dataset.count;let n=0;const step=Math.max(1,Math.ceil(end/60));
  const t=setInterval(()=>{n=Math.min(end,n+step);el.textContent=n.toLocaleString('en-IN')+(el.dataset.suffix||'');if(n>=end)clearInterval(t)},25)});

// Loan EMI calculator
const amt=document.getElementById('amount');
if(amt){
  const rate=document.getElementById('rate'),yrs=document.getElementById('years');
  const f=n=>'₹'+Math.round(n).toLocaleString('en-IN');
  function calc(){
    const P=+amt.value,r=+rate.value/12/100,n=+yrs.value*12;
    const emi=r===0?P/n:P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);
    document.getElementById('amountV').textContent=f(P);
    document.getElementById('rateV').textContent=rate.value+'%';
    document.getElementById('yearsV').textContent=yrs.value+' yrs';
    document.getElementById('emi').textContent=f(emi);
    document.getElementById('total').textContent=f(emi*n);
    document.getElementById('interest').textContent=f(emi*n-P);
  }
  [amt,rate,yrs].forEach(e=>e.addEventListener('input',calc));calc();
}

// Contact form validation
const form=document.getElementById('contactForm');
if(form){form.addEventListener('submit',e=>{
  e.preventDefault();
  const name=form.name.value.trim(),email=form.email.value.trim(),text=form.message.value.trim(),m=document.getElementById('formMsg');
  if(name.length<2){m.className='msg err';m.textContent='Please enter your name.';return}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){m.className='msg err';m.textContent='Please enter a valid email address.';return}
  if(text.length<10){m.className='msg err';m.textContent='Message should be at least 10 characters.';return}
  m.className='msg ok';m.textContent='Thanks '+name+'! We will reply to '+email+' soon.';form.reset();
})}
