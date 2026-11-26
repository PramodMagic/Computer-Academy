'use client';

import { useEffect, useMemo, useState } from 'react';
import { Monitor, Mouse, Keyboard, Folder, Globe, FileSpreadsheet, Presentation, ShieldCheck, Code2, Search, ChevronRight, CheckCircle2, Play, Trophy, BookOpen, Menu, X, ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';

type Step = { title: string; detail: string; tip?: string; visual: 'desktop'|'mouse'|'folder'|'browser'|'excel'|'keyboard'|'security'|'word' };
type Lesson = { id: string; title: string; duration: string; level: string; intro: string; steps: Step[]; task: string; quiz: {q:string; options:string[]; answer:number; explain:string} };
type Module = { id:string; title:string; subtitle:string; icon:string; lessons:Lesson[] };

const modules: Module[] = [
 {id:'basics',title:'कंप्यूटर की शुरुआत',subtitle:'बिल्कुल Zero से शुरुआत',icon:'monitor',lessons:[
  {id:'start',title:'कंप्यूटर के मुख्य भाग पहचानें',duration:'10 मिनट',level:'शुरुआती',intro:'कंप्यूटर कई हिस्सों से मिलकर बनता है। पहले इनके नाम और काम समझें।',steps:[
   {title:'Monitor पहचानें',detail:'Monitor वह स्क्रीन है जिस पर कंप्यूटर का काम दिखाई देता है। इसे TV की स्क्रीन की तरह समझें।',visual:'desktop',tip:'Monitor और CPU अलग-अलग हिस्से हो सकते हैं।'},
   {title:'CPU या System Unit पहचानें',detail:'इस बॉक्स के अंदर कंप्यूटर का मुख्य hardware होता है। इसे कंप्यूटर का दिमाग कहा जाता है।',visual:'desktop'},
   {title:'Keyboard और Mouse पहचानें',detail:'Keyboard से अक्षर और नंबर लिखते हैं। Mouse से स्क्रीन पर pointer चलाते और चीजें चुनते हैं।',visual:'keyboard'}
  ],task:'अपने कंप्यूटर में Monitor, System Unit, Keyboard और Mouse को पहचानकर उनके नाम बोलें।',quiz:{q:'कंप्यूटर में टाइप करने के लिए किसका उपयोग होता है?',options:['Monitor','Keyboard','Speaker','Printer'],answer:1,explain:'Keyboard से अक्षर, नंबर और कमांड टाइप किए जाते हैं।'}},
  {id:'power',title:'कंप्यूटर चालू और बंद करना',duration:'8 मिनट',level:'शुरुआती',intro:'कंप्यूटर को सही तरीके से चालू और बंद करना सीखें।',steps:[
   {title:'बिजली और कनेक्शन जाँचें',detail:'Power cable और monitor cable सही लगी होनी चाहिए। Laptop में पर्याप्त battery या charger होना चाहिए।',visual:'desktop'},
   {title:'Power बटन दबाएँ',detail:'System Unit या Laptop पर बने Power चिन्ह (⏻) वाले बटन को एक बार दबाएँ। Windows खुलने तक प्रतीक्षा करें।',visual:'desktop'},
   {title:'Start Menu से Shut down करें',detail:'Windows में Start बटन खोलें, Power विकल्प चुनें और Shut down दबाएँ। काम सेव किए बिना बंद न करें।',visual:'desktop',tip:'सीधे plug निकालकर कंप्यूटर बंद न करें।'}
  ],task:'किसी खाली समय में कंप्यूटर को Start Menu से Shut down करने का अभ्यास करें।',quiz:{q:'Windows बंद करने का सही तरीका क्या है?',options:['सीधे बिजली काटना','Power cable निकालना','Start > Power > Shut down','Monitor बंद करना'],answer:2,explain:'Start Menu के Power विकल्प से Shut down करना सुरक्षित तरीका है।'}},
  {id:'mouse',title:'Mouse चलाना सीखें',duration:'12 मिनट',level:'शुरुआती',intro:'Mouse से pointer चलाना, click, double-click और right-click करना सीखें।',steps:[
   {title:'Mouse को पकड़ें',detail:'हथेली आराम से रखें। Index finger Left Button पर और middle finger Right Button पर रखें।',visual:'mouse'},
   {title:'Single Click करें',detail:'किसी आइकन पर Left Button एक बार दबाएँ। इससे आइटम select होता है।',visual:'mouse'},
   {title:'Double Click करें',detail:'किसी आइकन पर Left Button को जल्दी-जल्दी दो बार दबाएँ। इससे फाइल या ऐप खुलता है।',visual:'mouse'},
   {title:'Right Click करें',detail:'Right Button दबाने पर उस जगह का Context Menu खुलता है। इसमें Copy, Rename और Delete जैसे विकल्प मिलते हैं।',visual:'mouse'}
  ],task:'Desktop पर किसी आइकन को एक बार select करें, फिर double-click करके खोलें और खाली जगह पर right-click करें।',quiz:{q:'किसी फाइल को खोलने के लिए सामान्यतः क्या करते हैं?',options:['Single click','Double click','Right click','Scroll'],answer:1,explain:'Windows Desktop या File Explorer में सामान्यतः double-click से फाइल/फोल्डर खुलता है।'}}
 ]},
 {id:'windows',title:'Windows और File Management',subtitle:'फाइल, फोल्डर और सेटिंग्स',icon:'folder',lessons:[
  {id:'folder',title:'नया Folder बनाना',duration:'10 मिनट',level:'शुरुआती',intro:'अपने दस्तावेज़ व्यवस्थित रखने के लिए Folder बनाना सीखें।',steps:[
   {title:'Desktop की खाली जगह चुनें',detail:'Mouse pointer को Desktop की खाली जगह पर ले जाएँ।',visual:'folder'},
   {title:'Right Click करें',detail:'Mouse का Right Button दबाएँ। एक छोटा menu दिखाई देगा।',visual:'folder'},
   {title:'New और Folder चुनें',detail:'New पर pointer ले जाएँ और फिर Folder पर click करें।',visual:'folder'},
   {title:'नाम लिखें और Enter दबाएँ',detail:'नए Folder का नाम लिखें, जैसे Documents, और Enter दबाएँ।',visual:'folder'}
  ],task:'Desktop पर Practice नाम का नया Folder बनाएँ।',quiz:{q:'नया Folder बनाने के लिए कौन-सा विकल्प चुनते हैं?',options:['Refresh','New > Folder','Sort by','Display settings'],answer:1,explain:'Right click > New > Folder से नया Folder बनता है।'}},
  {id:'copy',title:'Copy, Paste और Rename',duration:'12 मिनट',level:'शुरुआती',intro:'फाइल की कॉपी बनाना, दूसरी जगह रखना और नाम बदलना सीखें।',steps:[
   {title:'फाइल Select करें',detail:'जिस फाइल पर काम करना है उस पर एक बार click करें।',visual:'folder'},
   {title:'Copy करें',detail:'Ctrl + C दबाएँ या Right Click करके Copy चुनें।',visual:'keyboard'},
   {title:'Paste करें',detail:'जहाँ कॉपी रखनी है वह Folder खोलें और Ctrl + V दबाएँ।',visual:'folder'},
   {title:'Rename करें',detail:'फाइल पर Right Click करके Rename चुनें, नया नाम लिखें और Enter दबाएँ।',visual:'folder'}
  ],task:'एक Practice फाइल की कॉपी बनाकर दूसरे Folder में रखें और उसका नाम बदलें।',quiz:{q:'Copy की shortcut key क्या है?',options:['Ctrl + X','Ctrl + C','Ctrl + V','Ctrl + Z'],answer:1,explain:'Ctrl + C कॉपी और Ctrl + V पेस्ट करने के लिए है।'}}
 ]},
 {id:'internet',title:'Internet और Email',subtitle:'वेब ब्राउज़िंग और ईमेल',icon:'globe',lessons:[
  {id:'browser',title:'Chrome में वेबसाइट खोलना',duration:'10 मिनट',level:'शुरुआती',intro:'Browser और Address Bar का उपयोग करके वेबसाइट खोलना सीखें।',steps:[
   {title:'Browser खोलें',detail:'Desktop या Taskbar में Chrome या Edge का आइकन ढूँढकर double-click करें।',visual:'browser'},
   {title:'Address Bar में पता लिखें',detail:'ऊपर Address Bar पर click करें और वेबसाइट का पता लिखें, जैसे www.google.com।',visual:'browser'},
   {title:'Enter दबाएँ',detail:'Enter दबाने पर वेबसाइट खुल जाएगी। किसी विषय को खोजने के लिए Google Search Box में लिखें।',visual:'browser'}
  ],task:'Browser खोलकर Google पर “computer basics in Hindi” खोजें।',quiz:{q:'वेबसाइट का पता कहाँ लिखते हैं?',options:['Taskbar','Address Bar','Recycle Bin','File name'],answer:1,explain:'वेबसाइट का URL Browser की Address Bar में लिखा जाता है।'}},
  {id:'email',title:'Professional Email की शुरुआत',duration:'15 मिनट',level:'शुरुआती',intro:'Email भेजने के मुख्य हिस्से समझें: To, Subject और Message।',steps:[
   {title:'Email account खोलें',detail:'अपने भरोसेमंद email provider की वेबसाइट खोलें और सुरक्षित तरीके से sign in करें।',visual:'browser'},
   {title:'Compose चुनें',detail:'नया संदेश लिखने के लिए Compose या New message पर click करें।',visual:'browser'},
   {title:'To और Subject भरें',detail:'To में प्राप्तकर्ता का email address और Subject में संदेश का छोटा विषय लिखें।',visual:'browser'},
   {title:'Message लिखकर Send करें',detail:'संदेश जाँचें, सही attachment जोड़ें और Send दबाएँ।',visual:'browser',tip:'Password या OTP कभी email में साझा न करें।'}
  ],task:'किसी परिचित को एक छोटा अभ्यास email लिखें। भेजने से पहले To और Subject जाँचें।',quiz:{q:'Email में Subject का काम क्या है?',options:['पासवर्ड बदलना','संदेश का विषय बताना','फाइल delete करना','Internet चालू करना'],answer:1,explain:'Subject प्राप्तकर्ता को email का विषय पहले से बताता है।'}}
 ]},
 {id:'office',title:'MS Office और Office Work',subtitle:'Word, Excel और PowerPoint',icon:'excel',lessons:[
  {id:'word',title:'MS Word में Document बनाना',duration:'15 मिनट',level:'मध्यम',intro:'Document लिखना, format करना और save करना सीखें।',steps:[
   {title:'Word खोलें',detail:'Start Menu में Word खोजें और Blank Document चुनें।',visual:'word'},
   {title:'Text लिखें',detail:'खाली पेज पर click करें और अपना text टाइप करें।',visual:'word'},
   {title:'Text को Format करें',detail:'Text select करके Home tab से Font, Size, Bold और Alignment बदलें।',visual:'word'},
   {title:'Document Save करें',detail:'Ctrl + S दबाएँ, location चुनें, file name लिखें और Save करें।',visual:'word'}
  ],task:'अपना एक पेज का परिचय लिखें, Heading को Bold करें और MyProfile नाम से Save करें।',quiz:{q:'Document Save करने की shortcut key क्या है?',options:['Ctrl + P','Ctrl + S','Ctrl + A','Ctrl + F'],answer:1,explain:'Ctrl + S से वर्तमान document save होता है।'}},
  {id:'excel',title:'Excel की पहली Spreadsheet',duration:'20 मिनट',level:'मध्यम',intro:'Rows, Columns, Cells और Basic Formula समझें।',steps:[
   {title:'Excel खोलें',detail:'Excel में Blank Workbook खोलें।',visual:'excel'},
   {title:'Cell में Data लिखें',detail:'A1 में Name, B1 में Salary लिखें। अगली rows में sample data भरें।',visual:'excel'},
   {title:'Formula लगाएँ',detail:'किसी खाली cell में =SUM(B2:B5) लिखकर Enter दबाएँ।',visual:'excel'},
   {title:'Workbook Save करें',detail:'Ctrl + S दबाएँ और फाइल को उचित नाम से Save करें।',visual:'excel'}
  ],task:'Excel में 4 लोगों के नाम और वेतन लिखें और SUM formula से कुल वेतन निकालें।',quiz:{q:'Excel में Formula किस चिन्ह से शुरू होता है?',options:['#','= ','@','&'],answer:1,explain:'Excel formula बराबर (=) के चिन्ह से शुरू होता है।'}}
 ]},
 {id:'safety',title:'Digital Safety',subtitle:'सुरक्षित और समझदारी से कंप्यूटर चलाएँ',icon:'shield',lessons:[
  {id:'security',title:'Password और Online Safety',duration:'12 मिनट',level:'सभी स्तर',intro:'अपने कंप्यूटर, ईमेल और ऑनलाइन खातों को सुरक्षित रखना सीखें।',steps:[
   {title:'मजबूत Password बनाएँ',detail:'लंबा और अलग password रखें। नाम, जन्मतिथि या 123456 जैसे आसान password न रखें।',visual:'security'},
   {title:'Two-Factor Authentication चालू करें',detail:'जहाँ उपलब्ध हो, अतिरिक्त verification चालू करें। इससे password पता चलने पर भी सुरक्षा बढ़ती है।',visual:'security'},
   {title:'संदिग्ध Link से बचें',detail:'अनजान email, WhatsApp या SMS के link पर click करने से पहले sender और website जाँचें।',visual:'security'},
   {title:'OTP और Password गोपनीय रखें',detail:'कोई भी genuine support व्यक्ति आपका OTP या password नहीं माँगना चाहिए।',visual:'security'}
  ],task:'अपने मुख्य online accounts में Two-Factor Authentication की उपलब्धता जाँचें।',quiz:{q:'OTP किसके साथ साझा करना चाहिए?',options:['किसी के साथ नहीं','अनजान caller','WhatsApp group','Website पर आए pop-up से'],answer:0,explain:'OTP निजी सुरक्षा कोड है। इसे किसी के साथ साझा न करें।'}}
 ]},
 {id:'advanced',title:'Advanced और Professional Skills',subtitle:'आगे की सीखने की राह',icon:'code',lessons:[
  {id:'advanced-excel',title:'Advanced Excel की दिशा',duration:'20 मिनट',level:'उन्नत',intro:'Professional office work के लिए Excel की अगली महत्वपूर्ण skills जानें।',steps:[
   {title:'Tables और Formatting',detail:'Data को Table में बदलें, headings साफ रखें और number formats सही चुनें।',visual:'excel'},
   {title:'Sort और Filter',detail:'बड़े data में records को sort और filter करके जरूरी जानकारी निकालें।',visual:'excel'},
   {title:'IF और Lookup सीखें',detail:'IF, SUMIF, COUNTIF और XLOOKUP जैसे formulas का अभ्यास करें।',visual:'excel'},
   {title:'Pivot Table बनाएँ',detail:'बड़े data का summary report बनाने के लिए Insert > PivotTable का अभ्यास करें।',visual:'excel'}
  ],task:'एक sample sales sheet बनाकर Filter और SUMIF का अभ्यास करें।',quiz:{q:'बड़े data का summary बनाने में कौन-सा feature उपयोगी है?',options:['WordArt','PivotTable','Paint','Recycle Bin'],answer:1,explain:'PivotTable बड़े dataset का सारांश और analysis बनाने में मदद करता है।'}}
 ]}
];

const iconMap: Record<string, any> = {monitor:Monitor,folder:Folder,globe:Globe,excel:FileSpreadsheet,shield:ShieldCheck,code:Code2};
function Visual({type}:{type:Step['visual']}) {
 if(type==='mouse') return <div className="visual mouseVisual"><div className="mouseShape"><span/><i/></div><div className="visualCaption">LEFT CLICK　 •　 RIGHT CLICK　 •　 SCROLL</div></div>;
 if(type==='keyboard') return <div className="visual keyboardVisual"><div className="keyboard">{['Esc','1','2','3','4','5','6','7','8','9','0','Q','W','E','R','T','Y','U','I','O','P','A','S','D','F','G','H','J','K','L','Shift','Z','X','C','V','B','N','M','Enter','Ctrl','Alt','SPACE','Alt'].map((k,i)=><span key={i}>{k}</span>)}</div></div>;
 if(type==='folder') return <div className="visual folderVisual"><div className="fakeWindow"><div className="windowTop"><span/> File Explorer</div><div className="windowBody"><aside>Quick access<br/>Desktop<br/>Documents<br/>Downloads</aside><div className="folderGrid"><div>📁<small>Documents</small></div><div>📁<small>Pictures</small></div><div className="selected">📁<small>Practice</small></div></div></div><div className="hintTag">Right click → New → Folder</div></div></div>;
 if(type==='browser') return <div className="visual browserVisual"><div className="browserBox"><div className="browserDots">● ● ● <span>　🔒 www.google.com</span></div><div className="googleLogo">Google</div><div className="searchFake">Search the web... <b>⌕</b></div><div className="browserHint">Address Bar में website लिखें और Enter दबाएँ</div></div></div>;
 if(type==='excel') return <div className="visual excelVisual"><div className="sheet"><div className="sheetToolbar">File　Home　Insert　Formulas　Data</div><div className="sheetGrid">{[['','A','B','C'],['1','Name','Salary',''],['2','Amit','25000',''],['3','Neha','30000',''],['4','Total','=SUM(B2:B3)','']].map((r,i)=><div className="sheetRow" key={i}>{r.map((c,j)=><span key={j} className={i===0||j===0?'headCell':''}>{c}</span>)}</div>)}</div></div></div>;
 if(type==='security') return <div className="visual securityVisual"><div className="shieldGraphic">✓</div><div><b>Your account security</b><p>Strong password</p><p>Two-step verification</p><p>Never share OTP</p></div></div>;
 if(type==='word') return <div className="visual wordVisual"><div className="docPage"><div className="docRibbon">File　Home　Insert　Layout</div><h3>My Document</h3><div className="docLine wide"/><div className="docLine"/><div className="docLine"/><div className="docLine short"/></div></div>;
 return <div className="visual desktopVisual"><div className="monitorFrame"><div className="screen"><div className="screenIcons">🗑️　📁　🌐<br/>Recycle　Files　Browser</div><div className="screenTask">⊞　 Search　　🌐　 📁</div></div><div className="monitorStand"/></div><div className="desktopSide"><div>🖥️ <b>Monitor</b></div><div>⌨️ <b>Keyboard</b></div><div>🖱️ <b>Mouse</b></div><div>▣ <b>System Unit</b></div></div></div>;
}

export default function Home() {
 const [activeModule,setActiveModule]=useState('basics');
 const [activeLesson,setActiveLesson]=useState('start');
 const [stepIndex,setStepIndex]=useState(0);
 const [completed,setCompleted]=useState<string[]>([]);
 const [query,setQuery]=useState('');
 const [quizChoice,setQuizChoice]=useState<number|null>(null);
 const [showQuiz,setShowQuiz]=useState(false);
 const [sidebarOpen,setSidebarOpen]=useState(false);
 useEffect(()=>{try{const saved=localStorage.getItem('cla-progress');if(saved)setCompleted(JSON.parse(saved));}catch{}},[]);
 useEffect(()=>{try{localStorage.setItem('cla-progress',JSON.stringify(completed));}catch{}},[completed]);
 const allLessons=useMemo(()=>modules.flatMap(m=>m.lessons.map(l=>({...l,moduleId:m.id,moduleTitle:m.title}))),[]);
 const lesson=allLessons.find(l=>l.id===activeLesson) || allLessons[0];
 const module=modules.find(m=>m.id===activeModule) || modules[0];
 const step=lesson.steps[stepIndex];
 const total=allLessons.length, progress=Math.round(completed.length/total*100);
 const filtered=module.lessons.filter(l=>l.title.toLowerCase().includes(query.toLowerCase()));
 function openLesson(id:string){setActiveLesson(id);setStepIndex(0);setShowQuiz(false);setQuizChoice(null);setSidebarOpen(false);}
 function finishLesson(){if(!completed.includes(lesson.id))setCompleted(v=>[...v,lesson.id]);setShowQuiz(true);setQuizChoice(null);}
 function resetProgress(){if(confirm('क्या आप अपनी पूरी learning progress reset करना चाहते हैं?'))setCompleted([]);}
 return <main className="appShell">
  <header className="topbar"><button className="mobileMenu" onClick={()=>setSidebarOpen(!sidebarOpen)}><Menu/></button><div className="brandMark"><Monitor size={22}/></div><div className="brandText"><b>Computer Learning Academy</b><small>ZERO TO PROFESSIONAL</small></div><div className="topRight"><span className="levelPill">हिंदी में सीखें</span><div className="avatar">S</div></div></header>
  <div className="layout">
   <aside className={`sidebar ${sidebarOpen?'show':''}`}><div className="sideTitle">LEARNING PATH</div><div className="progressCard"><div className="progressTop"><span>आपकी Progress</span><b>{progress}%</b></div><div className="progressTrack"><i style={{width:progress+'%'}}/></div><small>{completed.length} / {total} Lessons पूरे</small></div>
    <div className="moduleList">{modules.map(m=>{const I=iconMap[m.icon]||BookOpen;return <div key={m.id}><button className={`moduleButton ${activeModule===m.id?'active':''}`} onClick={()=>{setActiveModule(m.id);openLesson(m.lessons[0].id)}}><I size={18}/><span>{m.title}<small>{m.subtitle}</small></span><ChevronRight size={16}/></button>{activeModule===m.id&&<div className="lessonList">{m.lessons.map((l,i)=><button key={l.id} className={`lessonButton ${activeLesson===l.id?'selected':''}`} onClick={()=>openLesson(l.id)}><span className="lessonDot">{completed.includes(l.id)?<CheckCircle2 size={15}/>:String(i+1).padStart(2,'0')}</span><span>{l.title}</span></button>)}</div>}</div>})}</div>
    <button className="resetButton" onClick={resetProgress}><RotateCcw size={14}/> Progress Reset करें</button>
   </aside>
   <section className="content">
    <div className="welcomeRow"><div><div className="eyebrow">YOUR PERSONAL COMPUTER TRAINER</div><h1>सीखें कंप्यूटर, <span>कदम-दर-कदम।</span></h1><p>हर lesson में तस्वीरें, आसान निर्देश और practical अभ्यास।</p></div><div className="welcomeIcon"><Monitor size={54}/><span>✦</span></div></div>
    <div className="statsRow"><div className="statCard"><BookOpen/><div><b>{total}</b><small>Total Lessons</small></div></div><div className="statCard"><Trophy/><div><b>{completed.length}</b><small>Completed</small></div></div><div className="statCard"><Play/><div><b>{Math.max(total-completed.length,0)}</b><small>Remaining</small></div></div></div>
    <div className="lessonHeader"><div><div className="breadcrumb">Academy　/　{lesson.moduleTitle}　/　Lesson</div><h2>{lesson.title}</h2><p>{lesson.intro}</p></div><div className="lessonMeta"><span>{lesson.level}</span><small>◷ {lesson.duration}</small></div></div>
    <div className="lessonWorkspace">
     <div className="lessonMain">
      {!showQuiz?<><div className="stepTop"><div><span className="stepLabel">STEP {stepIndex+1} OF {lesson.steps.length}</span><h3>{step.title}</h3></div><span className="stepCount">{String(stepIndex+1).padStart(2,'0')} / {String(lesson.steps.length).padStart(2,'0')}</span></div>
       <Visual type={step.visual}/><div className="instruction"><div className="instructionIcon"><BookOpen size={19}/></div><div><b>अब यह करें</b><p>{step.detail}</p>{step.tip&&<div className="tip">💡 टिप: {step.tip}</div>}</div></div>
       <div className="stepProgress"><i style={{width:((stepIndex+1)/lesson.steps.length*100)+'%'}}/></div>
       <div className="stepActions"><button className="secondaryButton" disabled={stepIndex===0} onClick={()=>setStepIndex(v=>Math.max(0,v-1))}><ArrowLeft size={16}/> पिछला Step</button>{stepIndex<lesson.steps.length-1?<button className="primaryButton" onClick={()=>setStepIndex(v=>v+1)}>अगला Step <ArrowRight size={16}/></button>:<button className="primaryButton" onClick={finishLesson}>Lesson पूरा करें <CheckCircle2 size={16}/></button>}</div>
      </>:<div className="quizPanel"><div className="quizBadge"><Trophy/></div><h3>बहुत बढ़िया! अब छोटा Test दें</h3><p>{lesson.task}</p><div className="taskBox"><b>आपका Practical Task</b><span>{lesson.task}</span></div><h4>{lesson.quiz.q}</h4><div className="quizOptions">{lesson.quiz.options.map((o,i)=><button key={i} className={`${quizChoice===i?'chosen':''} ${quizChoice!==null&&i===lesson.quiz.answer?'correct':''}`} onClick={()=>setQuizChoice(i)}>{String.fromCharCode(65+i)}. {o}</button>)}</div>{quizChoice!==null&&<div className={`answerExplain ${quizChoice===lesson.quiz.answer?'good':'bad'}`}>{quizChoice===lesson.quiz.answer?'✓ सही जवाब!':'फिर कोशिश करें।'} {lesson.quiz.explain}</div>}<div className="stepActions"><button className="secondaryButton" onClick={()=>{setShowQuiz(false);setStepIndex(0)}}>Lesson दोबारा देखें</button><button className="primaryButton" onClick={()=>{const idx=allLessons.findIndex(l=>l.id===lesson.id);const next=allLessons[(idx+1)%allLessons.length];setActiveModule(next.moduleId);openLesson(next.id)}}>अगला Lesson <ArrowRight size={16}/></button></div></div>}
     </div>
     <aside className="rightPanel"><div className="panelTitle">LESSON GUIDE</div><div className="guideCard"><div className="guideIcon">🎯</div><b>इस Lesson में सीखेंगे</b><ul>{lesson.steps.map((s,i)=><li key={i}><CheckCircle2 size={14}/>{s.title}</li>)}</ul></div><div className="guideCard practiceCard"><div className="guideIcon">✍️</div><b>Practice ज़रूर करें</b><p>सिर्फ पढ़ने से नहीं, खुद कंप्यूटर पर करके सीखना सबसे अच्छा तरीका है।</p></div><div className="helpCard"><b>याद रखें</b><p>किसी step में परेशानी हो तो उसे दोबारा पढ़ें और धीरे-धीरे अभ्यास करें। जल्दबाजी न करें।</p></div></aside>
    </div>
    <footer>© 2026 Computer Learning Academy <span>आपकी सीखने की यात्रा यहीं से शुरू होती है।</span></footer>
   </section>
  </div>
 </main>
}
