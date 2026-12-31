import './styles.css';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = SUPABASE_URL && SUPABASE_ANON_KEY
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

const app = document.querySelector('#app');
let currentUser = null;
let profile = null;

const ministries = [
  ['01 / CREATIVE ARTS', '♫', 'Music, Dance & Drama', 'Express faith through music, movement and storytelling.', 'WORSHIP · EXPRESSION · STORY'],
  ['02 / WORSHIP', '♪', 'Music & Worship', 'Use voices and instruments to lead hearts toward God.', 'SING · PLAY · PRAISE'],
  ['03 / COMMUNITY', '✳', 'Fellowship & Discipleship', 'Build friendships, grow in God’s Word and encourage one another.', 'CONNECT · GROW · SUPPORT'],
  ['04 / SERVICE', '✦', 'Creative & Community Service', 'Put practical skills and creative ideas to work in the church and community.', 'CREATE · SERVE · IMPACT']
];

function renderSite() {
  app.innerHTML = `
    <header class="topbar">
      <a class="brand" href="#home"><span class="brand-mark">G</span><span><strong>GRACE CONNECT</strong><small>CHRISTIAN YOUTH MOVEMENT</small></span></a>
      <button class="menu-toggle" aria-label="Toggle navigation">☰</button>
      <nav class="nav"><a href="#home">Home</a><a href="#about">About</a><a href="#ministries">Ministries</a><a href="#purpose">Our purpose</a><button class="nav-cta" id="join-open">Member sign in ↗</button></nav>
    </header>
    <main>
      <section class="hero" id="home">
        <div class="hero-copy">
          <p class="eyebrow">✳ CHRISTIAN YOUTH MOVEMENT · MADE FOR MORE</p>
          <h1>YOUR FAITH.<br><em>YOUR PEOPLE.</em><br>YOUR MOMENT.</h1>
          <p class="hero-intro">A generation connected by Christ, powered by purpose, and unafraid to use its gifts.</p>
          <div class="hero-actions"><a class="button button-lime" href="#ministries">FIND YOUR THING ↗</a><button class="text-link" id="hero-join">JOIN THE MOVEMENT →</button></div>
          <p class="hero-note">UNITED IN CHRIST, SERVING THROUGH OUR GIFTS</p>
        </div>
        <div class="hero-art"><div class="photo-label">FAITH IN REAL LIFE ✳</div><div class="photo-caption">YOUR GIFT HAS A PLACE<br><b>IN GOD'S HOUSE.</b></div></div>
      </section>
      <div class="ticker"><span>FAITH ✳ PURPOSE ✳ COMMUNITY ✳ MUSIC ✳ DANCE ✳ DRAMA ✳ SERVICE ✳</span></div>
      <section class="section intro" id="about"><p class="kicker">01 / WHO WE ARE</p><div class="two-col"><h2>WE'RE HERE<br><em>TO LIVE IT.</em></h2><div><p class="lead">We believe every person has gifts that can make a difference when placed in God's hands.</p><p>Grace Connect is a youth movement under Grace Calvary Christian Ministry. We bring young people together to connect, grow and serve, encouraging every person to use their talents to share the love of Christ and strengthen the church.</p></div></div></section>
      <section class="section ministries" id="ministries"><div class="section-head"><div><p class="kicker">02 / FIND YOUR PLACE</p><h2>WHAT'S<br><em>YOUR THING?</em></h2></div><p>Whether you love being on stage, working behind the scenes or encouraging others, there is a way to contribute.</p></div><div class="ministry-grid">${ministries.map((m,i)=>`<article class="ministry-card card-${i+1}"><small>${m[0]}</small><div class="ministry-icon">${m[1]}</div><h3>${m[2]}</h3><p>${m[3]}</p><b>${m[4]}</b></article>`).join('')}</div></section>
      <section class="purpose" id="purpose"><div class="purpose-mark">✝</div><div><p class="kicker">03 / WHY WE COME TOGETHER</p><h2>GOD GAVE YOU<br>THAT GIFT<br><em>FOR A REASON.</em></h2><p>We want to see young people encouraged, equipped and connected — not simply to perform, but to serve. Through MDD and other ministry activities, we create space for gifts to grow and for Christ to be made known.</p><blockquote>“Whatever you do, do it all for the glory of God.”<b>1 CORINTHIANS 10:31</b></blockquote></div></section>
      <section class="section values"><p class="kicker">04 / WHAT WE STAND FOR</p><div class="values-grid"><article><b>01</b><h3>Faith first</h3><p>Christ remains at the centre of all we do.</p></article><article><b>02</b><h3>Everyone matters</h3><p>Every person and every gift has value.</p></article><article><b>03</b><h3>Serve with joy</h3><p>We use our abilities with humility and love.</p></article><article><b>04</b><h3>Grow together</h3><p>We learn, encourage and build one another.</p></article></div></section>
      <section class="join-band"><p class="kicker">YOUR GIFT HAS A PLACE HERE</p><h2>DON'T JUST<br><em>WATCH.</em><br>BE PART OF IT.</h2><p>Be part of a community that puts faith into action. There is room for your gift to grow and serve.</p><button class="button button-dark" id="join-open-bottom">I WANT TO GET INVOLVED ↗</button></section>
    </main>
    <footer><div class="brand"><span class="brand-mark">G</span><span><strong>GRACE CONNECT</strong><small>GRACE CALVARY CHRISTIAN MINISTRY</small></span></div><p>United in Christ. Serving through our gifts.</p><small>© ${new Date().getFullYear()} Grace Connect</small></footer>
    <div class="modal hidden" id="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title"><div class="modal-panel"><button class="modal-close" id="modal-close" aria-label="Close">×</button><p class="kicker">GRACE CONNECT MEMBERS</p><h2 id="auth-title">BE PART OF<br><em>THE MOVEMENT.</em></h2><div class="auth-tabs"><button class="active" data-mode="signup">Create account</button><button data-mode="login">Sign in</button></div><div id="auth-content"></div><p class="auth-message" id="auth-message" role="status"></p></div></div>
  `;
  document.querySelector('.menu-toggle').addEventListener('click', () => document.querySelector('.nav').classList.toggle('nav-open'));
  document.querySelectorAll('#join-open,#hero-join,#join-open-bottom').forEach(b=>b.addEventListener('click',()=>openAuth('signup')));
  document.querySelector('#modal-close').addEventListener('click',closeAuth);
  document.querySelector('#auth-modal').addEventListener('click',e=>{if(e.target.id==='auth-modal')closeAuth();});
  document.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>openAuth(b.dataset.mode)));
  openAuth('signup', false);
  document.querySelector('#auth-modal').classList.add('hidden');
}

function openAuth(mode='signup', show=true) {
  const modal=document.querySelector('#auth-modal');
  if(show) modal.classList.remove('hidden');
  document.querySelectorAll('[data-mode]').forEach(b=>b.classList.toggle('active',b.dataset.mode===mode));
  const content=document.querySelector('#auth-content');
  document.querySelector('#auth-title').innerHTML=mode==='signup'?'BE PART OF<br><em>THE MOVEMENT.</em>':'WELCOME<br><em>BACK.</em>';
  document.querySelector('#auth-message').textContent='';
  if(mode==='signup') {
    content.innerHTML=`<form id="signup-form" class="auth-form">
      <label>Full name<input name="full_name" autocomplete="name" required></label>
      <label>Email address<input name="email" type="email" autocomplete="email" required></label>
      <label>Password<input name="password" type="password" minlength="8" autocomplete="new-password" required></label>
      <label>Confirm password<input name="confirm_password" type="password" minlength="8" autocomplete="new-password" required></label>
      <label>Village where the church is found<input name="village" required></label>
      <label>District or County<input name="district_county" required></label>
      <label>Region<input name="region" required></label>
      <label>Country<input name="country" required></label>
      <label>Pastor's name<input name="pastor_name" required></label>
      <button class="button button-lime submit" type="submit">CREATE MY ACCOUNT ↗</button>
    </form>`;
    document.querySelector('#signup-form').addEventListener('submit',signup);
  } else {
    content.innerHTML=`<form id="login-form" class="auth-form">
      <label>Email address<input name="email" type="email" autocomplete="email" required></label>
      <label>Password<input name="password" type="password" autocomplete="current-password" required></label>
      <button class="button button-lime submit" type="submit">SIGN IN ↗</button>
    </form>`;
    document.querySelector('#login-form').addEventListener('submit',login);
  }
}
function closeAuth(){document.querySelector('#auth-modal').classList.add('hidden');}

async function signup(event) {
  event.preventDefault();
  const form=new FormData(event.currentTarget), data=Object.fromEntries(form.entries());
  const message=document.querySelector('#auth-message');
  if(!supabase){message.textContent='Setup required: add your Supabase URL and public anon key to the environment variables.';return;}
  if(data.password!==data.confirm_password){message.textContent='The passwords do not match.';return;}
  if(data.password.length<8){message.textContent='Use a password with at least 8 characters.';return;}
  const button=event.currentTarget.querySelector('button[type=submit]');button.disabled=true;button.textContent='CREATING ACCOUNT…';
  const {error}=await supabase.auth.signUp({email:data.email,password:data.password,options:{data:{
    full_name:data.full_name, village:data.village, district_county:data.district_county,
    region:data.region, country:data.country, pastor_name:data.pastor_name
  }}});
  button.disabled=false;button.textContent='CREATE MY ACCOUNT ↗';
  message.textContent=error?error.message:'Registration received. Check your email if confirmation is enabled, then sign in.';
  if(!error) openAuth('login',false);
}
async function login(event) {
  event.preventDefault();
  const data=Object.fromEntries(new FormData(event.currentTarget).entries()), message=document.querySelector('#auth-message');
  if(!supabase){message.textContent='Setup required: add your Supabase URL and public anon key to the environment variables.';return;}
  const button=event.currentTarget.querySelector('button[type=submit]');button.disabled=true;button.textContent='SIGNING IN…';
  const {data:result,error}=await supabase.auth.signInWithPassword({email:data.email,password:data.password});
  button.disabled=false;button.textContent='SIGN IN ↗';
  if(error){message.textContent=error.message;return;}
  currentUser=result.user;await loadProfile();closeAuth();renderMember();
}
async function loadProfile(){
  if(!currentUser||!supabase)return;
  const {data}=await supabase.from('profiles').select('*').eq('id',currentUser.id).maybeSingle();
  profile=data||currentUser.user_metadata||{};
}
function renderMember(){
  app.innerHTML=`<header class="topbar"><a class="brand" href="#"><span class="brand-mark">G</span><span><strong>GRACE CONNECT</strong><small>MEMBER SPACE</small></span></a><button class="signout" id="signout">SIGN OUT</button></header><main class="member-page"><p class="kicker">WELCOME TO THE COMMUNITY</p><h1>HELLO,<br><em>${escapeHtml(profile.full_name||'MEMBER').toUpperCase()}.</em></h1><p class="lead">Your gifts have a place here. Stay connected, keep growing and serve with joy.</p><div class="profile-card"><p class="kicker">YOUR CHURCH PROFILE</p>${[['Village',profile.village],['District / County',profile.district_county],['Region',profile.region],['Country',profile.country],['Pastor',profile.pastor_name]].map(([k,v])=>`<div><span>${k}</span><b>${escapeHtml(v||'Not provided')}</b></div>`).join('')}</div><a class="button button-lime" href="/">BACK TO GRACE CONNECT ↗</a></main>`;
  document.querySelector('#signout').addEventListener('click',async()=>{await supabase.auth.signOut();currentUser=null;profile=null;renderSite();});
}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}

renderSite();
if(supabase){
  supabase.auth.getSession().then(async({data})=>{
    if(data.session){currentUser=data.session.user;await loadProfile();renderMember();}
  });
  supabase.auth.onAuthStateChange(async(_event,session)=>{
    if(session&&currentUser?.id!==session.user.id){currentUser=session.user;await loadProfile();renderMember();}
  });
}
