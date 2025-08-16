import React, { useMemo, useState } from "react";

// --- Minimal in-file i18n (10 languages). Add/edit strings below. ---
const LANGS = [
  { id: "ar", label: "العربية" },
  { id: "en", label: "English" },
  { id: "fr", label: "Français" },
  { id: "es", label: "Español" },
  { id: "de", label: "Deutsch" },
  { id: "it", label: "Italiano" },
  { id: "zh", label: "中文" },
  { id: "ja", label: "日本語" },
  { id: "hi", label: "हिंदी" },
  { id: "ru", label: "Русский" },
  { id: "pt", label: "Português" },
];

const dict = {
  en: {
    brand: "UWC Bridge",
    tagline: "Student Peer Support & Cultural Exchange",
    subTag: "A student-led initiative fostering a harmonious student community and peer support within UWC schools.",
    nav: {
      home: "Home",
      about: "About",
      activities: "Activities",
      team: "Team",
      resources: "Resources",
      events: "Events",
      podcast: "Podcast",
      contact: "Contact",
    },
    cards: {
      c1t: "Virtual Cultural Exchange Lab",
      c1d: "Interactive online showcases and meetups.",
      c2t: "Conflict-to-Connection Workshops",
      c2d: "Role-play and activities to transform conflicts into collaboration.",
      c3t: '"Culture in Action" Missions',
      c3d: "Weekly challenges mixing traditions and experiences.",
      go: "Learn more",
    },
    about: {
      h: "About the Club",
      p1: "Our club helps students quickly build harmony and trust.",
      p2: "A student-run peer-support team will be guided at first by UWC specialists to learn foundations of psychological first aid and responsible listening.",
      p3: "The heart of the project is students helping students—sharing knowledge, easing pressure, and creating a positive environment for everyone.",
    },
    activities: {
      h: "Activities",
      a1: "Environmental projects that benefit campus and community.",
      a2: "Volunteer-led mini-lessons where students teach their specialties.",
      a3: "A buddy group to support new students whose English is still developing.",
    },
    team: { h: "Our Team", k: "Karim Raafat", m: "Mostafa Mahmoud" },
    resources: {
      h: "Resources",
      r1: "Mini-courses for the Peer Support team (intro to mental health support).",
      r2: "Scientific papers and articles by our members.",
      r3: "Useful links about environment and education.",
    },
    events: {
      h: "Events Calendar",
      when: "Date",
      what: "Event",
      where: "Location",
      type: "Type",
    },
    podcast: {
      h: "Student Podcast",
      p: "Students share their stories, goals for UWC and beyond, and life on campus. Episodes can be audio or video—your choice!",
    },
    contact: {
      h: "Contact",
      fb: "Facebook",
      email: "Email (optional)",
      name: "Karim Raafat El-Shershaby",
    },
    footer: "© "+new Date().getFullYear()+" UWC Bridge. All rights reserved.",
  },
  ar: {
    brand: "UWC Bridge",
    tagline: "دعم الأقران وتبادل ثقافي بين الطلاب",
    subTag: "مبادرة يقودها الطلاب لبناء تناغم سريع ودعم متبادل داخل مدارس UWC.",
    nav: {
      home: "الرئيسية",
      about: "عن النادي",
      activities: "الأنشطة",
      team: "الفريق",
      resources: "الموارد",
      events: "الفعاليات",
      podcast: "البودكاست",
      contact: "اتصل بنا",
    },
    cards: {
      c1t: "مختبر التبادل الثقافي الافتراضي",
      c1d: "عروض وأنشطة تفاعلية واجتماعات عبر الإنترنت.",
      c2t: "ورش تحويل الخلاف إلى تعاون",
      c2d: "تمثيل أدوار وأنشطة تجعل الخلاف تعاونًا.",
      c3t: "ثقافة على أرض الواقع",
      c3d: "تحديات أسبوعية تمزج العادات بالتجارب.",
      go: "المزيد",
    },
    about: {
      h: "عن النادي",
      p1: "هدفنا خلق تناغم وثقة بين الطلاب بسرعة.",
      p2: "فريق دعم نفسي طلابي يتلقى إرشادًا في البداية من متخصصين داخل UWC لتعلّم أسس الإسعاف النفسي والاستماع المسؤول.",
      p3: "قلب الفكرة: الطلاب يساعدون بعضهم—مشاركة المعرفة، تخفيف الضغوط، وصناعة بيئة إيجابية للجميع.",
    },
    activities: {
      h: "الأنشطة",
      a1: "مشروعات تخدم البيئة داخل المدرسة والمجتمع.",
      a2: "دروس قصيرة تطوعية يشرح فيها الطلاب ما يتقنونه.",
      a3: "مجموعة لمساندة الطلاب الجدد ممن لا تزال لغتهم الإنجليزية في طور التطوير.",
    },
    team: { h: "الفريق", k: "كريم رأفت", m: "مصطفى محمود" },
    resources: {
      h: "الموارد",
      r1: "كورسات صغيرة لفريق الدعم النفسي (مبادئ الدعم النفسي).",
      r2: "أبحاث ومقالات علمية لأعضاء النادي.",
      r3: "روابط مفيدة عن البيئة والتعليم.",
    },
    events: { h: "جدول الفعاليات", when: "التاريخ", what: "الفعالية", where: "المكان", type: "النوع" },
    podcast: {
      h: "البودكاست الطلابي",
      p: "طلاب يحكون قصتهم وأهدافهم داخل UWC وبعده، والتجربة اليومية في الحرم. الحلقات صوت أو فيديو حسب رغبة الطالب.",
    },
    contact: { h: "اتصل بنا", fb: "فيسبوك", email: "الإيميل (اختياري)", name: "كريم رافت الشرشابي" },
    footer: "© "+new Date().getFullYear()+" UWC Bridge. جميع الحقوق محفوظة.",
  },
};

// Fallback: other languages reuse English if not fully translated
["fr","es","de","it","zh","ja","hi","ru","pt"].forEach(l=>{dict[l]=dict[l]||{...dict.en}});

function useT(lang){
  return useMemo(()=>{
    const pack = dict[lang] || dict.en;
    return (path)=> path.split('.').reduce((o,k)=> (o||{})[k], pack) || '';
  },[lang]);
}

const menu = [
  { id: "home", icon: HomeIcon },
  { id: "about", icon: InfoIcon },
  { id: "activities", icon: ActivityIcon },
  { id: "team", icon: UsersIcon },
  { id: "resources", icon: BookIcon },
  { id: "events", icon: CalendarIcon },
  { id: "podcast", icon: MicIcon },
  { id: "contact", icon: ContactIcon },
];

// --- Icons (inline SVG, no external libs) ---
function HomeIcon(props){return (<svg viewBox="0 0 24 24" fill="currentColor" className={"w-5 h-5 "+(props.className||'')}> <path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-10.5z"/> </svg>);}
function InfoIcon(props){return (<svg viewBox="0 0 24 24" fill="currentColor" className={"w-5 h-5 "+(props.className||'')}> <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/> </svg>);}
function ActivityIcon(props){return (<svg viewBox="0 0 24 24" fill="currentColor" className={"w-5 h-5 "+(props.className||'')}> <path d="M3 12h3l2-5 4 10 2-5h5" stroke="currentColor" strokeWidth="2" fill="none"/> </svg>);}
function UsersIcon(props){return (<svg viewBox="0 0 24 24" fill="currentColor" className={"w-5 h-5 "+(props.className||'')}> <path d="M16 11a4 4 0 1 0-8 0 4 4 0 0 0 8 0zm-10 9a6 6 0 1 1 12 0v1H6v-1z"/> </svg>);}
function BookIcon(props){return (<svg viewBox="0 0 24 24" fill="currentColor" className={"w-5 h-5 "+(props.className||'')}> <path d="M4 3h12a3 3 0 0 1 3 3v14H6a2 2 0 0 0-2 2V3z"/> </svg>);}
function CalendarIcon(props){return (<svg viewBox="0 0 24 24" fill="currentColor" className={"w-5 h-5 "+(props.className||'')}> <path d="M7 2h2v3H7V2zm8 0h2v3h-2V2zM4 7h16v15a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7zm2 4h4v4H6v-4z"/> </svg>);}
function MicIcon(props){return (<svg viewBox="0 0 24 24" fill="currentColor" className={"w-5 h-5 "+(props.className||'')}> <path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3zm-7-3h2a5 5 0 0 0 10 0h2a7 7 0 0 1-6 6.92V20h3v2H8v-2h3v-2.08A7 7 0 0 1 5 11z"/> </svg>);}
function ContactIcon(props){return (<svg viewBox="0 0 24 24" fill="currentColor" className={"w-5 h-5 "+(props.className||'')}> <path d="M2 4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v15l-4-3H4a2 2 0 0 1-2-2V4z"/> </svg>);}

function Badge({children}){
  return <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium">{children}</span>;
}

function StatCard({title,desc,icon:Icon,onClick}){
  return (
    <button onClick={onClick} className="text-left w-full">
      <div className="rounded-2xl bg-white/90 backdrop-blur shadow hover:shadow-lg transition p-5 border">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-amber-100 p-3 text-amber-600"><Icon className="w-6 h-6"/></div>
          <div>
            <h3 className="font-semibold text-slate-900 text-lg">{title}</h3>
            <p className="text-slate-600 text-sm">{desc}</p>
          </div>
        </div>
      </div>
    </button>
  );
}

function Hero({t,goActivities,goTeam,goEvents}){
  const bg = "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=1600&auto=format&fit=crop";
  return (
    <div className="relative overflow-hidden rounded-2xl">
      <img src={bg} alt="Students collaborating" className="h-[330px] w-full object-cover"/>
      <div className="absolute inset-0 bg-slate-900/50"/>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-white text-4xl md:text-5xl font-extrabold drop-shadow">{t("brand")}</h1>
        <p className="mt-3 text-white/95 text-xl md:text-2xl font-semibold">{t("tagline")}</p>
        <p className="mt-2 max-w-3xl text-white/90">{t("subTag")}</p>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-5xl">
          <StatCard title={t("cards.c1t")} desc={t("cards.c1d")} icon={ActivityIcon} onClick={goActivities}/>
          <StatCard title={t("cards.c2t")} desc={t("cards.c2d")} icon={UsersIcon} onClick={goTeam}/>
          <StatCard title={t("cards.c3t")} desc={t("cards.c3d")} icon={CalendarIcon} onClick={goEvents}/>
        </div>
      </div>
    </div>
  );
}

function Section({title,children,action}){
  return (
    <section className="mt-6">
      <div className="flex items-end justify-between mb-3">
        <h2 className="text-xl md:text-2xl font-bold text-slate-900">{title}</h2>
        {action}
      </div>
      <div className="rounded-2xl border bg-white p-5 shadow-sm">{children}</div>
    </section>
  );
}

function Home({t, go}){
  return (
    <div>
      <Hero t={t} goActivities={()=>go("activities")} goTeam={()=>go("team")} goEvents={()=>go("events")}/>
    </div>
  );
}

function About({t}){
  return (
    <div>
      <Section title={t("about.h")}>
        <div className="prose max-w-none">
          <p>{t("about.p1")}</p>
          <p>{t("about.p2")}</p>
          <p>{t("about.p3")}</p>
        </div>
      </Section>
      <Section title={t("cards.c1t")}> 
        <p className="text-slate-700">{t("cards.c1d")}</p>
      </Section>
      <Section title={t("cards.c2t")}>
        <p className="text-slate-700">{t("cards.c2d")}</p>
      </Section>
      <Section title={t("cards.c3t")}>
        <p className="text-slate-700">{t("cards.c3d")}</p>
      </Section>
    </div>
  );
}

function Activities({t}){
  const items = [t("activities.a1"), t("activities.a2"), t("activities.a3")];
  const img = "https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=1600&auto=format&fit=crop";
  return (
    <div>
      <img src={img} alt="Environmental activity" className="rounded-2xl h-56 w-full object-cover mb-4"/>
      <Section title={t("activities.h")}>
        <ul className="list-disc pl-6 space-y-2 text-slate-700">
          {items.map((x,i)=> <li key={i}>{x}</li>)}
        </ul>
      </Section>
    </div>
  );
}

function Team({t}){
  const people = [
    {name: t("team.k"), role: "Student Lead"},
    {name: t("team.m"), role: "Student Lead"},
  ];
  const img = "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1600&auto=format&fit=crop";
  return (
    <div>
      <img src={img} alt="Teamwork" className="rounded-2xl h-56 w-full object-cover mb-4"/>
      <Section title={t("team.h")}>
        <div className="grid sm:grid-cols-2 gap-4">
          {people.map(p=> (
            <div key={p.name} className="flex items-center gap-4 p-4 rounded-2xl border bg-white shadow-sm">
              <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center font-bold">{p.name.split(' ').map(w=>w[0]).slice(0,2).join('')}</div>
              <div>
                <div className="font-semibold text-slate-900">{p.name}</div>
                <div className="text-sm text-slate-600">{p.role}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}

function Resources({t}){
  const items = [
    {title: t("resources.r1"), href: "#"},
    {title: t("resources.r2"), href: "#"},
    {title: t("resources.r3"), href: "#"},
    {title: "Student Podcast page", href: "#podcast"},
  ];
  const img = "https://images.unsplash.com/photo-1516387938699-a93567ec168e?q=80&w=1600&auto=format&fit=crop";
  return (
    <div>
      <img src={img} alt="Resources" className="rounded-2xl h-56 w-full object-cover mb-4"/>
      <Section title={t("resources.h")}>
        <ul className="space-y-3">
          {items.map((x,i)=> (
            <li key={i} className="flex items-center justify-between p-3 rounded-xl border bg-white">
              <span className="text-slate-800">{x.title}</span>
              <a className="text-emerald-700 hover:underline" href={x.href} onClick={(e)=>x.href==="#podcast"&&e.preventDefault()}>Open</a>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}

function Events({t}){
  const rows = [
    {date: "2025-09-10", what: "Cultural Exchange Lab #1", where: "Hall A", type: "Workshop"},
    {date: "2025-09-18", what: "Green Campus Cleanup", where: "North Garden", type: "Activity"},
    {date: "2025-10-02", what: "Buddy Mix & Meet", where: "Library", type: "Meetup"},
  ];
  const img = "https://images.unsplash.com/photo-1544006659-f0b21884ce1d?q=80&w=1600&auto=format&fit=crop";
  return (
    <div>
      <img src={img} alt="Events" className="rounded-2xl h-56 w-full object-cover mb-4"/>
      <Section title={t("events.h")}>
        <div className="overflow-auto">
          <table className="min-w-[600px] w-full text-sm">
            <thead>
              <tr className="text-left bg-slate-50">
                <th className="py-2 px-3 border-b">{t("events.when")}</th>
                <th className="py-2 px-3 border-b">{t("events.what")}</th>
                <th className="py-2 px-3 border-b">{t("events.where")}</th>
                <th className="py-2 px-3 border-b">{t("events.type")}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r,i)=> (
                <tr key={i} className="odd:bg-white even:bg-slate-50/60">
                  <td className="py-2 px-3 border-b whitespace-nowrap">{r.date}</td>
                  <td className="py-2 px-3 border-b">{r.what}</td>
                  <td className="py-2 px-3 border-b">{r.where}</td>
                  <td className="py-2 px-3 border-b">{r.type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </div>
  );
}

function Podcast({t}){
  const img = "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1600&auto=format&fit=crop";
  const episodes = [
    {title: "My path to UWC", student: "Student A", type: "audio", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"},
    {title: "Life on campus", student: "Student B", type: "audio", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"},
    {title: "Goals after UWC", student: "Student C", type: "video", src: "https://www.w3schools.com/html/mov_bbb.mp4"},
  ];
  return (
    <div>
      <img src={img} alt="Podcast" className="rounded-2xl h-56 w-full object-cover mb-4"/>
      <Section title={t("podcast.h")}> 
        <p className="text-slate-700 mb-4">{t("podcast.p")}</p>
        <div className="space-y-4">
          {episodes.map((e,i)=> (
            <div key={i} className="p-4 border rounded-2xl bg-white">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <div className="font-semibold text-slate-900">{e.title}</div>
                  <div className="text-sm text-slate-600">{e.student}</div>
                </div>
                <Badge>{e.type.toUpperCase()}</Badge>
              </div>
              {e.type==="audio"? (
                <audio controls className="w-full"> <source src={e.src} type="audio/mpeg"/>Your browser does not support the audio element.</audio>
              ) : (
                <video controls className="w-full rounded-xl"> <source src={e.src} type="video/mp4"/>Your browser does not support the video tag.</video>
              )}
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}

function Contact({t}){
  const img = "https://images.unsplash.com/photo-1529336953121-4a1121188589?q=80&w=1600&auto=format&fit=crop";
  return (
    <div>
      <img src={img} alt="Contact" className="rounded-2xl h-56 w-full object-cover mb-4"/>
      <Section title={t("contact.h")}>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl border bg-white">
            <div className="text-xs uppercase text-slate-500 mb-1">{t("contact.fb")}</div>
            <div className="font-semibold">{t("contact.name")}</div>
          </div>
          <div className="p-4 rounded-xl border bg-white">
            <div className="text-xs uppercase text-slate-500 mb-1">{t("contact.email")}</div>
            <div className="text-slate-600">uwcbridge.club@gmail.com</div>
          </div>
        </div>
      </Section>
    </div>
  );
}

export default function App(){
  const [lang,setLang] = useState("ar");
  const [route,setRoute] = useState("home");
  const t = useT(lang);

  const go = (r)=> setRoute(r);

  const NavItem = ({id, icon:Icon}) => (
    <button onClick={()=>go(id)} className={`group w-full flex items-center gap-3 px-3 py-2 rounded-xl transition ${route===id? 'bg-emerald-600 text-white shadow' : 'text-slate-200 hover:bg-white/10'}`}>
      <Icon/>
      <span className="font-medium">{t(`nav.${id}`)}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-slate-900 text-white min-h-screen p-4 hidden md:flex flex-col sticky top-0">
          <div className="flex items-center gap-3 px-2">
            <div className="w-9 h-9 rounded-full bg-white text-slate-900 flex items-center justify-center font-bold">UB</div>
            <div>
              <div className="text-lg font-bold">{t("brand")}</div>
              <div className="text-xs text-slate-300">Bridge • UWC</div>
            </div>
          </div>
          <nav className="mt-6 space-y-1">
            {menu.map(m=> <NavItem key={m.id} id={m.id} icon={m.icon}/>) }
          </nav>
          <div className="mt-auto pt-4">
            <div className="text-xs text-slate-400 mb-1">Language</div>
            <select value={lang} onChange={(e)=>setLang(e.target.value)} className="w-full bg-white/10 border border-white/20 rounded-lg px-2 py-2 text-sm focus:outline-none">
              {LANGS.map(l=> <option key={l.id} value={l.id}>{l.label}</option>)}
            </select>
            <div className="text-[10px] text-slate-500 mt-4">{t("footer")}</div>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 p-4 md:p-6 max-w-6xl mx-auto">
          {/* Mobile top bar */}
          <div className="md:hidden mb-4">
            <div className="flex items-center justify-between bg-slate-900 text-white rounded-2xl p-3">
              <div className="font-semibold">{t("brand")}</div>
              <div className="flex items-center gap-2">
                <select value={lang} onChange={(e)=>setLang(e.target.value)} className="bg-white/10 border border-white/20 rounded-lg px-2 py-1 text-sm focus:outline-none">
                  {LANGS.map(l=> <option key={l.id} value={l.id}>{l.label}</option>)}
                </select>
                <button onClick={()=>document.getElementById('mobileNav').classList.toggle('hidden')} className="px-2 py-1 rounded bg-white/10">☰</button>
              </div>
            </div>
            <div id="mobileNav" className="mt-2 hidden">
              <div className="grid grid-cols-2 gap-2">
                {menu.map(m=> (
                  <button key={m.id} onClick={()=>{setRoute(m.id); document.getElementById('mobileNav').classList.add('hidden');}} className={`px-3 py-2 rounded-xl ${route===m.id? 'bg-emerald-600 text-white' : 'bg-white'}`}>{t(`nav.${m.id}`)}</button>
                ))}
              </div>
            </div>
          </div>

          {route === "home" && <Home t={t} go={go}/>} 
          {route === "about" && <About t={t}/>} 
          {route === "activities" && <Activities t={t}/>} 
          {route === "team" && <Team t={t}/>} 
          {route === "resources" && <Resources t={t}/>} 
          {route === "events" && <Events t={t}/>} 
          {route === "podcast" && <Podcast t={t}/>} 
          {route === "contact" && <Contact t={t}/>} 
        </main>
      </div>
    </div>
  );
}
