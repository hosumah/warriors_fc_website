const menu=document.querySelector('.menu');const nav=document.querySelector('.site-header nav');menu?.addEventListener('click',()=>{nav.style.display=nav.style.display==='flex'?'none':'flex';nav.style.position='absolute';nav.style.top='70px';nav.style.right='0';nav.style.left='0';nav.style.padding='20px 7vw';nav.style.background='#f7f0e4';nav.style.flexDirection='column';nav.style.alignItems='flex-start';nav.style.borderBottom='1px solid #e0d3bd'});

(function renderResults(){
  const host=document.getElementById('results');
  const data=window.WFC_RESULTS;
  if(!host||!data)return;
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const fmt=(iso,opts)=>new Date(iso+'T12:00:00').toLocaleDateString('en-US',opts);
  const short=iso=>fmt(iso,{month:'short',day:'numeric'});
  const long=iso=>fmt(iso,{month:'short',day:'numeric',year:'numeric'}).toUpperCase();
  const outcome=m=>m.warriors>m.opponentScore?'W':m.warriors<m.opponentScore?'L':'D';
  const rows=[...data].sort((a,b)=>b.date.localeCompare(a.date));
  const matches=rows.filter(r=>r.type==='match');
  const latest=matches[0];
  let html='';
  if(latest){
    const o=outcome(latest);
    html+=`<article class="result-card">
      <div class="result-meta"><span>${esc(latest.label||'LATEST RESULT')}</span><span>${latest.forfeit?'AWARDED':latest.note?'ABANDONED':'FULL TIME'}</span></div>
      <div class="scoreline">
        <div class="team"><img src="assets/warriors-logo.webp" alt="Warriors FC crest" width="90" height="90" loading="lazy" decoding="async"><strong>Warriors FC</strong></div>
        <div class="score"><b>${latest.warriors}</b><span>—</span><b>${latest.opponentScore}${latest.note?'<sup>*</sup>':''}</b><small>${long(latest.date)}${latest.venue?' • '+esc(latest.venue.toUpperCase()):''}</small></div>
        <div class="team"><div class="crest-placeholder">${esc(latest.opponent[0])}</div><strong>${esc(latest.opponent)}</strong></div>
      </div>
      ${latest.scorers?`<div class="scorers">${latest.scorers.map(s=>`<span>⚽ ${esc(s)}</span>`).join('')}</div>`:''}
      ${latest.note?`<p class="result-note">* ${esc(latest.note)}</p>`:''}
    </article>`;
    const w=matches.filter(m=>outcome(m)==='W').length,d=matches.filter(m=>outcome(m)==='D').length,l=matches.filter(m=>outcome(m)==='L').length;
    const gf=matches.reduce((n,m)=>n+m.warriors,0),ga=matches.reduce((n,m)=>n+m.opponentScore,0);
    html+=`<div class="record"><div><b>${matches.length}</b><span>Played</span></div><div><b>${w}</b><span>Won</span></div><div><b>${d}</b><span>Drawn</span></div><div><b>${l}</b><span>Lost</span></div><div><b>${gf}–${ga}</b><span>Goals</span></div></div>`;
  }
  html+='<h3 class="results-title">Season Results</h3><ul class="results-list">';
  for(const r of rows){
    if(r.type==='match'){
      const o=outcome(r);
      html+=`<li class="res res-${o}"><span class="res-date">${short(r.date)}</span><span class="res-vs">Warriors FC vs ${esc(r.opponent)}${r.scorers?`<small>⚽ ${r.scorers.map(esc).join(' • ')}</small>`:''}${r.playoff?`<small class="res-playoff">${esc(r.playoff)}</small>`:''}${r.note?`<small>* ${esc(r.note)}</small>`:''}${r.forfeit?`<small>Win by forfeit — ${esc(r.opponent)} forfeited</small>`:''}</span><span class="res-score">${r.warriors}–${r.opponentScore}${r.note?'*':''}</span><span class="res-tag">${o}</span></li>`;
    }else{
      html+=`<li class="res res-off"><span class="res-date">${short(r.date)}</span><span class="res-vs">${r.type==='bye'?'Bye week':'Games cancelled'}</span><span class="res-score">—</span><span class="res-tag">${r.type==='bye'?'BYE':'CXL'}</span></li>`;
    }
  }
  html+='</ul>';
  const tally={};
  for(const m of matches){for(const s of (m.scorers||[])){
    const mm=s.match(/^(.*?)(?:\s*×\s*(\d+))?(?:\s*\(P\))?\s*$/);
    const name=mm[1].trim(),n=mm[2]?+mm[2]:1;
    if(/^own goal/i.test(name))continue; // own goals count for the team, not a player
    tally[name]=(tally[name]||0)+n;
  }}
  const top=Object.entries(tally).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
  if(top.length){
    const max=top[0][1];
    html+='<h3 class="results-title" id="top-scorers">Top Goal Scorers</h3><ol class="scorer-list">';
    let rank=0,prev=null;
    top.forEach(([name,g],i)=>{
      if(g!==prev){rank=i+1;prev=g}
      html+=`<li><span class="sc-rank">${rank}</span><span class="sc-name">${esc(name)}</span><span class="sc-bar"><i style="width:${Math.round(g/max*100)}%"></i></span><span class="sc-goals">${g}</span></li>`;
    });
    html+='</ol>';
  }
  host.innerHTML=html;
})();

(function renderNews(){
  const host=document.getElementById('news-list');
  const data=window.WFC_NEWS;
  if(!host||!data)return;
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const when=iso=>new Date(iso+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}).toUpperCase();
  host.innerHTML=[...data].sort((a,b)=>b.date.localeCompare(a.date)).map(n=>`<article class="news-card"><div class="news-image"><img src="${esc(n.image||'assets/warriors-logo.webp')}" width="220" height="220" loading="lazy" decoding="async" alt="${n.image?'':'Warriors FC crest'}"></div><div><p class="eyebrow">${esc(n.tag)} • ${when(n.date)}</p><h3>${esc(n.title)}</h3>${n.body.map(p=>`<p>${esc(p)}</p>`).join('')}${n.link?`<a href="${esc(n.link.href)}">${esc(n.link.text)} →</a>`:''}</div></article>`).join('');
})();

(function renderNextMatch(){
  const host=document.getElementById('next-match-info');
  const data=window.WFC_FIXTURES;
  if(!host||!data)return;
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  // Kickoff in US Eastern time (EST -05:00 from Nov to Feb, EDT -04:00 otherwise).
  const kickoff=f=>{const m=+f.date.slice(5,7),off=(m>=11||m<=2)?'-05:00':'-04:00';return new Date(`${f.date}T${f.time||'12:00'}:00${off}`)};
  const now=Date.now();
  const games=data.filter(f=>f.date&&f.type!=='bye').sort((a,b)=>kickoff(a)-kickoff(b));
  const next=games.find(f=>kickoff(f).getTime()+3*3600e3>now);
  if(next){
    const d=new Date(next.date+'T12:00:00').toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'});
    const [h,mi]=next.time.split(':').map(Number);
    const t=`${(h%12)||12}:${String(mi).padStart(2,'0')} ${h<12?'AM':'PM'}`;
    host.innerHTML=`<p class="eyebrow">${esc((next.label||'Next Match').toUpperCase())}</p><h3>${esc(next.home)} vs ${esc(next.away)}</h3><p>${d} • ${t} • ${esc(next.venue==='TBD'?'Venue TBD':next.venue)}</p>`;
    return;
  }
  const tbd=data.find(f=>!f.date);
  if(tbd){host.innerHTML=`<p class="eyebrow">${esc((tbd.label||'Next Match').toUpperCase())}</p><h3>${esc(tbd.venue||'Venue TBD')}</h3><p>${esc(tbd.note||'Details coming soon')}</p>`;return}
  host.innerHTML='<p class="eyebrow">NEXT MATCH</p><h3>Season complete</h3><p>Thanks for supporting Warriors FC this season.</p>';
})();
