/* Career popup and the mission's final test report. Works from file:// with local assets. */
(function () {
  let active=null, onClose=null, previousFocus=null;
  const copy={
    en:{open:'OPEN TO OPPORTUNITIES',title:'Let’s build the next chapter.',intro:'Affan Hasby · QA Lead · Senior QA Engineer · Fintech',
      body:'I help stock trading apps ship safely. I lead QA teams, own release decisions, and build test automation from scratch. A Computer Science background and an MBA help me connect quality with what the business needs.',
      coverage:'test coverage',mba:'MBA · GPA 4.00/4.00',
      proof:'Experience that connects the dots',items:['Building the QA function, a 6-member team, and web and Android automation from scratch as QA Lead at a financial company.','Led a 7-member QA team at Stockbit through weekly releases and owned every go/no-go call, with ~89% DDP.','Automated ~90% of API contracts in Ruby and ran load tests and OTP brute-force testing.','Coordinated digital banking initiatives at KB Bukopin and supported product research at CXO – CT Corp.'],resume:'1-minute resume',
      download:'Download CV · PDF',contact:'Let’s talk',preview:'Read the full CV',back:'Back to highlights',close:'Back to the district',
      finish:'DISTRICT EXPLORER',finishTitle:'Every great product starts with people.',finishBody:'You’ve explored the experience, met the people, and helped bring this district to life. Thank you for getting to know Affan. The next chapter could be one we build together.',missions:'missions completed',stories:'stories discovered',continue:'Keep exploring',cv:'View Affan’s CV',fin:{badge:'ALL GREEN · v5.0.0 LIVE IN PRODUCTION',title:'You shipped v5.0.0 to production in {time}.',body:'Not one bug reached users. That’s my job every week. I’m Affan: 5 years in Software Quality Assurance at financial companies, an MBA with a 4.00 GPA, and a QA function I’m building from scratch, where AI agents, Playwright and Appium automation, and documentation work as one, just like you saw.',bugs:'bugs caught in dev',time:'dev to production',green:'regression green',cv:'View Affan’s CV',talk:'Talk to Affan',again:'Play again',keep:'Look around'}},
    id:{open:'TERBUKA UNTUK PELUANG KARIER',title:'Siap berkarya bersama tim Anda.',intro:'Affan Hasby · QA Lead · Senior QA Engineer · Fintech',
      body:'Saya membantu aplikasi trading saham rilis dengan aman. Saya memimpin tim QA, memegang release decision, dan membangun test automation dari nol. Latar Computer Science dan MBA membantu saya menghubungkan kualitas dengan kebutuhan bisnis.',
      coverage:'test coverage',mba:'MBA · IPK 4,00/4,00',
      proof:'Pengalaman yang bisa saya bawa ke tim Anda',items:['Membangun QA function, tim 6 orang, serta automation web dan Android dari nol sebagai QA Lead di sebuah perusahaan keuangan.','Memimpin 7 orang tim QA di Stockbit dengan weekly release dan memegang setiap keputusan go/no-go, dengan DDP sekitar 89%.','Automation ~90% API contract dengan Ruby, serta load test dan brute-force testing pada OTP.','Mengoordinasikan project digital banking di KB Bukopin dan mendukung riset produk di CXO – CT Corp.'],resume:'Resume (English)',
      download:'Unduh CV · PDF',contact:'Mari berdiskusi',preview:'Baca CV lengkap',back:'Kembali ke ringkasan',close:'Kembali ke kawasan',
      finish:'SEMUA MISI SELESAI',finishTitle:'Satu kawasan ikut merayakan!',finishBody:'Terima kasih sudah mengenal Affan lebih dekat. Nikmati perayaannya, atau lanjut jalan-jalan!',missions:'misi selesai',stories:'cerita ditemukan',continue:'Lanjut menjelajah',cv:'Lihat CV Affan',fin:{badge:'SEMUA HIJAU · v5.0.0 LIVE DI PRODUCTION',title:'Kamu merilis v5.0.0 ke production dalam {time}.',body:'Tidak ada satu bug pun yang sampai ke pengguna. Itu pekerjaanku setiap minggu. Aku Affan: 5 tahun di Software Quality Assurance perusahaan keuangan, MBA dengan IPK 4.00, dan sedang membangun fungsi QA dari nol, tempat AI agent, automation Playwright dan Appium, serta dokumentasi bekerja jadi satu, persis seperti yang kamu lihat.',bugs:'bug ketangkap di dev',time:'dev ke production',green:'regression hijau',cv:'Lihat CV Affan',talk:'Ngobrol dengan Affan',again:'Main lagi',keep:'Lihat-lihat kota'}}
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
      <div class="career-actions"><a class="experience-primary" href="assets/Affan-Hasby-CV.pdf" download="Muhhamad_Affan_Hasby_CV.pdf">↓ ${c.download}</a><a class="experience-secondary" href="resume.html">${c.resume} ↗︎</a><button class="experience-secondary career-contact">${c.contact} ↗︎</button></div>
      <p class="career-note">Financial company · Stockbit · KB Bukopin · CXO – CT Corp · Telkom University</p></div>
      <div class="career-document"><button class="document-toggle">${c.preview} ↗︎</button><div class="cv-paper"><img src="assets/Affan-Hasby-CV.png" alt="Affan Hasby — Curriculum Vitae" width="1273" height="1800"></div></div>`,callback);
    el.querySelector('.document-toggle').addEventListener('click',()=>{
      const reading=el.classList.toggle('reading-cv');el.querySelector('.document-toggle').textContent=reading?c.back:c.preview;
    });
    el.querySelector('.career-contact').addEventListener('click',()=>{close();window.openCrispChat?.();});
  }
  // End of the mission: the test report doubles as Affan's summary.
  function finale(stats,onCV,callback){
    const c=t().fin;const el=shell('celebration-view finale-view',c.title,`
      <div class="passport-stamp" aria-hidden="true">✓</div><div class="opportunity-badge">${c.badge}</div>
      <h2 id="experience-title">${c.title.replace('{time}',stats.time)}</h2><p class="career-intro">${c.body}</p>
      <div class="passport-counts"><span><b>${stats.bugs}/${stats.bugs}</b>${c.bugs}</span><span><b>${stats.time}</b>${c.time}</span><span><b>100%</b>${c.green}</span></div>
      <div class="career-actions"><button class="experience-primary final-cv">${c.cv} ↗︎</button><button class="experience-secondary final-talk">${c.talk} ↗︎</button></div>
      <div class="career-actions minor"><button class="experience-link final-again">↻ ${c.again}</button><button class="experience-link final-continue">${c.keep}</button></div>`,callback);
    el.querySelector('.final-continue').addEventListener('click',()=>close());
    el.querySelector('.final-again').addEventListener('click',()=>location.reload());
    el.querySelector('.final-talk').addEventListener('click',()=>{close();window.openCrispChat?.();});
    el.querySelector('.final-cv').addEventListener('click',()=>{close(false);onCV();});
  }
  window.QuestExperience={openCV,finale,close};
})();
