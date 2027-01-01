// pairing.html
var pairing_default = `<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>اعتماد جهاز السنتر</title>
<style>*{box-sizing:border-box}body{margin:0;background:#f2f6f6;display:grid;place-items:center;min-height:100vh;color:#152947;font:16px/1.7 Arial}main{background:white;padding:28px;border-radius:24px;width:min(92%,420px);box-shadow:0 12px 44px #17315812;border-top:6px solid #157567}h1{font-size:24px}strong{display:block;text-align:center;background:#ebf6f2;color:#136958;font:700 24px monospace;padding:16px;border-radius:14px;letter-spacing:2px}input,button{font:inherit;width:100%;padding:11px;border-radius:12px;border:1px solid #ccc;margin:6px 0}button{background:#15304f;color:white;cursor:pointer;border:0}#off{background:white;color:#a32939}output{display:block;color:#086457}</style>
<main><b>إدارة السنتر</b><h1>اعتماد جهاز البرنامج</h1><p>طابق الرقم مع شاشة جهازك. الاعتماد يسمح لهذا الجهاز بنشر بيانات الطلاب وإدارة أجهزة أولياء الأمور في نفس السنتر.</p><strong dir="ltr"></strong><form><label>مفتاح الإدارة الخاص بالسنتر<input type="password" required autocomplete="off" minlength="20"></label><button value="allow">اعتماد الجهاز</button><button id="off" value="revoke">إلغاء اعتماد الجهاز</button></form><output role="status"></output></main>
<script>
const id=location.hash.slice(1),out=document.querySelector('output'),f=document.querySelector('form');
document.querySelector('strong').textContent=id.slice(0,12).toUpperCase();
if(!/^[a-f0-9]{64}$/.test(id)){f.hidden=true;out.textContent='امسح رمز الجهاز من إعدادات البرنامج.'}
f.onsubmit=async e=>{e.preventDefault();const op=e.submitter.value,key=f.querySelector('input');out.textContent='جارٍ التحقق…';
try{const r=await fetch('/center/'+op,{method:'POST',headers:{authorization:'Bearer '+key.value,'Content-Type':'application/json'},body:JSON.stringify({id})});
out.textContent=r.ok?(op==='allow'?'تم اعتماد الجهاز. ستبدأ المزامنة تلقائيًا.':'تم إلغاء الاعتماد.'):r.status===503?'أضف مفتاح الإدارة في إعدادات النشر أولًا.':'تحقق من مفتاح الإدارة.'}catch{out.textContent='تعذّر الاتصال، حاول مرة أخرى.'}finally{key.value=''}};
<\/script></html>
`;

// parent.html
var parent_default = `<!DOCTYPE html><html lang="ar" dir="rtl"><head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#263b36">
  <meta name="description" content="بوابة الطالب - متابعة الحضور والدرجات والمصروفات">
  <title>بوابة الطالب | SM Center</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="">
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet">
  
<style>*{box-sizing:border-box} :root{--ink:#26332f;--muted:#78817c;--green:#29483e;--green2:#477565;--sand:#c99d58;--paper:#f5f4ee;--line:#e7e8e1;--white:#fff;--rose:#b95f57;--shadow:0 12px 34px rgba(35,48,42,.07)}body{margin:0;background:var(--paper);color:var(--ink);font-family:"Cairo",Tahoma,sans-serif;font-size:14px}.app-shell{min-height:100vh;display:flex}.sidebar{width:258px;background:#20372f;color:#edf2ed;padding:26px 18px;display:flex;flex-direction:column;flex-shrink:0;min-height:100vh;position:sticky;top:0;height:100vh}.brand{display:flex;align-items:center;gap:11px;color:inherit;text-decoration:none;padding:2px 8px 28px}.brand-mark{width:42px;height:42px;border-radius:13px;background:#d5b477;color:#24392f;display:grid;place-items:center;font-size:24px;font-weight:800}.brand b,.brand small{display:block;letter-spacing:.7px}.brand small{font-size:11px;color:#b9c8bd}.student-mini{display:flex;align-items:center;gap:11px;padding:15px 10px;background:#ffffff0d;border:1px solid #ffffff12;border-radius:14px;margin-bottom:24px}.student-mini b,.student-mini small{display:block}.student-mini b{font-size:12px}.student-mini small{color:#b8c7bd;font-size:11px;margin-top:3px}.avatar{width:42px;height:42px;display:grid;place-items:center;border-radius:50%;background:#d8c49b;color:#31483c;font-size:20px;font-weight:800;flex-shrink:0}.nav{display:grid;gap:7px}.nav-link{font:600 13px "Cairo",sans-serif;border:0;background:transparent;color:#c4d0c8;text-align:right;padding:12px 14px;border-radius:11px;cursor:pointer;display:flex;align-items:center;gap:12px;transition:.2s}.nav-link span{width:23px;text-align:center;font-size:18px}.nav-link:hover,.nav-link.active{background:#ffffff17;color:#fff}.nav-link.active{box-shadow:inset -3px 0 #d5b477}.sidebar-bottom{margin-top:auto;color:#aebdb3;font-size:10px;display:flex;align-items:center;gap:8px;padding:15px 7px}.status-dot{width:7px;height:7px;border-radius:50%;background:#82c39d}.main{max-width:1500px;width:calc(100% - 258px);padding:25px clamp(18px,3vw,46px) 18px;margin:0 auto}.topbar{display:flex;align-items:center;justify-content:space-between;margin-bottom:23px}.topbar h1{font-size:25px;margin:0;font-weight:800}.eyebrow{font-size:10px;letter-spacing:.8px;color:#8a958d;font-weight:700;display:block;margin-bottom:3px}.top-actions{display:flex;align-items:center;gap:15px}.today{color:#7c877f;font-size:11px}.avatar.small{border:0;width:37px;height:37px;cursor:pointer}.menu-btn{display:none}.page{display:none}.page.active{display:block}.panel{background:var(--white);border:1px solid #eceee8;border-radius:17px;padding:22px;box-shadow:var(--shadow);margin-bottom:17px}.welcome{background:linear-gradient(112deg,#203b32,#355a4a);color:#fff;display:flex;align-items:center;justify-content:space-between;min-height:170px;padding:28px 32px;overflow:hidden;position:relative}.welcome:after{content:"";position:absolute;width:250px;height:250px;border:1px solid #ffffff12;border-radius:50%;left:12%;top:-130px;box-shadow:0 0 0 35px #ffffff08,0 0 0 70px #ffffff05}.welcome h2{font-size:25px;margin:6px 0}.welcome p{margin:0;color:#c5d3ca;font-size:12px}.eyebrow.light{color:#d9c18f}.welcome-art{width:150px;height:110px;border:1px solid #ffffff2b;border-radius:16px;display:grid;place-content:center;text-align:center;background:#ffffff0b;transform:rotate(-5deg);z-index:1}.welcome-art span{font-size:39px;font-weight:800;color:#d9bd82;line-height:1}.welcome-art small{font-size:7px;letter-spacing:1.2px;color:#d5e0d8}.stat-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-bottom:17px}.stat-grid.three{grid-template-columns:repeat(3,minmax(0,1fr))}.stat-card{background:#fff;border:1px solid #e9ece6;border-radius:15px;padding:17px 18px;box-shadow:var(--shadow);min-width:0}.stat-card span{display:block;color:#65716a;font-size:11px;font-weight:700}.stat-card strong{display:block;font-size:27px;margin:7px 0 0;color:#263b32;line-height:1.45}.stat-card small{font-size:10px;color:#9aa29c}.stat-icon{width:32px;height:32px;border-radius:10px;display:grid;place-items:center;font-weight:800;margin-bottom:10px}.green{background:#e8f1eb;color:#3e765d}.blue{background:#eaf0f2;color:#547a83}.sand{background:#f5efe2;color:#a27c3d}.rose{background:#f7eae7;color:#b66b60}.content-grid{display:grid;grid-template-columns:1.35fr 1fr;gap:16px}.lower-grid{grid-template-columns:1.2fr .8fr}.section-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:17px}.section-head h3{margin:0;font-size:16px}.pill{font-size:10px;border-radius:30px;padding:5px 10px;background:#eef2ed;color:#547160;font-weight:700;white-space:nowrap}.pill.warning{background:#f8eee2;color:#a36f35}.soft-icon{width:34px;height:34px;border-radius:10px;background:#f3f1e8;display:grid;place-items:center;color:#987b4b}.bar-chart{height:185px;display:flex;align-items:end;justify-content:space-around;gap:12px;padding:15px 8px 0;border-bottom:1px solid var(--line);background:repeating-linear-gradient(to top,transparent 0,transparent 43px,#eef0eb 44px)}.bar-item{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:end;gap:7px;flex:1}.bar{width:min(34px,65%);height:var(--h);min-height:5px;border-radius:7px 7px 2px 2px;background:linear-gradient(180deg,#719985,#3c6855);position:relative}.bar-item b{font-size:10px;color:#64736a}.bar-item small{font-size:9px;color:#909a92;white-space:nowrap}.donut-wrap{display:flex;align-items:center;justify-content:center;gap:22px;padding:15px 0}.donut{width:145px;height:145px;border-radius:50%;background:conic-gradient(#4f8069 0 86%,#d9a29a 86% 100%);display:grid;place-items:center}.donut>div{width:105px;height:105px;border-radius:50%;background:white;display:grid;align-content:center;text-align:center}.donut b{font-size:23px}.donut small{font-size:9px;color:#8b958e}.legend{display:grid;gap:12px;color:#69756d;font-size:11px}.legend span{display:flex;align-items:center;gap:7px}.dot{width:8px;height:8px;border-radius:50%;display:inline-block}.green-bg{background:#4f8069}.rose-bg{background:#d9a29a}.muted{color:#929b94;font-size:11px}.note{margin:0}.activity-list{display:grid;gap:11px}.activity{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:10px;background:#f7f8f5}.activity b{font-size:11px}.activity small{font-size:10px;color:#8b958e}.tag{font-size:10px;padding:4px 9px;border-radius:20px;background:#e7f1e9;color:#4c7b5b}.tag.absent{background:#f7e9e6;color:#ae6258}.empty-note{background:#f7f8f5;border-radius:12px;padding:25px;text-align:center}.empty-note>span{font-size:24px;color:#a58a59}.empty-note b{display:block;margin:8px 0}.empty-note p{margin:0;color:#909a92;font-size:11px}.page-intro{display:flex;align-items:center;justify-content:space-between;margin:6px 0 20px}.page-intro h2{margin:0;font-size:23px}.page-intro p{margin:3px 0;color:#8b958e;font-size:11px}.btn{border:0;border-radius:9px;padding:10px 16px;font:700 11px "Cairo",sans-serif;cursor:pointer}.btn.primary{background:var(--green);color:#fff}.btn.secondary{background:#e9eee9;color:#3d5d4c}.text-btn{border:0;background:none;color:#66816f;font:700 11px "Cairo";cursor:pointer}.select{border:1px solid var(--line);background:white;padding:8px 12px;border-radius:8px;color:#526057;font:11px "Cairo"}.table-wrap{width:100%;overflow-x:auto}table{width:100%;border-collapse:collapse;min-width:520px;text-align:right}th{font-size:10px;color:#8a958d;font-weight:700;background:#f7f8f5}td,th{padding:12px 13px;border-bottom:1px solid #edf0eb}td{font-size:11px;color:#4a5850}tbody tr:last-child td{border-bottom:0}.state{font-size:10px;font-weight:700;color:#4b795b;background:#eaf2eb;padding:4px 9px;border-radius:20px}.state.late{color:#ad5c55;background:#f8eae7}.payment-panel{max-width:100%}.progress-meta{display:flex;justify-content:space-between;font-size:11px;color:#69756d;margin:20px 0 8px}.progress{height:11px;background:#edf0eb;border-radius:20px;overflow:hidden}.progress span{display:block;height:100%;background:#5a8069;border-radius:20px}.alert{display:flex;align-items:center;gap:10px;background:#fbf1ed;color:#a9574f;padding:12px;border-radius:10px;margin-top:15px;font-size:11px}.alert b{width:22px;height:22px;border:1px solid currentColor;border-radius:50%;display:grid;place-items:center}.profile-panel{padding:0 22px 22px;overflow:hidden}.profile-cover{height:115px;background:linear-gradient(115deg,#29483e,#6e8a71);margin:0 -22px}.profile-main{display:flex;align-items:end;gap:15px;margin-top:-33px;margin-bottom:25px}.profile-avatar{width:76px;height:76px;border:5px solid white;font-size:30px;box-shadow:0 3px 12px #0001}.profile-main h2{font-size:19px;margin:0 0 5px}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:15px}.form-grid label{font-size:11px;color:#69756d;font-weight:700}.form-grid input{display:block;width:100%;margin-top:6px;border:1px solid #e4e9e2;border-radius:9px;padding:11px 12px;font:12px "Cairo";color:#2c3a32;background:#fbfcfa;outline:none}.form-grid input:focus{border-color:#73947e;box-shadow:0 0 0 3px #73947e18}.profile-footer{display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--line);margin-top:22px;padding-top:18px}.profile-footer p{margin:3px 0}.qr-placeholder{display:flex;align-items:center;gap:10px;color:#78847b}.qr-placeholder>span{font-size:28px;border:1px solid #dce4dc;border-radius:8px;padding:5px 10px}.qr-placeholder small{font-size:10px}footer{text-align:center;color:#a0a8a1;font-size:10px;padding:15px}.toast{position:fixed;bottom:22px;left:50%;transform:translate(-50%,20px);background:#263b32;color:white;padding:10px 18px;border-radius:9px;opacity:0;pointer-events:none;transition:.25s;z-index:20;font-size:12px}.toast.show{opacity:1;transform:translate(-50%,0)}@media(max-width:1050px){.stat-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.content-grid{grid-template-columns:1fr}.main{padding:20px}.sidebar{width:230px}.main{width:calc(100% - 230px)}}@media(max-width:700px){.sidebar{position:fixed;right:0;top:0;z-index:15;width:270px;transform:translateX(105%);transition:.25s;box-shadow:-10px 0 30px #0002}.sidebar.open{transform:translateX(0)}.main{width:100%;padding:16px 13px}.menu-btn{display:block;border:0;background:white;border-radius:9px;padding:9px 11px;color:#30483b;font-size:18px}.topbar{gap:12px;margin-bottom:17px}.topbar h1{font-size:19px}.topbar>div:nth-child(2){margin-left:auto}.today{display:none}.welcome{padding:22px 18px;min-height:150px}.welcome h2{font-size:20px}.welcome p{max-width:220px;line-height:1.8}.welcome-art{width:95px;height:80px}.welcome-art span{font-size:30px}.welcome-art small{font-size:5px}.stat-grid,.stat-grid.three{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.stat-card{padding:13px}.stat-card strong{font-size:22px}.stat-card span{font-size:10px}.stat-card small{font-size:9px}.panel{padding:16px;border-radius:14px}.section-head h3{font-size:14px}.donut-wrap{gap:12px}.donut{width:125px;height:125px}.donut>div{width:90px;height:90px}.donut b{font-size:20px}.page-intro{align-items:flex-start;gap:10px}.page-intro h2{font-size:20px}.page-intro .btn{padding:8px 10px;font-size:10px}.form-grid{grid-template-columns:1fr}.profile-footer{align-items:flex-start;gap:15px;flex-direction:column}.bar-chart{height:165px}.bar-item small{font-size:8px}.activity{gap:8px}.activity b{font-size:10px}}@media(max-width:380px){.stat-grid,.stat-grid.three{grid-template-columns:1fr 1fr}.welcome-art{display:none}.donut-wrap{flex-direction:column}.page-intro{flex-direction:column}}
[hidden]{display:none!important}#gate{min-height:100dvh;display:grid;place-items:center;text-align:center;padding:18px}#gate article{max-width:480px;line-height:2}#gate h1{font-size:24px}#notifications{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px}#parentNote,#schedule{white-space:pre-line;overflow-wrap:anywhere}.activity-list{max-height:360px;overflow:auto}.student-mini b{overflow-wrap:anywhere}</style></head>
<body>
  <div id="gate" role="status"><article class="panel">جارٍ التحقق من الكارت…</article></div><div class="app-shell" hidden="">
    <aside class="sidebar" id="sidebar">
      <a class="brand" href="#" aria-label="الرئيسية">
        <span class="brand-mark">S</span><span><b>SM CENTER</b><small>بوابة الطالب</small></span>
      </a>
      <div class="student-mini">
        <div class="avatar">—</div><div><b id="sideName">—</b><small>طالب · <span id="sideCode">—</span></small></div>
      </div>
      <nav class="nav">
        <button class="nav-link active" data-page="overview"><span>⌂</span> نظرة عامة</button>
        <button class="nav-link" data-page="attendance"><span>◷</span> الحضور والغياب</button>
        <button class="nav-link" data-page="exams"><span>▤</span> الامتحانات والدرجات</button>
        <button class="nav-link" data-page="expenses"><span>ج</span> المصروفات</button>
        <button class="nav-link" data-page="profile"><span>◎</span> الملف الشخصي</button>
      </nav>
      <div class="sidebar-bottom"><span class="status-dot"></span><span id="updated">تحديث تلقائي</span></div>
    </aside>

    <main class="main">
      <header class="topbar">
        <button class="menu-btn" id="menuBtn" aria-label="فتح القائمة">☰</button>
        <div><div class="eyebrow">بوابة متابعة الطلاب</div><h1 id="pageTitle">نظرة عامة</h1></div>
        <div class="top-actions"><span class="today" id="todayLabel"></span><button class="avatar small" id="profileShortcut" title="الملف الشخصي">—</button></div>
      </header><div id="notifications"><button class="btn secondary" id="push" hidden=""></button><small id="hint"></small></div>

      <section class="page active" id="page-overview">
        <div class="welcome panel">
          <div><span class="eyebrow light">أهلاً بعودتك</span><h2>أهلاً، <span id="welcomeName">—</span> 👋</h2><p>تابع مستواك الدراسي وحضورك ومصروفاتك من مكان واحد.</p></div>
          <div class="welcome-art"><span>SM</span><small>LEARN · GROW · SUCCEED</small></div>
        </div>
        <div class="stat-grid">
          <article class="stat-card"><div class="stat-icon green">↗</div><span>متوسط الدرجات</span><strong id="avgGrade">—</strong><small>حسب آخر النتائج المسجلة</small></article>
          <article class="stat-card"><div class="stat-icon blue">✓</div><span>نسبة الحضور</span><strong id="attendanceRate">—</strong><small id="attendanceHint">—</small></article>
          <article class="stat-card"><div class="stat-icon sand">ج</div><span>المتبقي</span><strong id="monthlyFee">—</strong><small id="paymentState">—</small></article>
          <article class="stat-card"><div class="stat-icon rose">▤</div><span>الامتحانات المكتملة</span><strong id="completedExams">—</strong><small>امتحانات مسجلة</small></article>
        </div>
        <div class="content-grid">
          <article class="panel chart-panel"><div class="section-head"><div><span class="eyebrow">الأداء الأكاديمي</span><h3>آخر نتائج الامتحانات</h3></div><span class="pill">آخر 6 امتحانات</span></div><div class="bar-chart" id="gradeChart" aria-label="رسم بياني للدرجات"></div></article>
          <article class="panel"><div class="section-head"><div><span class="eyebrow">ملخص سريع</span><h3>حالة الحضور</h3></div><span class="soft-icon">◷</span></div><div class="donut-wrap"><div class="donut" id="attendanceDonut"><div><b id="donutValue">—</b><small>نسبة الحضور</small></div></div><div class="legend"><span><i class="dot green-bg"></i>حاضر <b id="presentCount">—</b></span><span><i class="dot rose-bg"></i>غائب <b id="absentCount">—</b></span></div></div><p class="muted note">يتم احتساب النسبة من سجلات الحضور المسجلة.</p></article>
        </div>
        <div class="content-grid lower-grid">
          <article class="panel"><div class="section-head"><div><span class="eyebrow">آخر النشاط</span><h3>العمليات الأخيرة</h3></div><button class="text-btn" data-goto="attendance">عرض الكل</button></div><div id="recentActivity" class="activity-list"></div></article>
          <article class="panel"><div class="section-head"><div><span class="eyebrow">تذكير</span><h3>الملاحظات والواجبات</h3></div><span class="soft-icon">✦</span></div><div class="empty-note"><span>✎</span><b>من المدرس</b><p id="parentNote"></p></div></article>
        </div>
      </section>

      <section class="page" id="page-attendance">
        <div class="page-intro"><div><span class="eyebrow">سجل المتابعة</span><h2>الحضور والغياب</h2><p>راجع حضورك في الحصص السابقة.</p></div><button class="btn secondary" id="exportAttendance">تصدير CSV ↓</button></div>
        <div class="stat-grid three">
          <article class="stat-card"><span>مرات الحضور</span><strong id="attPresent">—</strong></article>
          <article class="stat-card"><span>مرات الغياب</span><strong id="attAbsent">—</strong></article>
          <article class="stat-card"><span>متوسط الحضور</span><strong id="attAverage">—</strong></article>
        </div>
        <article class="panel"><div class="section-head"><div><span class="eyebrow">السجل التفصيلي</span><h3>آخر العمليات</h3></div><select id="attendanceFilter" class="select"><option value="all">كل الحالات</option><option value="present">حاضر فقط</option><option value="absent">غائب فقط</option><option value="late">متأخر</option><option value="excused">بعذر</option></select></div><div class="table-wrap"><table><thead><tr><th>التاريخ</th><th>المجموعة</th><th>الحالة</th><th>وقت التسجيل</th></tr></thead><tbody id="attendanceRows"></tbody></table></div></article>
      </section>

      <section class="page" id="page-exams">
        <div class="page-intro"><div><span class="eyebrow">قياس المستوى</span><h2>الامتحانات والدرجات</h2><p>تابع نتائجك وتطور مستواك عبر الامتحانات.</p></div><button class="btn secondary" id="exportExams">تصدير النتائج ↓</button></div>
        <div class="stat-grid three">
          <article class="stat-card"><span>متوسط الدرجات</span><strong id="examAverage">—</strong></article>
          <article class="stat-card"><span>أعلى درجة</span><strong id="highestGrade">—</strong></article>
          <article class="stat-card"><span>أقل درجة</span><strong id="lowestGrade">—</strong></article>
        </div>
        <article class="panel"><div class="section-head"><div><span class="eyebrow">سجل النتائج</span><h3>الامتحانات السابقة</h3></div></div><div class="table-wrap"><table><thead><tr><th>الامتحان</th><th>الدرجة</th><th>النسبة</th><th>التاريخ</th></tr></thead><tbody id="examRows"></tbody></table></div></article>
      </section>

      <section class="page" id="page-expenses">
        <div class="page-intro"><div><span class="eyebrow">الحسابات</span><h2>المصروفات</h2><p>تابع حالة السداد وسجل المدفوعات.</p></div></div>
        <div class="stat-grid three">
          <article class="stat-card"><span>إجمالي المستحق</span><strong id="totalDue">—</strong></article>
          <article class="stat-card"><span>المدفوع</span><strong id="paidMonths">—</strong></article>
          <article class="stat-card"><span>المتبقي</span><strong id="lateMonths">—</strong></article>
        </div>
        <article class="panel payment-panel"><div class="section-head"><div><span class="eyebrow">حالة الاشتراك</span><h3>تقدم سداد الرسوم</h3></div><span class="pill warning" id="paymentBadge">—</span></div><div class="progress-meta"><span>نسبة السداد</span><b id="paymentPercent">—</b></div><div class="progress"><span id="paymentProgress" style="width: 0%;"></span></div><div class="alert"><b>!</b><span id="paymentAlert">—</span></div><p class="muted">لإتمام الدفع أو تأكيد عملية سداد، يرجى التواصل مع إدارة المركز. لا تتم أي عملية دفع إلكتروني من هذه الصفحة.</p></article>
        <article class="panel"><div class="section-head"><div><span class="eyebrow">الحركة المالية</span><h3>سجل المدفوعات</h3></div></div><div class="table-wrap"><table><thead><tr><th>التاريخ</th><th>رقم الإيصال</th><th>المبلغ</th><th>طريقة الدفع</th></tr></thead><tbody id="paymentRows"></tbody></table></div></article>
      </section>

      <section class="page" id="page-profile">
        <div class="page-intro"><div><span class="eyebrow">بيانات الحساب</span><h2>الملف الشخصي</h2><p>لتعديل البيانات تواصل مع إدارة المركز.</p></div></div>
        <article class="panel profile-panel"><div class="profile-cover"></div><div class="profile-main"><div class="avatar profile-avatar" id="profileAvatar">—</div><div><h2 id="profileHeading">—</h2><span class="pill">طالب نشط</span></div></div>
          <div class="form-grid" id="profileForm"><label>اسم الطالب<input readonly="" id="studentName"></label><label>كود الطالب<input readonly="" id="studentCode"></label><label>الصف الدراسي<input readonly="" id="studentClass"></label><label>المجموعة<input readonly="" id="studentGroup"></label><label>المدرس<input readonly="" id="teacher"></label><label>نظام الدفع<input readonly="" id="plan"></label></div>
          <div class="profile-footer"><div><b>مواعيد الحصص</b><p class="muted" id="schedule"></p></div><div class="qr-placeholder"><span>▦</span><small>كود الطالب: <b id="qrCode">—</b></small></div></div>
        </article>
      </section>

      <footer>© 2027 SM Center <span>·</span> بوابة الطالب</footer>
    </main>
  </div>
  <div class="toast" id="toast" role="status"></div>
  

<script>const el=s=>document.querySelector(s),$=s=>document.getElementById(s);
      const code = location.pathname.slice(1);
      async function post(op, body = {}) {
        const r = await fetch("/api/" + code + "/" + op, {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Family": "1" },
          body: JSON.stringify(body),
          cache: "no-store",
        });
        if (!r.ok) throw Error("تعذر إتمام الطلب");
        return r.json();
      }
      const apple =
        /iPhone|iPad|iPod/.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
      const standalone =
        window.navigator.standalone || window.matchMedia("(display-mode: standalone)").matches;
      const hint =
        apple && !standalone
          ? "على آيفون، أضف الصفحة إلى الشاشة الرئيسية من زر المشاركة وافتحها من هناك قبل طلب الربط لتفعيل الإشعارات."
          : "";
async function setupPush(x){el("#push").hidden=false;        const button = el("#push"),
          note = el("#hint");
        if (
          !("serviceWorker" in navigator) ||
          !("PushManager" in window) ||
          !("Notification" in window) ||
          hint
        ) {
          button.style.display = "none";
          note.textContent =
            hint || "الإشعارات تحتاج متصفحًا يدعم Web Push. افتح الرابط في المتصفح الرئيسي.";
          return;
        }
        button.textContent = "جارٍ تجهيز الإشعارات…";
        button.disabled = true;
        try {
          await navigator.serviceWorker.register("/sw.js");
          const reg = await navigator.serviceWorker.ready;
          let sub = await reg.pushManager.getSubscription();
          let enabled = x.enabled && !!sub && Notification.permission === "granted";
          function draw() {
            button.disabled = false;
            button.textContent = enabled
              ? "الإشعارات مفعّلة • إيقاف لهذا الطالب"
              : "تفعيل إشعارات الموبايل";
          }
          draw();
          button.onclick = async () => {
            button.disabled = true;
            note.textContent = "";
            try {
              if (enabled) {
                await post("unsubscribe");
                enabled = false;
                return;
              }
              if ((await Notification.requestPermission()) !== "granted") {
                note.textContent = "اسمح بالإشعارات من إعدادات الموقع في المتصفح.";
                return;
              }
              const key = Uint8Array.from(
                atob(x.publicKey.replaceAll("-", "+").replaceAll("_", "/")),
                (c) => c.charCodeAt(0),
              );
              if (!sub)
                sub = await reg.pushManager.subscribe({
                  userVisibleOnly: true,
                  applicationServerKey: key,
                });
              const result = await post("subscribe", sub.toJSON());
              if (!result.ok) throw Error();
              enabled = true;
              note.textContent = "تم إرسال إشعار تجريبي إلى هذا الجهاز.";
            } catch {
              note.textContent = "لم يكتمل التفعيل. افحص إذن الإشعارات والاتصال ثم حاول مجددًا.";
            } finally {
              draw();
            }
          };
        } catch {
          note.textContent = "تعذر تشغيل خدمة الإشعارات. أعد فتح الصفحة.";
        }
      }
const titles={overview:"نظرة عامة",attendance:"الحضور والغياب",exams:"الامتحانات والدرجات",expenses:"المصروفات",profile:"الملف الشخصي"};
function go(page){document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+page));document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===page));$("pageTitle").textContent=titles[page];$("sidebar").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.page)));
document.querySelectorAll("[data-goto]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.goto)));
$("profileShortcut").onclick=()=>go("profile");$("menuBtn").onclick=()=>$("sidebar").classList.toggle("open");$("attendanceFilter").onchange=render;
let profile,stamp,checking=false,timer;
const set=(id,x)=>$(id).textContent=x??"—";
const money=n=>new Intl.NumberFormat("ar-EG",{maximumFractionDigits:2}).format(n)+" ج.م";
const pct=n=>Number.isFinite(n)?Math.round(n*10)/10+"%":"—";
const time=s=>s?new Date(s).toLocaleTimeString('ar-EG',{hour:"2-digit",minute:"2-digit",timeZone:"Africa/Cairo"}):"—";
function table(id,rows){
 const body=$(id);body.replaceChildren();
 for(const row of rows){const tr=body.insertRow();for(const v of row)tr.insertCell().textContent=v??"—"}
 if(!rows.length){const td=body.insertRow().insertCell();td.colSpan=4;td.textContent="لا توجد سجلات"}
}
function csv(name,rows){
 const content=rows.map(r=>r.map(v=>'"'+String(v??"").replace(/^([=+@-])/,"'$1").replaceAll('"','""')+'"').join(',')).join("\\r\\n");
 const a=document.createElement("a");a.download=name+".csv";a.href=URL.createObjectURL(new Blob(["\\ufeff"+content],{type:"text/csv"}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
function render(){
 const p=profile;if(!p)return;
 const h=p.history, exams=p.results, paid=p.paid, due=p.due, balance=Math.max(0,p.balance);
 const present=h.filter(x=>["حاضر","متأخر"].includes(x.status)).length,absent=h.filter(x=>x.status==="غائب").length;
 const rate=100*present/(present+absent);
 const marks=exams.filter(x=>x.max>0).map(x=>100*x.score/x.max);
 const avg=marks.reduce((s,v)=>s+v,0)/marks.length;
 const payment=due?Math.min(100,100*paid/due):0;
 const first=p.name.trim().split(/\\s+/)[0];
 for(const a of document.querySelectorAll('.avatar'))a.textContent=first[0]||"ط";
 const labels={sideName:p.name,sideCode:p.code,welcomeName:first,profileHeading:p.name,qrCode:p.code,avgGrade:pct(avg),attendanceRate:pct(rate),attendanceHint:present+" حضور · "+absent+" غياب",monthlyFee:money(balance),paymentState:p.plan,completedExams:exams.length,presentCount:present,absentCount:absent,donutValue:pct(rate),attPresent:present,attAbsent:absent,attAverage:pct(rate),examAverage:pct(avg),highestGrade:pct(Math.max(...marks)),lowestGrade:pct(Math.min(...marks)),totalDue:money(due),paidMonths:money(paid),lateMonths:money(balance),paymentBadge:balance?"مبلغ مستحق":"لا توجد مستحقات",paymentPercent:due?pct(payment):"—",paymentAlert:p.balance<0?"رصيد مقدم "+money(-p.balance):balance?"المتبقي "+money(balance):"لا يوجد مبلغ متبقٍ",parentNote:p.parentNote||"لا توجد ملاحظات حاليًا",updated:"آخر تحديث "+p.updated,todayLabel:new Date().toLocaleDateString("ar-EG",{weekday:"long",day:"numeric",month:"long"})};
 for(const [id,val] of Object.entries(labels))set(id,val);
 $("attendanceDonut").style.background=Number.isFinite(rate)?"conic-gradient(#4f8069 "+rate+"%, #d9a29a 0)":"#e4e9e6";
 $("paymentProgress").style.width=payment+"%";
 for(const [id,val]of Object.entries({studentName:p.name,studentCode:p.code,studentClass:p.grade,studentGroup:p.group,teacher:p.teacher,plan:p.plan}))$(id).value=val||"—";
 const days=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
 set("schedule",(p.schedule||[]).map(g=>[g.name,g.days.map(i=>days[i]||i).join("، "),g.start,g.end].filter(Boolean).join(" · ")).join("\\n")||"—");
 const chart=$("gradeChart");chart.replaceChildren();
 for(const x of exams.slice(0,6).reverse()){
   const item=document.createElement("div");item.className="bar-item";item.innerHTML='<b></b><div class="bar"></div><small></small>';
   const mark=x.max>0?100*x.score/x.max:0;item.firstChild.textContent=pct(mark);item.lastChild.textContent=x.title;item.children[1].style.setProperty("--h",Math.min(100,mark)+"%");chart.append(item)
 }
 if(!exams.length)chart.textContent="لا توجد نتائج بعد";
 const f=$("attendanceFilter").value;
 const attend=h.filter(x=>f==="all"||x.status===({present:"حاضر",absent:"غائب",late:"متأخر",excused:"بعذر"})[f]).map(x=>[x.date,x.title,x.status,time(x.checked)]);
 const results=exams.map(x=>[x.title,x.score+" / "+x.max,pct(100*x.score/x.max),x.date]);
 table("attendanceRows",attend);table("examRows",results);table("paymentRows",p.payments.map(x=>[x.date,x.ref,money(x.amount),x.method]));
 $("exportAttendance").onclick=()=>csv("attendance",attend);$("exportExams").onclick=()=>csv("exams",results);
 const feed=$("recentActivity");feed.replaceChildren();
 const events=[...h.map(x=>[x.date,x.title,x.status]),...exams.map(x=>[x.date,x.title,x.score+" / "+x.max]),...p.payments.map(x=>[x.date,"دفعة",money(x.amount)])].sort((a,b)=>b[0].localeCompare(a[0]));
 for(const [day,label,value]of events){
   const item=document.createElement("div");item.className="activity";item.innerHTML='<b></b><span class="tag"></span>';item.firstChild.textContent=day+" · "+label;item.lastChild.textContent=value;feed.append(item)
 }
 if(!events.length)feed.textContent="لا يوجد نشاط مسجل";
}
const shell=el(".app-shell"),gate=$("gate");
function lock(title,description,request=false){
 if(profile){location.reload();return}
 shell.hidden=true;gate.hidden=false;
 gate.innerHTML='<article class="panel"><h1></h1><p></p><small></small></article>';
 gate.querySelector("h1").textContent=title;gate.querySelector("p").textContent=description;
 if(request){const b=document.createElement("button");b.className="btn secondary";b.textContent="طلب ربط الموبايل";b.onclick=()=>access("request");gate.firstChild.append(b);gate.querySelector("small").textContent=hint}
}
async function access(op="status"){
 if(checking)return;checking=true;clearTimeout(timer);
 let delay=0;
 try{
  const r=await post(op);
  if(r.inactive){lock("كارت غير نشط","راجع كود الطالب أو تواصل مع إدارة المركز.");return}
  if(!r.profile||r.profile.code!==code){
    if(r.label){lock("في انتظار موافقة المدرس","طابق رقم الجهاز "+r.label+" مع المدرس خلال ١٥ دقيقة.");delay=10000}
    else lock("ربط جهاز ولي الأمر","اطلب ربط هذا الموبايل بالطالب مرة واحدة.",true);
    return
  }
  const first=!profile;const next=JSON.stringify(r.profile);
  profile=r.profile;
  if(stamp!==next){render();stamp=next}
  shell.hidden=false;gate.hidden=true;
  if(first)void setupPush(r);
  delay=30000;
 }catch{
   if(profile)set("updated","تعذّر التحديث · آخر بيانات متاحة");
   else lock("تعذّر الاتصال","سنعيد المحاولة تلقائيًا.");
   delay=15000
 }finally{checking=false;if(delay&&!document.hidden)timer=setTimeout(()=>access(),delay)}
}
document.addEventListener("visibilitychange",()=>{clearTimeout(timer);if(!document.hidden)access()});
navigator.serviceWorker?.addEventListener("message",ev=>{if(ev.data?.code===code)access()});
window.addEventListener("pageshow",e=>{if(e.persisted)location.reload()});
access();
<\/script></body></html>`;

// sw.txt
var sw_default = `self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('push',event=>{
 const {code,body}=event.data.json()
 event.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(all=>all.forEach(c=>{if(new URL(c.url).pathname==="/"+code)c.postMessage({code})})))
 event.waitUntil(self.registration.showNotification('متابعة الطالب • '+code,{body,lang:'ar',dir:'rtl',data:{code}}))
})
self.addEventListener('notificationclick',event=>{
 event.notification.close()
 const code=event.notification.data.code
 if(!/^[A-Za-z0-9_-]{1,64}$/.test(code))return
 const target=self.location.origin+'/'+code
 event.waitUntil((async()=>{
 for(const client of await self.clients.matchAll({type:'window',includeUncontrolled:true})){
 if(client.url===target){await client.navigate(target);return client.focus()}
 }
 return self.clients.openWindow(target)
 })())
})
`;

// node_modules/uint8array-extras/index.js
var objectToString = Object.prototype.toString;
var uint8ArrayStringified = "[object Uint8Array]";
var arrayBufferStringified = "[object ArrayBuffer]";
function isType(value, typeConstructor, typeStringified) {
  if (!value) {
    return false;
  }
  if (value.constructor === typeConstructor) {
    return true;
  }
  return objectToString.call(value) === typeStringified;
}
function isUint8Array(value) {
  return isType(value, Uint8Array, uint8ArrayStringified);
}
function isArrayBuffer(value) {
  return isType(value, ArrayBuffer, arrayBufferStringified);
}
function isUint8ArrayOrArrayBuffer(value) {
  return isUint8Array(value) || isArrayBuffer(value);
}
function toUint8ArrayIfArrayBuffer(value) {
  return isArrayBuffer(value) ? new Uint8Array(value) : value;
}
function assertUint8ArrayOrArrayBuffer(value) {
  if (!isUint8ArrayOrArrayBuffer(value)) {
    throw new TypeError(`Expected \`Uint8Array\` or \`ArrayBuffer\`, got \`${typeof value}\``);
  }
}
function toUint8Array(value) {
  if (value instanceof ArrayBuffer) {
    return new Uint8Array(value);
  }
  if (ArrayBuffer.isView(value)) {
    return new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
  }
  throw new TypeError(`Unsupported value, got \`${typeof value}\`.`);
}
function concatUint8Arrays(arrays, totalLength) {
  if (arrays.length === 0) {
    return new Uint8Array(0);
  }
  totalLength ??= arrays.reduce((accumulator, currentValue) => accumulator + currentValue.byteLength, 0);
  const returnValue = new Uint8Array(totalLength);
  let offset = 0;
  for (let array of arrays) {
    assertUint8ArrayOrArrayBuffer(array);
    array = toUint8ArrayIfArrayBuffer(array);
    returnValue.set(array, offset);
    offset += array.length;
  }
  return returnValue;
}
var cachedDecoders = {
  utf8: new globalThis.TextDecoder("utf8")
};
function assertString(value) {
  if (typeof value !== "string") {
    throw new TypeError(`Expected \`string\`, got \`${typeof value}\``);
  }
}
var cachedEncoder = new globalThis.TextEncoder();
function stringToUint8Array(string) {
  assertString(string);
  return cachedEncoder.encode(string);
}
function base64ToBase64Url(base64) {
  return base64.replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}
function base64UrlToBase64(base64url) {
  const base64 = base64url.replaceAll("-", "+").replaceAll("_", "/");
  const padding = (4 - base64.length % 4) % 4;
  return base64 + "=".repeat(padding);
}
var MAX_BLOCK_SIZE = 65535;
function uint8ArrayToBase64(array, { urlSafe = false } = {}) {
  assertUint8ArrayOrArrayBuffer(array);
  array = toUint8ArrayIfArrayBuffer(array);
  let base64 = "";
  for (let index = 0; index < array.length; index += MAX_BLOCK_SIZE) {
    const chunk = array.subarray(index, index + MAX_BLOCK_SIZE);
    base64 += globalThis.btoa(String.fromCodePoint.apply(void 0, chunk));
  }
  return urlSafe ? base64ToBase64Url(base64) : base64;
}
function base64ToUint8Array(base64String) {
  assertString(base64String);
  return Uint8Array.from(globalThis.atob(base64UrlToBase64(base64String)), (x) => x.codePointAt(0));
}
var byteToHexLookupTable = Array.from({ length: 256 }, (_, index) => index.toString(16).padStart(2, "0"));

// node_modules/@block65/webcrypto-web-push/dist/lib/utils.js
function encodeRecordSize(size) {
  const bytes = new Uint8Array(4);
  new DataView(bytes.buffer).setUint32(0, size);
  return bytes;
}
function invariant(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

// node_modules/@block65/webcrypto-web-push/dist/lib/client-keys.js
async function deriveClientKeys(sub) {
  const bytes = base64ToUint8Array(sub.keys.p256dh);
  const authSecretBytes = base64ToUint8Array(sub.keys.auth);
  invariant(bytes.byteLength === 65 && bytes[0] === 4, "Subscription p256dh is not an uncompressed P-256 point");
  invariant(authSecretBytes.byteLength === 16, "Subscription auth secret is not 16 bytes");
  return {
    publicKeyBytes: bytes,
    publicKey: await crypto.subtle.importKey("raw", bytes, {
      name: "ECDH",
      namedCurve: "P-256"
    }, false, []),
    authSecretBytes
  };
}

// node_modules/@block65/webcrypto-web-push/dist/lib/hkdf.js
function createHMAC(data) {
  const keyPromise = crypto.subtle.importKey("raw", data, {
    name: "HMAC",
    hash: "SHA-256"
  }, false, ["sign"]);
  return {
    hash: async (input) => {
      const k = await keyPromise;
      return crypto.subtle.sign("HMAC", k, input);
    }
  };
}
async function hkdf(salt, ikm) {
  const prkhPromise = createHMAC(salt).hash(ikm).then((prk) => createHMAC(prk));
  return {
    extract: async (info, len) => {
      const prkh = await prkhPromise;
      const blocks = await Array.from({ length: Math.ceil(len / 32) }, (_, i) => i).reduce(async (acc, i) => {
        const previous = await acc;
        const hash = await prkh.hash(new Uint8Array([...previous.at(-1) ?? [], ...info, i + 1]));
        return [...previous, new Uint8Array(hash)];
      }, Promise.resolve([]));
      return concatUint8Arrays(blocks).slice(0, len);
    }
  };
}

// node_modules/@block65/webcrypto-web-push/dist/lib/info.js
function createKeyInfo(clientPublic, serverPublic) {
  return new Uint8Array([
    ...stringToUint8Array("WebPush: info\0"),
    ...clientPublic,
    ...serverPublic
  ]);
}
function createInfo(type) {
  return stringToUint8Array(`Content-Encoding: ${type}\0`);
}

// node_modules/@block65/webcrypto-web-push/dist/lib/local-keys.js
async function generateLocalKeys() {
  const keyPair = await crypto.subtle.generateKey({
    name: "ECDH",
    namedCurve: "P-256"
  }, false, ["deriveBits"]);
  return {
    privateKey: keyPair.privateKey,
    publicKeyBytes: new Uint8Array(await crypto.subtle.exportKey("raw", keyPair.publicKey))
  };
}

// node_modules/@block65/webcrypto-web-push/dist/lib/salt.js
async function getSalt() {
  return crypto.getRandomValues(new Uint8Array(16));
}

// node_modules/@block65/webcrypto-web-push/dist/lib/encrypt.js
var recordSize = 4096;
var headerSize = 21 + 65;
var maxPlaintextSize = recordSize - headerSize - 17;
async function encryptNotification(subscription, plaintext, options = {}) {
  invariant(plaintext.byteLength <= maxPlaintextSize, `Payload is ${plaintext.byteLength} bytes, the maximum is ${maxPlaintextSize}`);
  const clientKeys = await deriveClientKeys(subscription);
  const salt = await getSalt();
  const localKeys = await generateLocalKeys();
  const sharedSecret = await crypto.subtle.deriveBits({
    name: "ECDH",
    public: clientKeys.publicKey
  }, localKeys.privateKey, 256);
  const keyInfo = createKeyInfo(clientKeys.publicKeyBytes, localKeys.publicKeyBytes);
  const cekInfo = createInfo("aes128gcm");
  const nonceInfo = createInfo("nonce");
  const ikmHkdf = await hkdf(clientKeys.authSecretBytes, sharedSecret);
  const ikm = await ikmHkdf.extract(keyInfo, 32);
  const messageHkdf = await hkdf(salt, ikm);
  const cekBytes = await messageHkdf.extract(cekInfo, 16);
  const nonceBytes = await messageHkdf.extract(nonceInfo, 12);
  const cekCryptoKey = await crypto.subtle.importKey("raw", cekBytes, {
    name: "AES-GCM",
    length: 128
  }, false, ["encrypt"]);
  const padTo = options.pad ?? true ? maxPlaintextSize : plaintext.byteLength;
  const padded = new Uint8Array(padTo + 1);
  padded.set(plaintext);
  padded[plaintext.byteLength] = 2;
  const encrypted = await crypto.subtle.encrypt({
    name: "AES-GCM",
    iv: nonceBytes
  }, cekCryptoKey, padded);
  return new Uint8Array([
    ...salt,
    ...encodeRecordSize(recordSize),
    localKeys.publicKeyBytes.byteLength,
    ...localKeys.publicKeyBytes,
    ...new Uint8Array(encrypted)
  ]);
}

// node_modules/@block65/webcrypto-web-push/dist/lib/base64.js
function encodeBase64Url(value) {
  return uint8ArrayToBase64(toUint8Array(value), { urlSafe: true });
}
function objectToBase64Url(obj) {
  return encodeBase64Url(stringToUint8Array(JSON.stringify(obj)));
}

// node_modules/@block65/webcrypto-web-push/dist/lib/jwt.js
async function sign(payload, key) {
  const headerStr = objectToBase64Url({
    typ: "JWT",
    alg: "ES256"
  });
  const payloadStr = objectToBase64Url({
    iat: Math.floor(Date.now() / 1e3),
    ...payload
  });
  const dataStr = `${headerStr}.${payloadStr}`;
  const signature = await crypto.subtle.sign({
    name: "ECDSA",
    hash: "SHA-256"
  }, key, stringToUint8Array(dataStr));
  return `${dataStr}.${encodeBase64Url(signature)}`;
}

// node_modules/@block65/webcrypto-web-push/dist/lib/vapid.js
async function vapidHeaders(subscription, vapid) {
  invariant(vapid.subject, "Vapid subject is empty");
  invariant(vapid.privateKey, "Vapid private key is empty");
  invariant(vapid.publicKey, "Vapid public key is empty");
  const endpoint = new URL(subscription.endpoint);
  invariant(endpoint.protocol === "https:", `Subscription endpoint is not https: ${endpoint.protocol}`);
  const vapidPublicKeyBytes = base64ToUint8Array(vapid.publicKey);
  const publicKey = await crypto.subtle.importKey("jwk", {
    kty: "EC",
    crv: "P-256",
    x: encodeBase64Url(vapidPublicKeyBytes.slice(1, 33)),
    y: encodeBase64Url(vapidPublicKeyBytes.slice(33, 65)),
    d: vapid.privateKey
  }, {
    name: "ECDSA",
    namedCurve: "P-256"
  }, false, ["sign"]);
  const jwt = await sign({
    aud: endpoint.origin,
    exp: Math.floor(Date.now() / 1e3) + 12 * 60 * 60,
    sub: vapid.subject
  }, publicKey);
  return {
    headers: {
      authorization: `vapid t=${jwt}, k=${vapid.publicKey}`
    }
  };
}

// node_modules/@block65/webcrypto-web-push/dist/lib/payload.js
async function buildPushPayload(message, subscription, vapid) {
  const { headers: headers2 } = await vapidHeaders(subscription, vapid);
  const body = await encryptNotification(subscription, stringToUint8Array(
    // if its a primitive, convert to string, otherwise stringify
    typeof message.data === "string" || typeof message.data === "number" ? message.data.toString() : JSON.stringify(message.data)
  ));
  return {
    headers: {
      ...headers2,
      ttl: (message.options?.ttl || 60).toString(),
      ...message.options?.urgency && {
        urgency: message.options.urgency
      },
      ...message.options?.topic && {
        topic: message.options.topic
      },
      "content-encoding": "aes128gcm",
      "content-length": body.byteLength.toString(),
      "content-type": "application/octet-stream"
    },
    method: "post",
    body
  };
}

// freshroom.mjs
var endpointOK = (value) => {
  try {
    const u = new URL(value);
    return u.protocol === "https:" && !u.username && !u.password && !u.port && /^(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|([a-z0-9-]+\.)*push\.apple\.com|([a-z0-9-]+\.)*notify\.windows\.com)$/.test(
      u.hostname
    );
  } catch {
    return false;
  }
};
var StudentRoom = class {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = { VAPID_PUBLIC: env.VAPID_PUBLIC, VAPID_PRIVATE: env.VAPID_PRIVATE };
    this.db = ctx.storage.sql;
    this.db.exec(
      "CREATE TABLE IF NOT EXISTS devices(id TEXT PRIMARY KEY, secret TEXT UNIQUE, label TEXT, until INTEGER, allowed INTEGER, sub TEXT)"
    );
    this.db.exec("CREATE TABLE IF NOT EXISTS profile(id INTEGER PRIMARY KEY, data TEXT)");
  }
  rows(q, ...args) {
    return [...this.db.exec(q, ...args)];
  }
  async push(id, raw, code, body, origin) {
    try {
      const sub = JSON.parse(raw);
      if (!endpointOK(sub.endpoint)) return false;
      const payload = await buildPushPayload(
        { data: JSON.stringify({ code, body }), options: { ttl: 86400 } },
        sub,
        { subject: origin, publicKey: this.env.VAPID_PUBLIC, privateKey: this.env.VAPID_PRIVATE }
      );
      const still = this.rows("SELECT id FROM devices WHERE id=? AND sub=? AND allowed=1", id, raw);
      if (!still.length) return false;
      const r = await fetch(sub.endpoint, {
        ...payload,
        redirect: "error",
        signal: AbortSignal.timeout(1e4)
      });
      if ([404, 410].includes(r.status))
        this.db.exec("UPDATE devices SET sub=NULL WHERE id=? AND sub=?", id, raw);
      return r.ok;
    } catch {
      return false;
    }
  }
  async fetch(req) {
    const url = new URL(req.url), [, , code, op] = url.pathname.split("/"), now = Date.now();
    if (url.hostname === "internal.local") {
      if (op !== void 0) return new Response(null, { status: 400 });
      const action = url.pathname.slice(1);
      if (action === "allow" || action === "revoke") await this.ctx.storage.put("enabled", action === "allow");
      return new Response(null, { status: action !== "check" || await this.ctx.storage.get("enabled") ? 204 : 403 });
    }
    if (!this.env.VAPID_PUBLIC || !this.env.VAPID_PRIVATE) {
      this.pendingKeys ??= this.ctx.blockConcurrencyWhile(async () => {
        let keys = await this.ctx.storage.get("pushKeys");
        if (!keys) {
          const pair = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
          const pub = btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.exportKey("raw", pair.publicKey)))).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
          keys = { VAPID_PUBLIC: pub, VAPID_PRIVATE: (await crypto.subtle.exportKey("jwk", pair.privateKey)).d };
          await this.ctx.storage.put("pushKeys", keys);
        }
        this.env = keys;
      });
      await this.pendingKeys;
    }
    const headers2 = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
    const json = (obj, status = 200) => Response.json(obj, { status, headers: headers2 });
    let f;
    try {
      f = await req.json();
      if (!f || typeof f !== "object") throw Error();
    } catch {
      return json({}, 400);
    }
    if (["request", "devices"].includes(op))
      this.db.exec("DELETE FROM devices WHERE allowed=0 AND until<?", now);
    const old = this.rows("SELECT data FROM profile WHERE id=1")[0]?.data;
    if (op === "publish") {
      if (f.code !== code || !Array.isArray(f.history) || !Array.isArray(f.payments) || !Array.isArray(f.results))
        return json({}, 400);
      if (f.disabled) {
        this.db.exec("DELETE FROM profile");
        this.db.exec("DELETE FROM devices");
        return new Response(null, { status: 204 });
      }
      const saved = JSON.stringify(f);
      if (old !== saved) {
        this.db.exec("INSERT OR REPLACE INTO profile VALUES(1,?)", saved);
        if (old) {
          const prev = JSON.parse(old);
          const changed = (k) => JSON.stringify(prev[k]) !== JSON.stringify(f[k]);
          const body = changed("results") ? "تم تحديث نتائج الاختبارات" : changed("payments") ? "تم تحديث سجل المصروفات" : changed("history") ? f.history.filter((x) => x.closed).length > prev.history.filter((x) => x.closed).length ? "تقرير الحصة متاح الآن" : "تم تحديث سجل الحضور" : ["parentNote", "schedule", "group", "grade", "due", "balance", "name"].some(changed) ? "تم تحديث بيانات الطالب" : null;
          if (body)
            this.ctx.waitUntil(
              Promise.allSettled(
                this.rows("SELECT id,sub FROM devices WHERE allowed=1 AND sub IS NOT NULL").map(
                  (x) => this.push(x.id, x.sub, code, body, url.origin)
                )
              )
            );
        }
      }
      return new Response(null, { status: 204 });
    }
    if (op === "devices")
      return json({
        published: !!old,
        items: this.rows(
          "SELECT id,label,allowed,sub IS NOT NULL AS enabled FROM devices ORDER BY allowed, until DESC"
        )
      });
    if (!old) return json({ inactive: true });
    if (op === "remove" || op === "allow") {
      if (typeof f.id !== "string") return json({}, 400);
      if (op === "remove") this.db.exec("DELETE FROM devices WHERE id=?", f.id);
      else if (!this.rows("UPDATE devices SET allowed=1 WHERE id=? AND until>=? RETURNING id", f.id, now).length)
        return json({}, 409);
      return json({ ok: true });
    }
    const secret = req.headers.get("cookie")?.match(/(?:^|;\s*)__Host-family=([a-f0-9-]{36})(?:;|$)/)?.[1] || crypto.randomUUID();
    const digest = Array.from(
      new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(secret))),
      (n) => n.toString(16).padStart(2, "0")
    ).join("");
    const dev = this.rows("SELECT * FROM devices WHERE secret=?", digest)[0];
    if (!dev?.allowed) {
      if (dev && dev.until >= now) return json({ label: dev.label });
      if (op !== "request") return json({ locked: true });
      if (!old || this.rows("SELECT count(*) AS n FROM devices WHERE allowed=0")[0].n >= 12)
        return json({ locked: true }, 409);
      const label = crypto.randomUUID().slice(0, 8).toUpperCase();
      this.db.exec(
        "INSERT INTO devices VALUES(?,?,?,?,0,NULL)",
        crypto.randomUUID(),
        digest,
        label,
        now + 9e5
      );
      headers2["Set-Cookie"] = "__Host-family=" + secret + "; Secure; HttpOnly; SameSite=Strict; Path=/; Max-Age=31536000";
      return json({ label });
    }
    if (op === "status" || op === "request")
      return json({
        profile: JSON.parse(old),
        publicKey: this.env.VAPID_PUBLIC,
        enabled: !!dev.sub
      });
    if (op === "unsubscribe") {
      this.db.exec("UPDATE devices SET sub=NULL WHERE id=?", dev.id);
      return json({ ok: true });
    }
    if (op === "subscribe") {
      if (!endpointOK(f.endpoint) || !f.keys?.p256dh || !f.keys.auth || JSON.stringify(f).length > 4500)
        return json({}, 400);
      const raw = JSON.stringify(f);
      this.db.exec("UPDATE devices SET sub=? WHERE id=?", raw, dev.id);
      const ok = await this.push(dev.id, raw, code, "تم تفعيل إشعارات متابعة الطالب", url.origin);
      if (!ok) this.db.exec("UPDATE devices SET sub=NULL WHERE id=? AND sub=?", dev.id, raw);
      return json({ ok }, ok ? 200 : 502);
    }
    return json({}, 403);
  }
};

// fresh.mjs
var headers = {
  "Cache-Control": "no-store",
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
  "Content-Security-Policy": "default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; connect-src 'self'; worker-src 'self'; manifest-src 'self'; img-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'"
};
var reply = (body, type) => new Response(body, {
  headers: {
    ...headers,
    "Cache-Control": type === "text/html" ? "no-store" : "public,max-age=3600",
    "Content-Type": type + "; charset=utf-8"
  }
});
var fresh_default = {
  async fetch(req, env) {
    const u = new URL(req.url), p = u.pathname;
    if (req.method === "GET") {
      if (p === "/center/pair") return reply(pairing_default, "text/html");
      if (p === "/sw.js") return reply(sw_default, "text/javascript");
      if (p === "/icon.svg")
        return reply(
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="22" fill="#195b47"/><path d="M16 29L50 38L84 29V73L50 82L16 73Z" fill="#ffdfad"/><path d="M50 38V82" stroke="#195b47" stroke-width="5"/></svg>',
          "image/svg+xml"
        );
      const manifest = p.match(/^\/manifest\/([A-Za-z0-9_-]{1,64})$/);
      if (manifest)
        return reply(
          JSON.stringify({
            name: "متابعة الطالب " + manifest[1],
            short_name: "متابعة " + manifest[1],
            lang: "ar",
            dir: "rtl",
            start_url: "/" + manifest[1],
            id: "/" + manifest[1],
            scope: "/",
            display: "standalone",
            theme_color: "#195b47",
            background_color: "#f6f6ef",
            icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }]
          }),
          "application/manifest+json"
        );
      if (/^\/[a-zA-Z0-9_-]{1,64}$/.test(p))
        return reply(
          parent_default.replace("</head>", '<link rel="manifest" href="/manifest' + p + '"></head>'),
          "text/html"
        );
      return reply('<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>كارت غير نشط</title><body style="margin:0;background:#f4f7f5;display:grid;place-items:center;height:100vh;font:16px Tahoma;color:#263b36"><main style="padding:32px;background:white;border-radius:22px;text-align:center"><h1>كارت غير نشط</h1><p>راجع كود الطالب أو تواصل مع إدارة المركز.</p></main></body></html>', "text/html");
    }
    const admin = env.PUBLISH_TOKEN, auth = req.headers.get("authorization") || "";
    const configured = typeof admin === "string" && admin.length >= 20;
    const fail = (status) => new Response(null, { status });
    const device = (id, op) => env.ROOM.get(env.ROOM.idFromName("!computer:" + id)).fetch("https://internal.local/" + op, { method: "POST" });
    if (req.method === "POST" && ["/center/allow", "/center/revoke"].includes(p)) {
      if (!configured) return fail(503);
      if (req.headers.get("origin") !== u.origin || auth !== "Bearer " + admin) return fail(403);
      const id = (await req.json().catch(() => null))?.id;
      if (typeof id !== "string" || !/^[a-f0-9]{64}$/.test(id)) return fail(400);
      return device(id, p.split("/")[2]);
    }
    async function authorized() {
      if (!configured) return false;
      if (auth === "Bearer " + admin) return true;
      if (!/^Bearer pc_[a-f0-9]{64}$/.test(auth)) return false;
      const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(auth.slice(7)));
      const id = Array.from(new Uint8Array(hash), (v) => v.toString(16).padStart(2, "0")).join("");
      return (await device(id, "check")).status === 204;
    }
    if (p === "/center/check" && req.method === "POST")
      return !configured ? fail(503) : await authorized() ? Response.json({ service: "center-v1", approved: true }) : fail(403);
    const m = p.match(
      /^\/api\/([A-Za-z0-9_-]{1,64})\/(publish|devices|allow|remove|status|request|subscribe|unsubscribe)$/
    );
    if (!m || req.method !== "POST") return new Response(null, { status: 404 });
    if (!configured)
      return new Response(null, { status: 503 });
    if (["publish", "devices", "allow", "remove"].includes(m[2])) {
      if (!await authorized())
        return new Response(null, { status: 403 });
    } else if (req.headers.get("origin") !== u.origin || req.headers.get("x-family") !== "1")
      return new Response(null, { status: 403 });
    if (Number(req.headers.get("content-length") || 0) > (m[2] === "publish" ? 1e6 : 5e3))
      return new Response(null, { status: 413 });
    const target = env.ROOM.get(env.ROOM.idFromName(m[1]));
    const forwarded = new Request(req);
    forwarded.headers.delete("authorization");
    return target.fetch(forwarded);
  }
};
export {
  StudentRoom,
  fresh_default as default
};
