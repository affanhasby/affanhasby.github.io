/* Career popup and completion passport. Works from file:// with local assets. */
(function () {
  let active=null, onClose=null, previousFocus=null;
  const copy={
    en:{open:'OPEN TO OPPORTUNITIES',title:'Let’s build the next chapter.',intro:'Affan Hasby · Software Quality Assurance & Product Professional',
      body:'I connect product priorities, engineering execution, and quality. My background combines hands-on testing, QA leadership, product management, and an MBA.',
      coverage:'test coverage',mba:'MBA · GPA 4.00/4.00',
      proof:'Experience that connects the dots',items:['Led QA delivery across Android, iOS, Web and Desktop at Stockbit.','Owned quality from requirement review to release validation and production monitoring.','Coordinated digital banking initiatives and business–technology stakeholders at KB Bukopin.','Supported prioritization, market research and user research at CXO – CT Corp.'],
      download:'Download CV · PDF',contact:'Let’s talk',preview:'Read the full CV',back:'Back to highlights',close:'Back to the district',
      finish:'DISTRICT EXPLORER',finishTitle:'Every great product starts with people.',finishBody:'You’ve explored the experience, met the people, and helped bring this district to life. Thank you for getting to know Affan. The next chapter could be one we build together.',missions:'missions completed',stories:'stories discovered',continue:'Keep exploring',cv:'View Affan’s CV'},
    id:{open:'TERBUKA UNTUK PELUANG KARIER',title:'Siap berkarya bersama tim Anda.',intro:'Affan Hasby · Software Quality Assurance & Product Professional',
      body:'Saya berfokus pada product quality dan user needs. Pengalaman sebagai Software Quality Assurance, Product Manager, dan IT Project Manager, didukung pendidikan MBA, membekali saya dengan pemahaman teknis dan bisnis untuk bekerja bersama tim dalam mengembangkan produk yang andal.',
      coverage:'test coverage',mba:'MBA · IPK 4,00/4,00',
      proof:'Pengalaman yang bisa saya bawa ke tim Anda',items:['Memimpin tim Software Quality Assurance di Stockbit untuk platform Android, iOS, Web, dan Desktop.','Menangani end-to-end QA, mulai dari requirement review dan test planning hingga release validation dan production monitoring.','Mengoordinasikan project digital banking di KB Bukopin bersama stakeholder bisnis dan tim Engineering.','Mendukung product prioritization melalui market research dan user research di CXO – CT Corp.'],
      download:'Unduh CV · PDF',contact:'Mari berdiskusi',preview:'Baca CV lengkap',back:'Kembali ke ringkasan',close:'Kembali ke kawasan',
      finish:'SEMUA MISI SELESAI',finishTitle:'Satu kawasan ikut merayakan!',finishBody:'Terima kasih sudah mengenal Affan lebih dekat. Nikmati perayaannya, atau lanjut jalan-jalan!',missions:'misi selesai',stories:'cerita ditemukan',continue:'Lanjut menjelajah',cv:'Lihat CV Affan'}
  };
  const t=()=>copy[window.QuestI18n.current]||copy.en;
  function shell(kind,title,body,callback){
    close(false);previousFocus=document.activeElement;onClose=callback;
    active=document.createElement('div');active.className='experience-modal '+kind;
    active.setAttribute('role','dialog');active.setAttribute('aria-modal','true');active.setAttribute('aria-labelledby','experience-title');
    active.innerHTML=`<div class="experience-panel"><button class="experience-close" aria-label="${t().close}">×</button>${body}</div>`;
    document.body.appendChild(active);document.body.classList.add('experience-open');
    active.querySelector('.experience-close').addEventListener('click',()=>close());
    active.querySelector('.experience-close').focus();
    return active;
  }
  function close(notify=true){
    if(!active)return;active.remove();active=null;document.body.classList.remove('experience-open');
    const callback=onClose;onClose=null;
    if(notify){callback?.();previousFocus?.focus?.();}
  }
  function openCV(callback){
    const c=t();const el=shell('career-view',c.title,`
      <div class="career-copy"><div class="opportunity-badge"><span></span>${c.open}</div>
      <h2 id="experience-title">${c.title}</h2><p class="career-identity">${c.intro}</p><p class="career-intro">${c.body}</p>
      <h3>${c.proof}</h3><ul>${c.items.map(item=>`<li>${item}</li>`).join('')}</ul>
      <div class="career-actions"><a class="experience-primary" href="assets/Affan-Hasby-CV.pdf" download="Muhhamad_Affan_Hasby_CV.pdf">↓ ${c.download}</a><button class="experience-secondary career-contact">${c.contact} ↗</button></div>
      <p class="career-note">Stockbit · KB Bukopin · CXO – CT Corp · Telkom University</p></div>
      <div class="career-document"><button class="document-toggle">${c.preview} ↗</button><div class="cv-paper"><img src="assets/Affan-Hasby-CV.png" alt="Affan Hasby — Curriculum Vitae" width="1273" height="1800"></div></div>`,callback);
    el.querySelector('.document-toggle').addEventListener('click',()=>{
      const reading=el.classList.toggle('reading-cv');el.querySelector('.document-toggle').textContent=reading?c.back:c.preview;
    });
    el.querySelector('.career-contact').addEventListener('click',()=>{close();window.openCrispChat?.();});
  }
  function celebrate(stats,callback,onCV){
    const c=t();const el=shell('celebration-view',c.finishTitle,`
      <div class="passport-stamp" aria-hidden="true">✦</div><div class="opportunity-badge">${c.finish}</div>
      <h2 id="experience-title">${c.finishTitle}</h2><p class="career-intro">${c.finishBody}</p>
      <div class="passport-counts"><span><b>${stats.missions}/${stats.missions}</b>${c.missions}</span><span><b>${stats.stories}/9</b>${c.stories}</span></div>
      <div class="career-actions"><button class="experience-primary final-cv">${c.cv} ↗</button><button class="experience-secondary final-continue">${c.continue}</button></div>`,callback);
    el.querySelector('.final-continue').addEventListener('click',()=>close());
    el.querySelector('.final-cv').addEventListener('click',()=>{close();onCV();});
  }
  // Bug ticket for the exploratory-testing side quest. All copy arrives translated.
  function report(bug,callback){
    const esc=s=>String(s).replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[ch]);
    const l=bug.labels;
    const el=shell('bug-report-view',bug.title,`
      <div class="bug-ticket">
        <div class="bug-ticket-head"><span class="bug-key">${esc(bug.key)}</span><span class="bug-sev sev-${esc(bug.severity)}">${esc(bug.severityLabel)}</span></div>
        <h2 id="experience-title">${esc(bug.title)}</h2>
        <div class="bug-field"><h3>${esc(l.steps)}</h3><ol>${bug.steps.map(step=>`<li>${esc(step)}</li>`).join('')}</ol></div>
        <div class="bug-compare">
          <div class="bug-field"><h3>${esc(l.expected)}</h3><p>${esc(bug.expected)}</p></div>
          <div class="bug-field actual"><h3>${esc(l.actual)}</h3><p>${esc(bug.actual)}</p></div>
        </div>
        ${bug.note?`<p class="bug-note">🔧 ${esc(bug.note)}</p>`:''}
        <div class="bug-footer"><span class="bug-stamp">${esc(l.reported)}</span><span class="bug-progress">${esc(bug.progress)}</span></div>
        <div class="career-actions"><button class="experience-primary bug-continue">${esc(l.continue)}</button></div>
      </div>`,callback);
    el.querySelector('.bug-continue').addEventListener('click',()=>close());
    el.querySelector('.bug-continue').focus();
  }
  document.addEventListener('keydown',event=>{
    if(!active)return;
    if(event.key==='Escape'){event.preventDefault();event.stopImmediatePropagation();close();return;}
    if(event.key!=='Tab')return;
    const focusable=[...active.querySelectorAll('button,a[href]')];const first=focusable[0],last=focusable[focusable.length-1];
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  });
  window.QuestExperience={openCV,celebrate,report,close};
})();
