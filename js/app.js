(() => {
  "use strict";
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const STORAGE_KEY = "firmanhihu_local_content_v1";
  const THEME_KEY = "firmanhihu_theme";
  const LANG_KEY = "firmanhihu_language";
  const ADMIN_PIN = "0909"; // CHANGE THIS before publishing. This is a local-only convenience lock, NOT secure authentication.
  const clone = obj => JSON.parse(JSON.stringify(obj));
  let data = loadData();
  let activeTab = "profile";
  let draft = clone(data);
  let language = localStorage.getItem(LANG_KEY) || "id";
  const translations = {
    id:{heroStatus:"SISTEM ONLINE · SELAMAT DATANG",heroHello:"HALO, DUNIA. SAYA",explore:"Jelajahi Proyek",contactMe:"Hubungi Saya",locationLabel:"BERLOKASI DI",modeLabel:"MODE",aboutTitle:'Tentang <span class="accent">Saya.</span>',aboutNote:"Sedikit perkenalan di balik layar.",skillsTitle:'Keahlian <span class="accent">Saya.</span>',skillsNote:"Teknologi dan bidang yang sedang saya pelajari.",projectsTitle:'Proyek <span class="accent">Pilihan.</span>',projectsNote:"Kumpulan eksperimen dan karya kreatif.",contactTitle:'Mari buat<br><span class="accent">sesuatu yang bermakna.</span>',contactText:"Punya ide, proyek, atau sekadar ingin menyapa? Temukan saya melalui kanal berikut."},
    en:{heroStatus:"SYSTEM ONLINE · WELCOME TO MY SPACE",heroHello:"HELLO, WORLD. I'M",explore:"Explore Projects",contactMe:"Contact Me",locationLabel:"BASED IN",modeLabel:"MODE",aboutTitle:'About <span class="accent">Me.</span>',aboutNote:"A little introduction behind the screen.",skillsTitle:'My <span class="accent">Skills.</span>',skillsNote:"Tools and topics I'm exploring.",projectsTitle:'Featured <span class="accent">Projects.</span>',projectsNote:"A collection of experiments and creations.",contactTitle:"Let's build<br><span class=\"accent\">something meaningful.</span>",contactText:"Have an idea, a project, or just want to say hello? Find me through these channels."}
  };
  function loadData(){try{const saved=localStorage.getItem(STORAGE_KEY);return saved?mergeDefaults(JSON.parse(saved)):clone(window.SITE_DEFAULTS)}catch(e){return clone(window.SITE_DEFAULTS)}}
  function mergeDefaults(saved){const base=clone(window.SITE_DEFAULTS);return {...base,...saved,profile:{...base.profile,...(saved.profile||{})},skills:Array.isArray(saved.skills)?saved.skills:base.skills,projects:Array.isArray(saved.projects)?saved.projects:base.projects,journey:Array.isArray(saved.journey)?saved.journey:base.journey,socials:Array.isArray(saved.socials)?saved.socials:base.socials}}
  function saveData(){localStorage.setItem(STORAGE_KEY,JSON.stringify(data));renderAll();toast("Changes saved in this browser.");}
  function safeText(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
  function safeUrl(url){try{const u=new URL(url,location.href);return ["http:","https:","mailto:"].includes(u.protocol)?u.href:"#"}catch{return "#"}}
  function renderAll(){
    const p=data.profile;
    $("#heroName").innerHTML=`${safeText(p.name||"FIRMAN").toUpperCase()}<span class="accent">HIHU</span><span class="cursor">_</span>`;
    $("#heroDescription").textContent=p.description;
    $("#aboutHeadline").innerHTML=safeText(p.aboutHeadline).replace(/\\n|\n/g,"<br>");
    $("#aboutText").textContent=p.about;
    $("#profileLocation").textContent=(p.location||"INDONESIA").toUpperCase();
    $("#infoName").textContent=p.name;$("#infoLocation").textContent=p.location;$("#infoInterest").textContent=p.interest;$("#infoFocus").textContent=p.focus;
    $("#skillsGrid").innerHTML=data.skills.length?data.skills.map(s=>`<article class="skill-card reveal visible"><div class="skill-icon">${safeText(s.icon)}</div><h3>${safeText(s.name)}</h3><p>${safeText(s.description)}</p><div class="skill-level"><span style="width:${Math.max(0,Math.min(100,Number(s.level)||0))}%"></span></div></article>`).join(""):'<div class="empty-state">NO SKILLS ADDED YET.</div>';
    renderProjects("all");
    $("#timelineList").innerHTML=data.journey.map(j=>`<article class="timeline-item"><small>${safeText(j.year)}</small><h3>${safeText(j.title)}</h3><p>${safeText(j.description)}</p></article>`).join("")||'<div class="empty-state">JOURNEY WILL BE ADDED SOON.</div>';
    $("#socialLinks").innerHTML=data.socials.map(s=>`<a class="social-link" href="${safeText(safeUrl(s.url))}" target="_blank" rel="noopener noreferrer">${safeText(s.name)} ↗</a>`).join("");
    applyLanguage();
  }
  function renderProjects(filter){const items=data.projects.filter(p=>filter==="all"||p.category===filter);$("#projectsGrid").innerHTML=items.length?items.map(p=>`<article class="project-card"><div class="project-art"><span>${safeText(p.symbol||"◇")}</span></div><div class="project-body"><span class="project-category">${safeText(p.category||"OTHER").toUpperCase()}</span><h3>${safeText(p.title)}</h3><p>${safeText(p.description)}</p><a class="project-link" href="${safeText(safeUrl(p.url||"#"))}" target="_blank" rel="noopener noreferrer">VIEW PROJECT ↗</a></div></article>`).join(""):'<div class="empty-state">NO PROJECTS IN THIS CATEGORY YET.</div>'}
  function applyLanguage(){const dict=translations[language]||translations.id;$$("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(dict[key])el.innerHTML=dict[key]});$("#languageToggle").textContent=language==="id"?"ID / EN":"EN / ID";document.documentElement.lang=language}
  $("#languageToggle").addEventListener("click",()=>{language=language==="id"?"en":"id";localStorage.setItem(LANG_KEY,language);applyLanguage()});
  $("#themeToggle").addEventListener("click",()=>{document.body.classList.toggle("light");localStorage.setItem(THEME_KEY,document.body.classList.contains("light")?"light":"dark")});
  if(localStorage.getItem(THEME_KEY)==="light")document.body.classList.add("light");
  $("#yearNow").textContent=new Date().getFullYear();
  $("#menuToggle").addEventListener("click",()=>$("#mobileNav").classList.toggle("open"));
  $$("#mobileNav a").forEach(a=>a.addEventListener("click",()=>$("#mobileNav").classList.remove("open")));
  $("#projectFilters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;$$(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProjects(b.dataset.filter)});
  const roles=["Creative Mind","Digital Explorer","Always Learning","Future Builder"];let ri=0,ci=0,deleting=false;
  function typeLoop(){const word=roles[ri];$("#typedRole").textContent=word.slice(0,ci);if(!deleting){ci++;if(ci>word.length){deleting=true;setTimeout(typeLoop,1100);return}}else{ci--;if(ci<0){deleting=false;ri=(ri+1)%roles.length}}setTimeout(typeLoop,deleting?55:95)}typeLoop();
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.12});
  $$(".reveal").forEach(el=>observer.observe(el));
  const sections=$$("main section[id]");window.addEventListener("scroll",()=>{let current="home";sections.forEach(s=>{if(scrollY>=s.offsetTop-150)current=s.id});$$(".desktop-nav a").forEach(a=>a.classList.toggle("active",a.dataset.nav===current))},{passive:true});
  function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2400)}
  // Interactive terminal
  function terminalLine(html){const p=document.createElement("p");p.innerHTML=html;$("#terminalOutput").appendChild(p);$("#terminalOutput").scrollTop=$("#terminalOutput").scrollHeight}
  function runCommand(raw){const cmd=raw.trim().toLowerCase();if(!cmd)return;terminalLine(`<span class="terminal-green">visitor@firmanhihu:~$</span> ${safeText(raw)}`);const commands={
    help:"Available: <span class='terminal-green'>help</span>, <span class='terminal-green'>about</span>, <span class='terminal-green'>skills</span>, <span class='terminal-green'>projects</span>, <span class='terminal-green'>contact</span>, <span class='terminal-green'>date</span>, <span class='terminal-green'>clear</span>.",
    about:`I'm ${safeText(data.profile.name)}. ${safeText(data.profile.about)}`,
    skills:data.skills.map(s=>safeText(s.name)).join(" · ")||"No skills listed.",
    projects:data.projects.map(p=>safeText(p.title)).join(" · ")||"No projects listed.",
    contact:data.profile.email?`Contact: <span class="terminal-green">${safeText(data.profile.email)}</span>`:"Contact information is not configured.",
    date:new Date().toLocaleString()
  };if(cmd==="clear"){$("#terminalOutput").innerHTML="";return}terminalLine(commands[cmd]||`Command not found: ${safeText(cmd)}. Type <span class="terminal-green">help</span>.`)}
  $("#terminalForm").addEventListener("submit",e=>{e.preventDefault();runCommand($("#terminalInput").value);$("#terminalInput").value=""});
  $("#clearTerminal").addEventListener("click",()=>$("#terminalOutput").innerHTML="<p class='terminal-muted'>Terminal cleared.</p>");
  // Local admin dashboard
  const overlay=$("#adminOverlay");
  function openAdmin(){overlay.classList.add("open");overlay.setAttribute("aria-hidden","false");$("#adminPin").focus()}
  function closeAdmin(){overlay.classList.remove("open");overlay.setAttribute("aria-hidden","true")}
  $("#adminLaunch").addEventListener("click",openAdmin);$("#closeAdmin").addEventListener("click",closeAdmin);
  overlay.addEventListener("click",e=>{if(e.target===overlay)closeAdmin()});
  $("#loginAdmin").addEventListener("click",()=>{if($("#adminPin").value===ADMIN_PIN){$("#adminLogin").classList.add("hidden");$("#adminDashboard").classList.remove("hidden");draft=clone(data);renderAdminTab()}else{$("#adminError").textContent="PIN tidak sesuai. Coba lagi."}});
  $("#adminPin").addEventListener("keydown",e=>{if(e.key==="Enter")$("#loginAdmin").click()});
  $("#logoutAdmin").addEventListener("click",()=>{$("#adminDashboard").classList.add("hidden");$("#adminLogin").classList.remove("hidden");$("#adminPin").value="";closeAdmin()});
  $$(".admin-tab").forEach(b=>b.addEventListener("click",()=>{activeTab=b.dataset.tab;$$(".admin-tab").forEach(x=>x.classList.toggle("active",x===b));renderAdminTab()}));
  function field(label,key,value,full=false,area=false){return `<div class="admin-field ${full?"full":""}"><label>${label}</label>${area?`<textarea data-key="${key}">${safeText(value)}</textarea>`:`<input data-key="${key}" value="${safeText(value)}">`}</div>`}
  function renderAdminTab(){const c=$("#adminContent");if(activeTab==="profile"){c.innerHTML=field("DISPLAY NAME","profile.name",draft.profile.name)+field("LOCATION","profile.location",draft.profile.location)+field("INTEREST","profile.interest",draft.profile.interest)+field("FOCUS","profile.focus",draft.profile.focus)+field("HERO DESCRIPTION","profile.description",draft.profile.description,true,true)+field("ABOUT HEADLINE (use | for new line)","profile.aboutHeadline",draft.profile.aboutHeadline.replace(/\n/g," | "),true)+field("ABOUT TEXT","profile.about",draft.profile.about,true,true)+field("PUBLIC EMAIL","profile.email",draft.profile.email,true)}else if(activeTab==="projects"){c.innerHTML=`<div class="admin-field full"><label>PROJECTS (one project per line: title | category | description | url | symbol)</label><textarea data-key="projectsText" style="min-height:210px">${draft.projects.map(p=>[p.title,p.category,p.description,p.url,p.symbol||"◇"].join(" | ")).join("\n")}</textarea></div><p class="admin-help">Category: web, design, or other. Use # if you do not have a project link yet.</p>`}else if(activeTab==="skills"){c.innerHTML=`<div class="admin-field full"><label>SKILLS (one per line: icon | name | description | level 0-100)</label><textarea data-key="skillsText" style="min-height:210px">${draft.skills.map(s=>[s.icon,s.name,s.description,s.level].join(" | ")).join("\n")}</textarea></div>`}else{c.innerHTML=field("ADMIN PIN (change in js/app.js)","settings.pin","2468",true)+`<div class="admin-field full"><label>LOCAL STORAGE NOTICE</label><p class="admin-hint">Dashboard ini hanya mengubah data di browser ini. Data tidak otomatis diterbitkan ke semua pengunjung. Untuk konten publik, edit js/data.js lalu upload perubahan ke GitHub.</p></div>`}}
  $("#adminContent").addEventListener("input",e=>{const el=e.target;if(!el.dataset.key)return;const key=el.dataset.key;if(key.startsWith("profile.")){draft.profile[key.split(".")[1]]=el.value.replace(/\s\|\s/g,"\n")}else if(key==="projectsText"){draft.projects=el.value.split("\n").filter(Boolean).map(line=>{const [title,category,description,url,symbol]=line.split("|").map(x=>x.trim());return{title,category,description,url,symbol}})}else if(key==="skillsText"){draft.skills=el.value.split("\n").filter(Boolean).map(line=>{const [icon,name,description,level]=line.split("|").map(x=>x.trim());return{icon,name,description,level:Number(level)||0}})}});
  $("#saveAdmin").addEventListener("click",()=>{data=mergeDefaults(draft);saveData()});
  $("#exportData").addEventListener("click",()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="firmanhihu-content.json";a.click();URL.revokeObjectURL(a.href);toast("JSON exported.")});
  $("#importData").addEventListener("change",async e=>{const f=e.target.files[0];if(!f)return;try{draft=mergeDefaults(JSON.parse(await f.text()));data=draft;saveData();renderAdminTab();toast("JSON imported.")}catch(err){toast("Invalid JSON file.")}e.target.value=""});
  renderAll();
})();
