"use client";

import { useMemo, useState } from "react";
import { Activity, BrainCircuit, ClipboardList, FileText, HeartPulse, Home, Users, Dumbbell, BookOpen, Settings, Sparkles, Menu, Plus, ShieldCheck } from "lucide-react";

type Tab = "home" | "patients" | "assessment" | "program" | "reports" | "library" | "research";
const nav: { id: Tab; label: string; icon: typeof Home }[] = [
  { id:"home", label:"الرئيسية", icon:Home },
  { id:"patients", label:"ملفات الحالات", icon:Users },
  { id:"assessment", label:"التقييم والفحص", icon:ClipboardList },
  { id:"program", label:"مولّد البرامج الذكي", icon:BrainCircuit },
  { id:"reports", label:"التقارير", icon:FileText },
  { id:"library", label:"مكتبة التمارين", icon:Dumbbell },
  { id:"research", label:"البحث العلمي", icon:BookOpen }
];

export default function HomePage() {
  const [tab,setTab] = useState<Tab>("home");
  const [patient,setPatient] = useState("");
  const [age,setAge] = useState("");
  const [diagnosis,setDiagnosis] = useState("");
  const [region,setRegion] = useState("الركبة");
  const [stage,setStage] = useState("التقييم الأولي");
  const [goals,setGoals] = useState("");
  const [findings,setFindings] = useState("");
  const [equipment,setEquipment] = useState("أدوات عيادة تأهيل");
  const [duration,setDuration] = useState("حسب التقييم ومعايير التقدم");
  const [result,setResult] = useState("");
  const [busy,setBusy] = useState(false);
  const [report,setReport] = useState("");
  const [notice,setNotice] = useState("");

  const title = useMemo(()=>nav.find(n=>n.id===tab)?.label ?? "الرئيسية",[tab]);

  async function generate(kind:"program"|"report") {
    setBusy(true); setResult(""); setNotice("");
    try {
      const payload = kind==="program"
        ? { kind, patient, age, diagnosis, region, stage, goals, findings, equipment, duration }
        : { kind, patient, age, diagnosis, region, findings, report };
      const res = await fetch(`/api/ai/${kind}`, { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(payload) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "تعذر إنشاء المحتوى");
      setResult(data.text || "لم يتم إرجاع محتوى.");
    } catch(e) { setNotice(e instanceof Error ? e.message : "حدث خطأ غير متوقع"); }
    finally { setBusy(false); }
  }

  return <div className="shell">
    <aside className="sidebar">
      <div className="brand"><img src="/dr-amr-tolba-logo.jpg" alt="Dr. Amr Tolba logo" style={{width:48,height:48,objectFit:"cover",borderRadius:"50%",border:"2px solid #39bceb"}}/><div><div style={{fontWeight:800}}>Dr. Amr Tolba</div><small style={{color:"#b9d6eb"}}>Physiotherapy & Rehab</small></div></div>
      <div className="nav">{nav.map(n=>{const Icon=n.icon;return <button key={n.id} className={tab===n.id?"active":""} onClick={()=>{setTab(n.id);setResult("");}}><span style={{display:"inline-flex",alignItems:"center",gap:10}}><Icon size={18}/>{n.label}</span></button>})}</div>
      <div style={{marginTop:30,padding:14,borderRadius:14,background:"#ffffff12",fontSize:12,lineHeight:1.8}}><ShieldCheck size={18}/><br/>مساحة عمل شخصية. بيانات الحالات سرية ويجب عدم إدخال بيانات تعريفية حساسة قبل تفعيل التخزين الآمن.</div>
    </aside>
    <main className="main">
      <div className="topline"><div><div className="muted" style={{fontSize:13}}>مساحة العمل المهنية</div><h1 style={{fontSize:27,margin:"3px 0"}}>{title}</h1></div><span className="pill">نسخة تأسيسية قابلة للتطوير</span></div>

      {tab==="home" && <>
        <div className="card" style={{background:"linear-gradient(120deg,#092c5c,#087db9)",color:"white",padding:26}}>
          <div className="pill" style={{background:"#ffffff20",color:"white"}}><Sparkles size={13} style={{display:"inline",verticalAlign:"middle"}}/> مساعدك السريري الذكي</div>
          <h2 style={{fontSize:25,margin:"12px 0 4px"}}>مرحبًا دكتور عمرو</h2>
          <p style={{color:"#d9effb",margin:0}}>نظّم التقييمات، أنشئ مسودات البرامج التأهيلية، واكتب التقارير من مساحة واحدة.</p>
          <button className="btn" style={{marginTop:18,background:"white",color:"#075b8b"}} onClick={()=>setTab("program")}>إنشاء برنامج بالذكاء الاصطناعي</button>
        </div>
        <div className="grid-stats" style={{marginTop:16}}>
          {[["الحالات","0","ابدأ بإضافة سجلاتك"],["برامج التأهيل","0","مسودات محفوظة"],["التقارير","0","تقارير منشأة"],["التقييمات","0","تقييمات مسجلة"]].map(x=><div className="card" key={x[0]}><div className="muted" style={{fontSize:13}}>{x[0]}</div><div className="stat-number">{x[1]}</div><small className="muted">{x[2]}</small></div>)}
        </div>
        <div className="section-grid"><div className="card"><h3>ابدأ سير العمل</h3><p className="muted">أدخل بيانات الحالة ثم أنشئ مسودة برنامج تأهيلي يراجعها الأخصائي.</p><button className="btn" onClick={()=>setTab("assessment")}>فتح التقييم الأولي</button></div><div className="card"><h3>تنبيه مهني</h3><p className="muted">مخرجات الذكاء الاصطناعي مسودات مساعدة وليست تشخيصًا أو وصفة علاجية مستقلة. يلزم التحقق السريري من السلامة والموانع ومعايير التقدم.</p></div></div>
      </>}

      {tab==="patients" && <div className="card"><h2>ملفات الحالات</h2><p className="muted">واجهة أولية لإدارة بيانات الحالة. ربط الحفظ السحابي وتسجيل الدخول يأتي بعد إعداد مشروع قاعدة البيانات.</p><div className="field"><label>اسم أو رمز الحالة</label><input value={patient} onChange={e=>setPatient(e.target.value)} placeholder="مثال: CASE-001"/></div><div className="field"><label>العمر</label><input value={age} onChange={e=>setAge(e.target.value)} placeholder="العمر بالسنوات" inputMode="numeric"/></div><div className="field"><label>التشخيص/سبب الإحالة</label><textarea value={diagnosis} onChange={e=>setDiagnosis(e.target.value)} placeholder="اكتب التشخيص المثبت أو سبب الإحالة"/></div><button className="btn" onClick={()=>{setTab("assessment");setNotice("تم نقل بيانات الحالة إلى نموذج التقييم الحالي. لم يتم حفظها في قاعدة بيانات بعد.");}}>متابعة إلى التقييم</button></div>}

      {tab==="assessment" && <div className="card"><h2>التقييم والفحص</h2><p className="muted">سجّل الموجودات الموضوعية والقياسات بدل الاعتماد على وصف عام.</p><div className="field"><label>المنطقة/الجهاز</label><select value={region} onChange={e=>setRegion(e.target.value)}>{["الركبة","الكتف","الكاحل والقدم","الورك","العمود الفقري","الجهاز العصبي","القلب والرئة","تأهيل وظيفي عام"].map(x=><option key={x}>{x}</option>)}</select></div><div className="field"><label>نتائج الفحص والقياسات</label><textarea value={findings} onChange={e=>setFindings(e.target.value)} placeholder="الألم، ROM، القوة، التوازن، الاختبارات، القيود، العلامات التحذيرية..."/></div><div className="field"><label>الأهداف الوظيفية</label><textarea value={goals} onChange={e=>setGoals(e.target.value)} placeholder="أهداف قصيرة وطويلة المدى"/></div><button className="btn" onClick={()=>setTab("program")}>استخدام البيانات في مولّد البرامج</button></div>}

      {tab==="program" && <div className="card"><div style={{display:"flex",alignItems:"center",gap:10}}><BrainCircuit color="#087db9"/><h2 style={{margin:0}}>مولّد البرامج التأهيلية بالذكاء الاصطناعي</h2></div><p className="muted">أنشئ مسودة مبنية على بيانات الحالة، مع مراحل ومعايير تقدم وموانع تستدعي الإحالة أو إعادة التقييم.</p>
        <div className="field"><label>اسم/رمز الحالة</label><input value={patient} onChange={e=>setPatient(e.target.value)} placeholder="CASE-001"/></div>
        <div className="field"><label>العمر</label><input value={age} onChange={e=>setAge(e.target.value)} placeholder="العمر"/></div>
        <div className="field"><label>التشخيص أو الحالة</label><input value={diagnosis} onChange={e=>setDiagnosis(e.target.value)} placeholder="مثال: التواء كاحل — الدرجة حسب التقييم"/></div>
        <div className="field"><label>المنطقة/الجهاز</label><select value={region} onChange={e=>setRegion(e.target.value)}>{["الركبة","الكتف","الكاحل والقدم","الورك","العمود الفقري","الجهاز العصبي","القلب والرئة","تأهيل وظيفي عام"].map(x=><option key={x}>{x}</option>)}</select></div>
        <div className="field"><label>مرحلة الحالة</label><select value={stage} onChange={e=>setStage(e.target.value)}>{["التقييم الأولي","مرحلة الحماية/التحكم بالأعراض","استعادة الحركة","بناء القوة والتحمل","التدريب الوظيفي","العودة للنشاط/الرياضة"].map(x=><option key={x}>{x}</option>)}</select></div>
        <div className="field"><label>نتائج التقييم والقيود</label><textarea value={findings} onChange={e=>setFindings(e.target.value)} placeholder="ROM، القوة، الألم، التورم، نتائج الاختبارات، القيود والموانع..."/></div>
        <div className="field"><label>الأهداف</label><textarea value={goals} onChange={e=>setGoals(e.target.value)} placeholder="الأهداف الوظيفية والرياضية"/></div>
        <div className="field"><label>الأدوات المتاحة</label><input value={equipment} onChange={e=>setEquipment(e.target.value)}/></div>
        <div className="field"><label>الإطار الزمني</label><input value={duration} onChange={e=>setDuration(e.target.value)}/></div>
        <button className="btn" disabled={busy} onClick={()=>generate("program")}>{busy?"جارٍ الإنشاء...":"إنشاء مسودة البرنامج بالذكاء الاصطناعي"}</button>
        {notice && <p style={{color:"#a33"}}>{notice}</p>}{result && <div className="result">{result}</div>}
      </div>}

      {tab==="reports" && <div className="card"><h2>كاتب التقارير الذكي</h2><p className="muted">يحوّل المعلومات التي تدخلها إلى مسودة تقرير منظمة، دون اختراع قياسات أو تشخيصات.</p><div className="field"><label>الحالة</label><input value={patient} onChange={e=>setPatient(e.target.value)} placeholder="رمز الحالة"/></div><div className="field"><label>التشخيص/سبب الإحالة</label><input value={diagnosis} onChange={e=>setDiagnosis(e.target.value)}/></div><div className="field"><label>المنطقة</label><input value={region} onChange={e=>setRegion(e.target.value)}/></div><div className="field"><label>نتائج الفحص والمتابعة</label><textarea value={findings} onChange={e=>setFindings(e.target.value)} placeholder="اكتب البيانات الفعلية فقط"/></div><div className="field"><label>نوع التقرير أو تفاصيل إضافية</label><textarea value={report} onChange={e=>setReport(e.target.value)} placeholder="تقرير تقييم أولي، متابعة، ملخص تأهيلي..."/></div><button className="btn" disabled={busy} onClick={()=>generate("report")}>{busy?"جارٍ إعداد التقرير...":"إنشاء مسودة التقرير"}</button>{notice && <p style={{color:"#a33"}}>{notice}</p>}{result && <div className="result"><div>{result}</div><button className="btn btn-secondary" style={{marginTop:12}} onClick={()=>navigator.clipboard.writeText(result)}>نسخ التقرير</button></div>}</div>}

      {tab==="library" && <div className="card"><h2>مكتبة التمارين</h2><p className="muted">سيتم ربطها بمكتبة مصنفة حسب المنطقة، الهدف، المرحلة، المعدات، والجرعة. هذه الوحدة لم تُربط بمصدر تمارين بعد.</p><div className="pill">قيد البناء — لا توجد تمارين وهمية معروضة</div></div>}
      {tab==="research" && <div className="card"><h2>المساعد البحثي</h2><p className="muted">مساحة مخصصة لاحقًا للبحث في الأدلة العلمية وتلخيص الدراسات مع إظهار المراجع وتاريخها. لا يتم عرض مراجع غير متحققة.</p><div className="pill">قيد البناء</div></div>}
      <footer className="muted" style={{fontSize:12,marginTop:28,textAlign:"center"}}>Dr. Amr Tolba · Physiotherapy & Sports Rehabilitation</footer>
    </main>
  </div>;
}
