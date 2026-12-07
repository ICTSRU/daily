/* =====================================================================
   v5.1 — Arabic interface (عربي) + dark mode
   The page is written in English; when Arabic is chosen, this layer translates the interface in place
   (text, placeholders, tooltips, dropdown labels, toasts, confirmations) and switches the layout to RTL.
   Data typed by people (service names, notes, names) and the values saved to the Sheet stay unchanged.
   Switching back restores the original English exactly. Preferences are kept in this browser.
   ===================================================================== */
const AR = {
  // header / navigation
  'ICTD Daily Check Report':'تقرير الفحص اليومي — تقنية المعلومات',
  'Sulaiman Al Rajhi University — Executive Directorate of Communications & Information Technology':'جامعة سليمان الراجحي — الإدارة التنفيذية للاتصالات وتقنية المعلومات',
  'Submit Daily Check':'إدخال الفحص اليومي','Dashboard':'لوحة المؤشرات','Daily Report':'التقرير اليومي','Users & Permissions':'المستخدمون والصلاحيات',
  'Signed in with your university Google account':'تم الدخول بحساب الجامعة في Google',
  'Admin':'مشرف','Editor':'محرر','Viewer':'مطّلع','Owner':'المالك','You':'أنت',
  'this browser only':'هذا المتصفح فقط','Connect':'ربط',
  'Not connected — entries are saved in':'غير متصل — تُحفظ الإدخالات في','. Click':'. اضغط','and paste the Google Sheet Web App URL.':'والصق رابط تطبيق Google Sheet.',
  '🔒 Secure access — signed in as':'🔒 دخول آمن — مسجّل باسم','· every save is stored in Google Sheet':'· يُحفظ كل إدخال في Google Sheet',
  // submit form
  'Daily Health Check':'الفحص اليومي للخدمات',
  "One entry per unit per day. The checklist is prefilled from the unit's last report — change only what differs today, then save. Saving again for the same unit and day overwrites the earlier entry.":'إدخال واحد لكل وحدة في اليوم. تُعبَّأ القائمة من آخر تقرير للوحدة — غيّر ما اختلف اليوم فقط ثم احفظ. الحفظ مرة أخرى لنفس الوحدة واليوم يستبدل السابق.',
  'Day-Date':'اليوم والتاريخ','Get from Sheet':'جلب من Sheet','Get the saved report for this day from the Google Sheet':'جلب التقرير المحفوظ لهذا اليوم من Google Sheet',
  'Unit':'الوحدة','Check Time':'وقت الفحص','Overall (automatic):':'الحالة العامة (تلقائية):','All Normal':'الكل طبيعي','Set every item to Normal':'تعيين كل العناصر إلى طبيعي',
  'Restore a saved day:':'استعادة يوم محفوظ:','Saved reports':'التقارير المحفوظة','Copy to today':'نسخ إلى اليوم','Delete entry':'حذف الإدخال',
  'A report for this unit and day is already saved. Saving will overwrite it.':'يوجد تقرير محفوظ لهذه الوحدة وهذا اليوم. الحفظ سيستبدله.',
  'Daily Summary & Team':'الملخص اليومي والفريق','Daily summary and team':'الملخص اليومي والفريق',
  'Main Tasks Today':'مهام اليوم الرئيسية','Add task':'إضافة مهمة','Hot Issues Yesterday':'أهم مسائل الأمس','Add issue':'إضافة مسألة','Notes':'ملاحظات',
  'e.g., Exam Center plugin':'مثال: إضافة مركز الاختبارات','e.g., Storage latency on cluster B':'مثال: بطء التخزين في Cluster B','e.g., All VMs are healthy, all systems working fine.':'مثال: كل الأجهزة الافتراضية سليمة وجميع الأنظمة تعمل.',
  'Remove':'إزالة','Screenshots / Images':'لقطات الشاشة / الصور',
  'PRTG graphs or any screenshot. Choose an image, or click a row and paste a screenshot with':'رسوم PRTG أو أي لقطة شاشة. اختر صورة، أو اضغط على صف والصق اللقطة بـ',
  '. Images are stored in Google Drive.':'. تُحفظ الصور في Google Drive.','Paste or':'الصق أو','choose image':'اختر صورة','Choose image':'اختيار صورة','No image yet':'لا توجد صورة بعد','Add image':'إضافة صورة',
  'Click here, then paste a screenshot (Ctrl+V)':'اضغط هنا ثم الصق لقطة الشاشة (Ctrl+V)','Image type':'نوع الصورة','Caption (e.g., Internet traffic 08:00–10:00)':'وصف (مثال: حركة الإنترنت 08:00–10:00)','Caption':'الوصف','Remove image':'إزالة الصورة',
  'Firewall':'الجدار الناري','Wireless / WLC':'اللاسلكي / WLC','Switch / Core':'المحوّلات / Core','Other':'أخرى',
  'Documents':'المستندات','PDF · Word · Excel':'PDF · Word · Excel',
  "Attach reports, logs or exports for today's check (up to 10 MB each). Choose files or drag them onto this panel. Files are stored in Google Drive.":'أرفق التقارير أو السجلات أو الملفات المُصدَّرة لفحص اليوم (حتى 10 ميجابايت لكل ملف). اختر الملفات أو اسحبها إلى هذا القسم. تُحفظ الملفات في Google Drive.',
  'No documents attached — click':'لا توجد مستندات مرفقة — اضغط','Add document':'إضافة مستند','or drop PDF / Word / Excel files here.':'أو أسقط ملفات PDF / Word / Excel هنا.',
  'Description (e.g., Backup report, Vendor SLA)':'الوصف (مثال: تقرير النسخ الاحتياطي، اتفاقية مستوى الخدمة)','Document description':'وصف المستند','Replace':'استبدال','Remove document':'إزالة المستند',
  'Uploading…':'جارٍ الرفع…','Saved to Google Drive':'حُفظ في Google Drive','Attached':'مرفق','Upload failed':'فشل الرفع',
  'Events / 7 AM Morning Support':'الفعاليات / الدعم الصباحي 7 ص','— Select team member —':'— اختر عضو الفريق —','Other (type name)…':'أخرى (اكتب الاسم)…','Add team member':'إضافة عضو',
  'Team member':'عضو الفريق','Type the name':'اكتب الاسم','Other name':'اسم آخر','Task / event (optional, e.g., 7 AM support, Orientation Day)':'المهمة / الفعالية (اختياري، مثال: دعم 7 ص، اليوم التعريفي)','Task or event':'المهمة أو الفعالية',
  'Team Members Not Available Today':'أعضاء الفريق غير المتواجدين اليوم','— Reason —':'— السبب —','Team member name':'اسم عضو الفريق','Reason':'السبب','Note (optional, e.g., back on 08 Oct)':'ملاحظة (اختياري، مثال: يعود 08 أكتوبر)','Note':'ملاحظة',
  'Annual Leave':'إجازة سنوية','Sick Leave':'إجازة مرضية','Emergency Leave':'إجازة اضطرارية','Training / Course':'تدريب / دورة','Business Trip / Mission':'انتداب / مهمة عمل','Remote / Off-site':'عن بُعد / خارج الموقع','Late':'متأخر',
  'Cisco Handheld Phones — status per team member':'هواتف Cisco اللاسلكية — الحالة لكل عضو','All working':'الكل يعمل','Set every phone that has no status yet to Working':'تعيين كل هاتف بلا حالة إلى «يعمل»',
  '— Phone status —':'— حالة الهاتف —','Working':'يعمل','Battery / charging issue':'مشكلة بطارية / شحن','Not charging':'لا يشحن','No signal / registration issue':'لا توجد إشارة / مشكلة تسجيل',
  'Damaged / not working':'تالف / لا يعمل','Under repair / replacement':'قيد الإصلاح / الاستبدال','Not checked — member absent':'لم يُفحص — العضو غائب','No device assigned':'لا يوجد جهاز مخصص',
  'Fixed DSSC roster — the name and extension are set in the platform':'قائمة DSSC الثابتة — الاسم والتحويلة مُعرَّفان في المنصة','Fixed DSSC roster':'قائمة DSSC الثابتة',
  'Ext. / device ID':'التحويلة / رقم الجهاز','Extension or device ID':'التحويلة أو رقم الجهاز','Phone status':'حالة الهاتف','Note (optional, e.g., ticket #, spare issued)':'ملاحظة (اختياري، مثال: رقم البلاغ، صُرف بديل)',
  'Service / Device':'الخدمة / الجهاز','URL / Address':'الرابط / العنوان','Operation State':'حالة التشغيل','Operation state':'حالة التشغيل','SSL Expiry':'انتهاء SSL','SSL expiry':'انتهاء SSL',
  'Service name':'اسم الخدمة','Edit URL':'تعديل الرابط','URL / address':'الرابط / العنوان','URL':'الرابط','Remove item':'إزالة العنصر','Add new group':'إضافة مجموعة جديدة','Expired':'منتهي',
  'Submitted By':'أُرسل بواسطة','— Select —':'— اختر —','Save Daily Check':'حفظ الفحص اليومي','Reset to Template':'إعادة إلى القالب',
  'Normal':'طبيعي','Minor':'بسيط','Major':'كبير','Critical':'حرج','No report':'لا يوجد تقرير','Not reported':'لم يُبلَّغ','None':'لا يوجد',
  // dashboard
  'Daily Dashboard':'لوحة المؤشرات اليومية','Status of every checked service for the selected day. Use the arrows to step through days that have reports, or pick any date.':'حالة كل خدمة تم فحصها في اليوم المحدد. استخدم الأسهم للتنقل بين الأيام التي لها تقارير، أو اختر أي تاريخ.',
  'Today':'اليوم','Refresh':'تحديث','Previous report day':'يوم التقرير السابق','Next report day':'يوم التقرير التالي',
  'Units Reported':'الوحدات المُبلِّغة','Items Checked':'العناصر المفحوصة','SSL ≤ 60 days':'SSL ≤ 60 يومًا','Details':'التفاصيل','Show the list behind this number':'عرض القائمة خلف هذا الرقم','Close':'إغلاق',
  'Unit Status':'حالة الوحدات','Exceptions:':'الاستثناءات:','Cisco handheld phones:':'هواتف Cisco اللاسلكية:','Open / edit':'فتح / تعديل','Main tasks:':'المهام الرئيسية:','Not available today:':'غير متواجدين اليوم:',
  'Events / 7 AM support:':'الفعاليات / الدعم الصباحي:','Hot issues:':'أهم المسائل:','Notes:':'ملاحظات:','No report for this day':'لا يوجد تقرير لهذا اليوم','Daily report':'التقرير اليومي',
  'Exceptions (everything not Normal)':'الاستثناءات (كل ما ليس طبيعيًا)','State':'الحالة','Group':'المجموعة','Open for':'مفتوح منذ','Service':'الخدمة','Expiry Date':'تاريخ الانتهاء','Days Left':'الأيام المتبقية','Source':'المصدر',
  'SSL Certificate Watch (next 90 days)':'متابعة شهادات SSL (الـ 90 يومًا القادمة)','Status Trend — last 14 working days':'اتجاه الحالة — آخر 14 يوم عمل',
  'Overall status per unit by day (Sun–Thu, plus any other day with a report). Click a dot or a date to open that day.':'الحالة العامة لكل وحدة يوميًا (الأحد–الخميس، وأي يوم آخر به تقرير). اضغط على نقطة أو تاريخ لفتح ذلك اليوم.',
  'Service Health History':'سجل صحة الخدمات','Only services with issues in this period':'الخدمات التي بها مشكلات في هذه الفترة فقط',
  'Status':'الحالة','Items':'العناصر','Submitted by':'أُرسل بواسطة','Saved':'وقت الحفظ','Open card':'فتح البطاقة','(owner)':'(المسؤول)','Since':'منذ','Today ':'اليوم ',
  'No exceptions — everything is Normal.':'لا توجد استثناءات — كل شيء طبيعي.',
  // report
  'The full daily health check for a chosen day, in the same layout as the email — ready to print or save as PDF.':'الفحص اليومي الكامل ليوم محدد، بنفس تنسيق البريد — جاهز للطباعة أو الحفظ PDF.',
  'Print / Save as PDF':'طباعة / حفظ PDF','Daily Health Check Report':'تقرير الفحص اليومي للخدمات','Not submitted':'لم يُرسَل','Day-Date:':'اليوم والتاريخ:','Check time:':'وقت الفحص:','Submitted by:':'أُرسل بواسطة:',
  'Service / Device Name':'اسم الخدمة / الجهاز','All team members available':'جميع أعضاء الفريق متواجدون','Team Member':'عضو الفريق','Ext. / Device':'التحويلة / الجهاز','Phone Status':'حالة الهاتف',
  'Valid':'ساري','expired':'منتهي','General:':'عام:','Main Tasks':'المهام الرئيسية','Hot Issues':'أهم المسائل','Attached Documents':'المستندات المرفقة','Team Members Not Available':'أعضاء الفريق غير المتواجدين',
  'Department of Communications and Information Technology':'إدارة الاتصالات وتقنية المعلومات',
  // users & permissions
  'Who can sign in and what they can do. Changes apply within about 2 minutes. The list is the':'من يمكنه الدخول وما الذي يمكنه فعله. تسري التغييرات خلال دقيقتين تقريبًا. القائمة هي تبويب',
  'tab of the Google Sheet; every permission is checked again on the server.':'في Google Sheet، وتُتحقَّق كل صلاحية مرة أخرى على الخادم.',
  'Everything, for all units, plus this Users & Permissions panel':'كل الصلاحيات لكل الوحدات، مع لوحة المستخدمين والصلاحيات',
  'Submit, edit, delete and attach files for the selected units; Dashboard and Report':'إدخال وتعديل وحذف وإرفاق ملفات للوحدات المحددة؛ ولوحة المؤشرات والتقرير',
  'Dashboard and Daily Report only (read-only)':'لوحة المؤشرات والتقرير اليومي فقط (اطلاع)',
  'All roles':'كل الأدوار','Admins':'المشرفون','Editors':'المحررون','Viewers':'المطّلعون','Inactive':'غير نشط','Save all changes (':'حفظ كل التغييرات (','Import team directory':'استيراد دليل الفريق','Add user':'إضافة مستخدم','Add':'إضافة',
  'Search name, e-mail or notes…':'ابحث بالاسم أو البريد أو الملاحظات…','Search users':'بحث المستخدمين','Filter by role':'تصفية حسب الدور','E-mail':'البريد الإلكتروني','Full name':'الاسم الكامل','Name':'الاسم','Role':'الدور','Notes (optional)':'ملاحظات (اختياري)',
  'Import from the ITOC Team Directory':'الاستيراد من دليل فريق ITOC','Suggested from each member\'s sector:':'مقترح حسب قطاع كل عضو:','Cancel':'إلغاء','Import selected (':'استيراد المحدد (',
  'Units — can edit':'الوحدات — صلاحية التعديل','Active':'نشط','Last sign-in':'آخر دخول','All units':'كل الوحدات','All':'الكل','Read-only':'اطلاع فقط','Never':'لم يدخل','Save':'حفظ','Save this user':'حفظ هذا المستخدم','Remove this user':'إزالة هذا المستخدم',
  'Units this user can edit':'الوحدات التي يمكن لهذا المستخدم تعديلها','Active — can sign in':'نشط — يمكنه الدخول','Inactive — cannot sign in':'غير نشط — لا يمكنه الدخول','Select all':'تحديد الكل',
  'Sector · Title':'القطاع · المسمى','New':'جديد','Already listed — tick to update':'موجود مسبقًا — حدّد للتحديث','No e-mail — cannot sign in':'لا يوجد بريد — لا يمكنه الدخول','Units':'الوحدات','Loading users…':'جارٍ تحميل المستخدمين…',
  'No user matches the filter.':'لا يوجد مستخدم يطابق التصفية.','No users yet — add one or import the team directory.':'لا يوجد مستخدمون بعد — أضف مستخدمًا أو استورد دليل الفريق.',
  'Chief Executive (CIO)':'الرئيس التنفيذي','IT Operations Manager':'مدير التشغيل','Networks & Cybersecurity Manager':'مدير الشبكات والأمن السيبراني','Digital Support & Services Center Manager':'مدير مركز الدعم والخدمات الرقمية',
  'Application Developer':'مطور تطبيقات','Technical Support — E-Learning':'مسؤول الدعم الفني — التعليم الإلكتروني','Technical Support Officer':'مسؤول الدعم الفني','Technical Support — Audio-Visual':'مسؤول الدعم الفني — الصوتيات والمرئيات',
  'Technical Support — Female Campus':'مسؤول الدعم الفني — شطر الطالبات','Audio-Visual Technician':'فني صوتيات ومرئيات',
  // footer / misc
  'For Support:':'للدعم:','Dial':'اتصل على','or':'أو','Send email to:':'أرسل بريدًا إلى:','star':'نجمة','Back to top':'العودة للأعلى','ITOC — IT Operations Center · Forms':'ITOC — مركز عمليات تقنية المعلومات · النماذج','ITOC — IT Operations Center':'ITOC — مركز عمليات تقنية المعلومات',
  // toasts
  'Please choose the day.':'يرجى اختيار اليوم.','Please select who is submitting.':'يرجى اختيار مُرسل التقرير.','The checklist is empty.':'قائمة الفحص فارغة.','Choose a Day-Date first.':'اختر اليوم والتاريخ أولًا.',
  'Please wait — an image is still uploading.':'يرجى الانتظار — ما زالت صورة قيد الرفع.','Please wait — a document is still uploading.':'يرجى الانتظار — ما زال مستند قيد الرفع.',
  'Could not save. Please try again.':'تعذّر الحفظ. يرجى المحاولة مرة أخرى.','Could not delete.':'تعذّر الحذف.','Could not load data from the Google Sheet. Check your connection.':'تعذّر تحميل البيانات من Google Sheet. تحقّق من الاتصال.',
  'No earlier reports.':'لا توجد تقارير أقدم.','No later reports.':'لا توجد تقارير أحدث.','You have read-only access to this unit.':'لديك صلاحية اطلاع فقط على هذه الوحدة.','Every phone already has a status':'كل الهواتف لديها حالة بالفعل',
  'No unit selected — set to All units':'لم تُحدَّد وحدة — تم التعيين إلى كل الوحدات','Please choose an image file.':'يرجى اختيار ملف صورة.','Only PDF, Word or Excel files.':'ملفات PDF أو Word أو Excel فقط.',
  'That does not look like an Apps Script Web App URL.':'لا يبدو هذا رابط تطبيق Apps Script.',
  // confirmations
  'Reset the checklist to the standard template?':'إعادة قائمة الفحص إلى القالب الأساسي؟','You have unsaved changes on the form. Discard them?':'لديك تغييرات غير محفوظة في النموذج. هل تريد تجاهلها؟',
  'You have unsaved changes. Discard them and load the selected unit/day?':'لديك تغييرات غير محفوظة. تجاهلها وتحميل الوحدة/اليوم المحدد؟','Discard unsaved changes?':'تجاهل التغييرات غير المحفوظة؟',
  // units
  'DSSC — Digital Services and Support Center':'DSSC — مركز الدعم والخدمات الرقمية','AAU — Application and Automation Unit':'AAU — وحدة التطبيقات والأتمتة','NSU — Network and Security Unit':'NSU — وحدة الشبكات والأمن',
  'Digital Services and Support Center':'مركز الدعم والخدمات الرقمية','Application and Automation Unit':'وحدة التطبيقات والأتمتة','Network and Security Unit':'وحدة الشبكات والأمن',
  // toggles
  'Switch to Arabic':'التبديل إلى العربية','Dark mode':'الوضع الداكن','Light mode':'الوضع الفاتح'
};
const AR_FRAG = [   // translated inside dynamic strings (dates, unit names, statuses) — longest first
  ['Digital Services and Support Center','مركز الدعم والخدمات الرقمية'],['Application and Automation Unit','وحدة التطبيقات والأتمتة'],['Network and Security Unit','وحدة الشبكات والأمن'],
  ['Not checked — member absent','لم يُفحص — العضو غائب'],['Battery / charging issue','مشكلة بطارية / شحن'],['No signal / registration issue','لا توجد إشارة / مشكلة تسجيل'],['Damaged / not working','تالف / لا يعمل'],
  ['Under repair / replacement','قيد الإصلاح / الاستبدال'],['No device assigned','لا يوجد جهاز مخصص'],['Not charging','لا يشحن'],
  ['Not reported','لم يُبلَّغ'],['No report','لا يوجد تقرير'],['All units','كل الوحدات'],['Read-only','اطلاع فقط'],
  ['Sunday','الأحد'],['Monday','الإثنين'],['Tuesday','الثلاثاء'],['Wednesday','الأربعاء'],['Thursday','الخميس'],['Friday','الجمعة'],['Saturday','السبت'],
  ['January','يناير'],['February','فبراير'],['March','مارس'],['April','أبريل'],['May','مايو'],['June','يونيو'],['July','يوليو'],['August','أغسطس'],['September','سبتمبر'],['October','أكتوبر'],['November','نوفمبر'],['December','ديسمبر'],
  ['Sun','الأحد'],['Mon','الإثنين'],['Tue','الثلاثاء'],['Wed','الأربعاء'],['Thu','الخميس'],['Fri','الجمعة'],['Sat','السبت'],
  ['Jan','يناير'],['Feb','فبراير'],['Mar','مارس'],['Apr','أبريل'],['Jun','يونيو'],['Jul','يوليو'],['Aug','أغسطس'],['Sep','سبتمبر'],['Oct','أكتوبر'],['Nov','نوفمبر'],['Dec','ديسمبر'],
  ['Normal','طبيعي'],['Minor','بسيط'],['Major','كبير'],['Critical','حرج'],['Working','يعمل'],['Admin','مشرف'],['Editor','محرر'],['Viewer','مطّلع']
];
const FRAG_RE = new RegExp('\\b(' + AR_FRAG.map(f=>f[0].replace(/[.*+?^${}()|[\]\\/]/g,'\\$&')).join('|') + ')\\b', 'g');
const FRAG_MAP = Object.fromEntries(AR_FRAG);
const frag = s => String(s).replace(FRAG_RE, m=>FRAG_MAP[m]);
const DATE_RE = /\b(Sun|Mon|Tue|Wed|Thu|Fri|Sat)(day|nesday|sday|urday|rsday)?\b|\b\d{1,2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\b/;
const AR_PATTERNS = [
  [/^(Normal|Minor|Major|Critical): (\d+)$/, (m,a,n)=>frag(a)+': '+n],
  [/^(Normal|Minor|Major|Critical) (\d+)$/, (m,a,n)=>frag(a)+' '+n],
  [/^— (\d+) saved reports? for (.+) —$/, (m,n,u)=>'— '+n+' '+(n==='1'?'تقرير محفوظ':'تقارير محفوظة')+' لـ '+frag(u)+' —'],
  [/^No saved reports yet for (.+)$/, (m,u)=>'لا توجد تقارير محفوظة بعد لـ '+frag(u)],
  [/^New entry — prefilled from the last report \((.+)\)\. Statuses and notes are carried over — update anything that changed today\.$/, (m,d)=>'إدخال جديد — مُعبّأ من آخر تقرير ('+frag(d)+'). نُقلت الحالات والملاحظات — حدّث ما تغيّر اليوم.'],
  [/^New entry — standard template\.?(.*)$/, (m,r)=>'إدخال جديد — القالب الأساسي.'+r],
  [/^(\d+) items?$/, (m,n)=>n+' '+(n==='1'?'عنصر':'عناصر')],
  [/^Add item to (.+)$/, (m,g)=>'إضافة عنصر إلى '+g],
  [/^Open (.+) in a new tab$/, (m,u)=>'فتح '+u+' في تبويب جديد'],
  [/^(\d+) working$/, (m,n)=>n+' يعمل'], [/^(\d+) to set$/, (m,n)=>n+' بلا حالة'], [/^of (\d+) phones$/, (m,n)=>'من '+n+' هاتف'],
  [/^(\d+) issue$/, (m,n)=>n+' مشكلة'], [/^(\d+) not working$/, (m,n)=>n+' لا يعمل'], [/^(\d+) not checked \/ no device$/, (m,n)=>n+' لم يُفحص / بلا جهاز'],
  [/^(\d+)\/(\d+) working(.*)$/, (m,a,b,r)=>a+'/'+b+' يعمل'+frag(r)],
  [/^Cisco Handheld Phones — (\d+)\/(\d+) working(.*)$/, (m,a,b,r)=>'هواتف Cisco اللاسلكية — '+a+'/'+b+' يعمل'+frag(r)],
  [/^Cisco Handheld Phones — not recorded$/, ()=>'هواتف Cisco اللاسلكية — غير مسجّلة'],
  [/^Cisco Handheld Phones: set a status for (.+) \(or use “All working”\)\.$/, (m,n)=>'هواتف Cisco: حدّد حالة لكل من '+n+' (أو استخدم «الكل يعمل»).'],
  [/^Valid · (\d+)d$/, (m,n)=>'ساري · '+n+' يوم'], [/^Expires in (\d+)d$/, (m,n)=>'ينتهي خلال '+n+' يوم'], [/^(\d+) days$/, (m,n)=>n+' يوم'],
  [/^Submitted by (.+?)(?: · saved (.+))?$/, (m,b,t)=>'أُرسل بواسطة '+b+(t?' · حُفظ '+frag(t):'')],
  [/^(\d+) report days?$/, (m,n)=>n+' يوم تقرير'], [/^since (.+)$/, (m,d)=>'منذ '+frag(d)],
  [/^(\d+) report-days · since (.+)$/, (m,n,d)=>n+' يوم تقرير · منذ '+frag(d)],
  [/^Units reported — (\d+) of (\d+)$/, (m,a,b)=>'الوحدات المُبلِّغة — '+a+' من '+b],
  [/^Items checked — (\d+)$/, (m,n)=>'العناصر المفحوصة — '+n],
  [/^(Normal|Minor|Major|Critical) items — (\d+)$/, (m,a,n)=>'عناصر '+frag(a)+' — '+n],
  [/^No (Normal|Minor|Major|Critical) items on this day\.$/, (m,a)=>'لا توجد عناصر '+frag(a)+' في هذا اليوم.'],
  [/^SSL certificates expiring within 60 days — (\d+)$/, (m,n)=>'شهادات SSL التي تنتهي خلال 60 يومًا — '+n],
  [/^No certificate expires within 60 days of this day\.$/, ()=>'لا توجد شهادة تنتهي خلال 60 يومًا من هذا اليوم.'],
  [/^No reports for this day\.$/, ()=>'لا توجد تقارير لهذا اليوم.'],
  [/^(\d+)\/(\d+) units reported · (\d+) items checked$/, (m,a,b,n)=>a+'/'+b+' وحدات أرسلت تقريرها · '+n+' عنصر مفحوص'],
  [/^No daily check received from (.+) for this day\.$/, (m,u)=>'لم يُستلم فحص يومي من '+frag(u)+' لهذا اليوم.'],
  [/^(\d+) users?$/, (m,n)=>n+' مستخدم'], [/^(\d+) admin$/, (m,n)=>n+' مشرف'], [/^(\d+) editor$/, (m,n)=>n+' محرر'], [/^(\d+) viewer$/, (m,n)=>n+' مطّلع'], [/^(\d+) inactive$/, (m,n)=>n+' غير نشط'],
  [/^in file: (.+)$/, (m,n)=>'في الملف: '+n],
  [/^(Admin|Editor|Viewer) — (.+)$/, (m,r,d)=>frag(r)+' — '+(AR[d]||frag(d))],
  [/^Saved( to Google Sheet)?: (.+) — (.+) \((.+)\)$/, (m,g,u,d,s)=>'تم الحفظ'+(g?' في Google Sheet':'')+': '+frag(u)+' — '+frag(d)+' ('+frag(s)+')'],
  [/^Loaded (.+) — (.+) from the Google Sheet\.$/, (m,u,d)=>'تم تحميل '+frag(u)+' — '+frag(d)+' من Google Sheet.'],
  [/^Deleted (.+) — (.+)$/, (m,u,d)=>'تم حذف '+frag(u)+' — '+frag(d)],
  [/^No (.+) report in the Sheet for (.+?)(?: \(saved: (.+)\))?\.$/, (m,u,d,l)=>'لا يوجد تقرير '+frag(u)+' في Sheet لـ '+frag(d)+(l?' (المحفوظ: '+frag(l)+')':'')+'.'],
  [/^(\d+) phones? set to Working$/, (m,n)=>'تم تعيين '+n+' هاتف إلى «يعمل»'],
  [/^Saved (\d+) users?$/, (m,n)=>'تم حفظ '+n+' مستخدم'],
  [/^Saved: (.+) — (Admin|Editor|Viewer)(.*)$/, (m,n,r,x)=>'تم الحفظ: '+n+' — '+frag(r)+frag(x)],
  [/^Added (.+) as (Admin|Editor|Viewer)$/, (m,n,r)=>'تمت إضافة '+n+' بدور '+frag(r)],
  [/^Removed (.+)$/, (m,n)=>'تمت إزالة '+n],
  [/^Team directory imported — (\d+) added, (\d+) updated$/, (m,a,u)=>'تم استيراد دليل الفريق — '+a+' إضافة، '+u+' تحديث'],
  [/^(.+) is already on the list — edit the row instead\.$/, (m,e)=>e+' موجود في القائمة — عدّل الصف بدلًا من ذلك.'],
  [/^Only PDF, Word or Excel files: (.+)$/, (m,f)=>'ملفات PDF أو Word أو Excel فقط: '+f],
  [/^E-mail must end with @sr\.edu\.sa — (.+)$/, (m,e)=>'يجب أن ينتهي البريد بـ ‎@sr.edu.sa‎ — '+e],
  [/^File larger than (\d+) MB(.*)$/, (m,n,r)=>'الملف أكبر من '+n+' ميجابايت'+(r?' (وضع المتصفح فقط)':'')],
  [/^Remove (.+) from the access list\? They will no longer be able to sign in\.$/, (m,n)=>'إزالة '+n+' من قائمة الوصول؟ لن يتمكن من الدخول بعد ذلك.'],
  [/^Delete the saved (.+) report for (.+)\? This cannot be undone\.$/, (m,u,d)=>'حذف تقرير '+frag(u)+' المحفوظ ليوم '+frag(d)+'؟ لا يمكن التراجع عن ذلك.'],
  [/^You have unsaved changes\. Discard them and restore (.+)\?$/, (m,d)=>'لديك تغييرات غير محفوظة. تجاهلها واستعادة '+frag(d)+'؟'],
  [/^You have unsaved changes\. Replace them with the data saved in the Sheet for (.+)\?$/, (m,d)=>'لديك تغييرات غير محفوظة. استبدالها بالبيانات المحفوظة في Sheet ليوم '+frag(d)+'؟'],
  [/^Today already has a saved report for this unit\. Replace it with a copy of (.+)\?$/, (m,d)=>'يوجد تقرير محفوظ اليوم لهذه الوحدة. استبداله بنسخة من '+frag(d)+'؟'],
  [/^ICTD Daily Check Report — Version ([\d.]+) · Sulaiman Al Rajhi University$/, (m,v)=>'تقرير الفحص اليومي — الإصدار '+v+' · جامعة سليمان الراجحي'],
  [/^(.+) · Department of Communications and Information Technology$/, (m,d)=>frag(d)+' · إدارة الاتصالات وتقنية المعلومات'],
  [/^→ Admin ·$/, ()=>'← مشرف ·'], [/^→ Viewer ·$/, ()=>'← مطّلع ·'], [/^→ Editor \((\w+)\) ·$/, (m,u)=>'← محرر ('+u+') ·'],
  [/^→ Editor \(NSU\)\. Names are matched/, ()=>'← محرر (NSU). تُطابَق الأسماء مع قائمة فريق المنصة. راجع وعدّل ما تريد ثم استورد. الأعضاء المسجلون مسبقًا لا يتغيرون إلا إذا حددتهم.']
];
function trAR(s){
  const core = s.replace(/\s+/g,' ').trim(); if(!core) return null;
  if(Object.prototype.hasOwnProperty.call(AR, core)) return AR[core];
  for(const [re, fn] of AR_PATTERNS){ const m = core.match(re); if(m) return fn(...m); }
  if(DATE_RE.test(core)) { const f = frag(core); if(f!==core) return f; }
  if(/ — | · /.test(core)){ let hit = false; const out = core.split(/( — | · )/).map(p=>{ if(p===' — '||p===' · ') return p; const t = AR[p]; if(t){ hit=true; return t; } return p; }).join(''); if(hit) return out; }
  return null;
}
const I18N = { lang:'en', txt:new WeakMap(), att:new WeakMap(), busy:false };
const I18N_ATTRS = ['placeholder','title','aria-label','data-placeholder'];
const skipNode = el => !el || el.closest('script,style,textarea,[data-noi18n],.sc-overlay');
function i18nText(n){
  if(skipNode(n.parentElement)) return;
  let rec = I18N.txt.get(n);
  if(rec && n.data !== rec.tr && n.data !== rec.orig) rec = null;          // the app changed this text — re-read
  if(!rec){ rec = {orig:n.data, tr:null}; I18N.txt.set(n, rec); }
  if(I18N.lang==='ar'){
    if(rec.tr===null){ const t = trAR(rec.orig); rec.tr = t===null ? rec.orig : rec.orig.replace(rec.orig.trim(), t); }
    const p = n.parentElement; if(p.tagName==='OPTION' && !p.hasAttribute('value')) p.setAttribute('value', rec.orig.trim());   // keep the saved value English
    if(n.data !== rec.tr) n.data = rec.tr;
  } else if(n.data !== rec.orig) n.data = rec.orig;
}
function i18nAttrs(el){
  if(skipNode(el)) return;
  let rec = I18N.att.get(el); if(!rec){ rec = {}; I18N.att.set(el, rec); }
  I18N_ATTRS.forEach(a=>{
    if(!el.hasAttribute(a)) return; const v = el.getAttribute(a);
    if(!rec[a] || (v!==rec[a].orig && v!==rec[a].tr)) rec[a] = {orig:v, tr:null};
    const r = rec[a];
    if(I18N.lang==='ar'){ if(r.tr===null) r.tr = trAR(r.orig) ?? r.orig; if(v!==r.tr) el.setAttribute(a, r.tr); }
    else if(v!==r.orig) el.setAttribute(a, r.orig);
  });
}
function i18nWalk(root){
  if(!root) return;
  if(root.nodeType===3){ i18nText(root); return; }
  if(root.nodeType!==1) return;
  i18nAttrs(root);
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT); let n;
  while((n = w.nextNode())){ if(n.nodeType===3) i18nText(n); else if(n.attributes && n.attributes.length) i18nAttrs(n); }
}
const i18nObs = new MutationObserver(list=>{
  if(I18N.busy) return; I18N.busy = true;
  try{ list.forEach(m=>{
    if(m.type==='childList') m.addedNodes.forEach(i18nWalk);
    else if(m.type==='characterData') i18nText(m.target);
    else if(m.type==='attributes') i18nAttrs(m.target);
  }); } finally { I18N.busy = false; }
});
function setLang(lang, save){
  I18N.lang = lang==='ar' ? 'ar' : 'en';
  const html = document.documentElement; html.lang = I18N.lang; html.dir = I18N.lang==='ar' ? 'rtl' : 'ltr';
  I18N.busy = true; try{ i18nWalk(document.body); } finally { I18N.busy = false; }
  const b = $('btn-lang'); if(b){ b.textContent = I18N.lang==='ar' ? 'English' : 'عربي'; b.title = I18N.lang==='ar' ? 'Switch to English' : 'التبديل إلى العربية'; b.setAttribute('lang', I18N.lang==='ar'?'en':'ar'); }
  if(save){ try{ localStorage.setItem('ictd-lang', I18N.lang); }catch(e){} }
}
// confirmations shown by the browser follow the language too
const _confirm = window.confirm.bind(window);
window.confirm = msg => _confirm(I18N.lang==='ar' ? (trAR(String(msg)) || msg) : msg);

/* ---------- dark mode ---------- */
function currentTheme(){ return document.documentElement.getAttribute('data-theme')==='dark' ? 'dark' : 'light'; }
function setTheme(t, save){
  document.documentElement.setAttribute('data-theme', t==='dark' ? 'dark' : 'light');
  const b = $('btn-theme'); if(b){ const dark = t==='dark'; b.textContent = dark ? '☀️' : '🌙'; b.title = dark ? 'Light mode' : 'Dark mode'; b.setAttribute('aria-label', b.title); b.setAttribute('aria-pressed', String(dark)); }
  if(save){ try{ localStorage.setItem('ictd-theme', t); }catch(e){} }
}
(function initPrefs(){
  let lang = 'en', theme = null;
  try{ lang = localStorage.getItem('ictd-lang') || 'en'; theme = localStorage.getItem('ictd-theme'); }catch(e){}
  if(!theme) theme = (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  $('btn-lang').onclick = ()=>setLang(I18N.lang==='ar' ? 'en' : 'ar', true);
  $('btn-theme').onclick = ()=>setTheme(currentTheme()==='dark' ? 'light' : 'dark', true);
  if(window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', e=>{ let s=null; try{ s = localStorage.getItem('ictd-theme'); }catch(x){} if(!s) setTheme(e.matches?'dark':'light'); });
  setTheme(theme, false);
  i18nObs.observe(document.body, {subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:I18N_ATTRS});
  setLang(lang, false);
})();
