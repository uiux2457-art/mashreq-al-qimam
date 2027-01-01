import { localize } from "./site";

export function services(ar: boolean) {
  const { t } = localize(ar);
  return [
    {
      slug: "company-formation",
      image: "glass",
      title: t("Company Formation & Registration", "تأسيس الشركات وتسجيلها"),
      intro: t(
        "Choose a company structure and prepare your commercial registration.",
        "اختر الشكل القانوني المناسب وجهّز طلب السجل التجاري.",
      ),
      description: t(
        "Your ownership structure and planned activities determine which registration steps apply. We work through those choices with you and prepare the documents for your new company or a change to an existing one.",
        "تحدد طبيعة الملكية والأنشطة التي تزاولها خطوات التسجيل المطلوبة. نراجع معك الخيارات ونعد المستندات اللازمة للتأسيس أو لتعديل بيانات شركتك الحالية.",
      ),
      scope: [
        t(
          "Compare a sole proprietorship and a company",
          "المقارنة بين المؤسسة الفردية والشركة",
        ),
        t(
          "Prepare or amend incorporation contracts",
          "إعداد عقود التأسيس وتعديلها",
        ),
        t(
          "Register the business or convert an existing establishment",
          "تسجيل النشاط أو تحويل مؤسسة قائمة إلى شركة",
        ),
      ],
    },
    {
      slug: "investment-licensing",
      image: "flag",
      title: t("Investment Licensing", "تراخيص الاستثمار"),
      intro: t(
        "Identify the registrations and approvals your investment needs.",
        "تعرّف على متطلبات التسجيل والموافقات الخاصة باستثمارك.",
      ),
      description: t(
        "Tell us about your proposed business activity, your shareholders and where the parent company is registered. We use those details to check the applicable investment registration and licensing requirements.",
        "أخبرنا بنشاطك المقترح والمساهمين وبلد تسجيل الشركة الأم. نستخدم هذه المعلومات للتحقق من متطلبات التسجيل الاستثماري والتراخيص الخاصة بالنشاط.",
      ),
      scope: [
        t(
          "Review ownership and business activities",
          "مراجعة هيكل الملكية والأنشطة",
        ),
        t(
          "Prepare a supporting document checklist",
          "تحديد المستندات الداعمة المطلوبة",
        ),
        t(
          "Coordinate applications and follow up on requests",
          "تنسيق الطلبات ومتابعة الملاحظات",
        ),
      ],
    },
    {
      slug: "zakat-tax",
      image: "tax",
      title: t("Zakat & Tax Services", "خدمات الزكاة والضرائب"),
      intro: t(
        "Organize your tax files, VAT returns and annual declarations.",
        "نظّم ملفاتك الضريبية وإقرارات القيمة المضافة والإقرارات السنوية.",
      ),
      description: t(
        "We review the records behind your return and identify missing information before filing. If you receive a notice, we can help you organize a response and the evidence that supports it.",
        "نراجع السجلات والمعلومات الناقصة قبل تقديم الإقرار. وعند تلقي إشعار نساعدك على ترتيب الرد وجمع المستندات التي تدعمه.",
      ),
      scope: [
        t(
          "Open files and update branch records",
          "فتح الملفات وتحديث بيانات الفروع",
        ),
        t(
          "Prepare VAT, zakat and income tax returns",
          "إعداد إقرارات القيمة المضافة والزكاة وضريبة الدخل",
        ),
        t(
          "Prepare supporting documents for objections",
          "إعداد مستندات الاعتراضات",
        ),
      ],
    },
    {
      slug: "accounting-auditing",
      image: "accounts",
      title: t("Accounting & Auditing", "المحاسبة والمراجعة"),
      intro: t(
        "Keep reliable accounts and prepare your records for audit.",
        "حافظ على دقة الحسابات وهيّئ سجلاتك للمراجعة.",
      ),
      description: t(
        "Well-organized records make it easier to understand performance and close the financial year. We reconcile accounts, identify gaps and coordinate the documents your auditor needs.",
        "تساعدك السجلات المنتظمة على تقييم الأداء وإقفال السنة المالية. نطابق الحسابات ونحدد النواقص وننسق مستندات المراجعة.",
      ),
      scope: [
        t("Review periodic account balances", "مراجعة أرصدة الحسابات الدورية"),
        t(
          "Prepare financial statements and trial balances",
          "إعداد القوائم المالية وموازين المراجعة",
        ),
        t(
          "Coordinate year-end records with your auditor",
          "تنسيق ملفات نهاية السنة مع المراجع",
        ),
      ],
    },
    {
      slug: "company-liquidation",
      image: "boardroom",
      title: t("Company Liquidation", "تصفية الشركات"),
      intro: t(
        "Plan an orderly closure and track outstanding obligations.",
        "خطّط لإغلاق منظّم وتابع الالتزامات المتبقية.",
      ),
      description: t(
        "The closure process depends on your legal structure and trading history. We help you list the files, registrations and obligations that need attention, then coordinate the closure steps with the relevant parties.",
        "تعتمد إجراءات الإغلاق على الشكل القانوني وتاريخ النشاط. نحصر معك الملفات والتسجيلات والالتزامات ونتابع خطوات الإغلاق مع الأطراف المعنية.",
      ),
      scope: [
        t(
          "Review active and inactive company files",
          "مراجعة ملفات الشركات النشطة وغير النشطة",
        ),
        t("Organize liquidation documentation", "تنظيم مستندات التصفية"),
        t(
          "Follow up on tax and registration closures",
          "متابعة إغلاق الملفات الضريبية والسجلات",
        ),
      ],
    },
    {
      slug: "hr-visas",
      image: "passport",
      title: t("Human Resources & Visa Services", "الموارد البشرية والتأشيرات"),
      intro: t(
        "Prepare employment contracts, payroll files and visa applications.",
        "جهّز عقود العمل وملفات الرواتب وطلبات التأشيرات.",
      ),
      description: t(
        "When you hire in Saudi Arabia, the employer’s registrations and the employee’s documents need to work together. We review the files and help your team keep them up to date.",
        "عند التوظيف في المملكة يجب أن تتوافق تسجيلات المنشأة مع وثائق الموظف. نراجع الملفات ونساعد فريقك على تحديثها بانتظام.",
      ),
      scope: [
        t(
          "Open labor and social insurance files",
          "فتح ملفات العمل والتأمينات الاجتماعية",
        ),
        t(
          "Organize employment contracts and salary records",
          "تنظيم عقود الموظفين وملفات الرواتب",
        ),
        t(
          "Prepare visa requests for eligible hires",
          "إعداد طلبات التأشيرات للموظفين المؤهلين",
        ),
      ],
    },
    {
      slug: "municipal-licensing",
      image: "retail",
      title: t("Municipal Licensing", "التراخيص البلدية"),
      intro: t(
        "Manage premises licenses from your first application to renewal.",
        "أدر رخصة موقعك التجاري من الطلب الأول حتى التجديد.",
      ),
      description: t(
        "We check your proposed activity against the information for your premises, identify supporting documents and help you keep the municipal license current when your business changes.",
        "نراجع ملاءمة النشاط المقترح لبيانات الموقع ونحدد المستندات الداعمة ونساعدك على تحديث الرخصة البلدية عند تغير نشاطك.",
      ),
      scope: [
        t("Prepare a new license application", "إعداد طلب رخصة جديدة"),
        t("Update or renew existing licenses", "تحديث الرخص الحالية وتجديدها"),
        t(
          "Coordinate ownership transfers or cancellations",
          "تنسيق نقل الملكية والإلغاء",
        ),
      ],
    },
    {
      slug: "consulting",
      image: "meeting",
      title: t("Business Consulting", "استشارات الأعمال"),
      intro: t(
        "Turn market research into practical decisions for your business.",
        "حوّل أبحاث السوق إلى قرارات عملية لأعمالك.",
      ),
      description: t(
        "Start with a specific business question, such as which customers to serve or how to expand. We assess your options and agree on a plan with responsibilities and next steps for your team.",
        "نبدأ بسؤال محدد مثل اختيار شريحة العملاء أو كيفية التوسع. نقيّم الخيارات ونضع خطة توضح مسؤوليات فريقك والخطوات التالية.",
      ),
      scope: [
        t("Assess customers and competitors", "دراسة العملاء والمنافسين"),
        t(
          "Design a market entry or expansion plan",
          "إعداد خطة دخول السوق أو التوسع",
        ),
        t(
          "Review processes and operating priorities",
          "مراجعة الإجراءات والأولويات التشغيلية",
        ),
      ],
    },
    {
      slug: "feasibility-studies",
      image: "engineers",
      title: t("Feasibility Studies", "دراسات الجدوى"),
      intro: t(
        "Test demand, estimate costs and assess risk before investing.",
        "اختبر الطلب وقدّر التكاليف وقيّم المخاطر قبل الاستثمار.",
      ),
      description: t(
        "We examine what has to be true for your proposed investment to work. Alongside market demand and possible costs, we look at how a change in assumptions could affect the decision.",
        "ندرس شروط نجاح مشروعك المقترح، من الطلب في السوق والتكاليف المحتملة إلى تأثير تغير الافتراضات على قرار الاستثمار.",
      ),
      scope: [
        t("Evaluate market demand", "تقييم الطلب في السوق"),
        t(
          "Model operating costs and revenue scenarios",
          "تقدير تكاليف التشغيل وسيناريوهات الإيرادات",
        ),
        t(
          "Identify risks and compare alternatives",
          "تحديد المخاطر ومقارنة البدائل",
        ),
      ],
    },
    {
      slug: "branding-marketing",
      image: "brand",
      title: t("Branding & Marketing", "الهوية والتسويق"),
      intro: t(
        "Shape a brand and launch plan for your Saudi audience.",
        "طوّر هوية وخطة إطلاق تناسب جمهورك في السعودية.",
      ),
      description: t(
        "We work from the needs of your target customers to define how you present your business. Your positioning then informs your visual identity and the channels you use to reach customers.",
        "ننطلق من احتياجات عملائك لتحديد طريقة تقديم نشاطك. ونبني على ذلك هويتك البصرية ونختار قنوات التواصل مع الجمهور.",
      ),
      scope: [
        t(
          "Define your audience and positioning",
          "تحديد الجمهور ومكانة العلامة",
        ),
        t("Develop a logo and visual identity", "تطوير الشعار والهوية البصرية"),
        t(
          "Plan campaigns and digital presence",
          "تخطيط الحملات والحضور الرقمي",
        ),
      ],
    },
    {
      slug: "training-workshops",
      image: "training",
      title: t("Training & Workshops", "التدريب وورش العمل"),
      intro: t(
        "Build leadership, project management and marketing skills.",
        "نمِّ مهارات القيادة وإدارة المشاريع والتسويق لدى فريقك.",
      ),
      description: t(
        "We tailor workshops to the problems your team encounters at work. Participants practice using examples from your business and leave with specific actions to try in their roles.",
        "نصمم الورش وفق التحديات التي يواجهها فريقك في العمل. يتدرب المشاركون على أمثلة من نشاطكم ويحددون إجراءات لتطبيقها في أدوارهم.",
      ),
      scope: [
        t(
          "Identify skills gaps across the team",
          "تحديد الاحتياجات التدريبية للفريق",
        ),
        t("Design interactive workshops", "تصميم ورش عمل تفاعلية"),
        t(
          "Plan practical follow-up exercises",
          "تخطيط تمارين تطبيقية للمتابعة",
        ),
      ],
    },
  ];
}
export type Service = ReturnType<typeof services>[number];
