/* فهرس مؤشرات تقارير الإنجازات الربعية — مولَّد من build/catalogue.py؛ لا يُحرَّر يدوياً */
window.SI_CATALOGUE = {
 "version": "0.1",
 "generated": "2026-11-29",
 "depts": [
  {
   "code": "MSR",
   "name": "إدارة المصارف الوقفية",
   "short": "المصارف الوقفية"
  },
  {
   "code": "INV",
   "name": "إدارة الاستثمار",
   "short": "الاستثمار"
  },
  {
   "code": "FIN",
   "name": "إدارة شؤون الأموال الوقفية",
   "short": "شؤون الأموال الوقفية"
  }
 ],
 "sections": [
  {
   "code": "WQF",
   "dept": "MSR",
   "name": "قسم شؤون الواقفين ومتابعة الوقفيات",
   "short": "شؤون الواقفين",
   "owner": "WQF"
  },
  {
   "code": "STD",
   "dept": "MSR",
   "name": "قسم الدراسات الوقفية",
   "short": "الدراسات الوقفية",
   "owner": "STD"
  },
  {
   "code": "MKT",
   "dept": "MSR",
   "name": "قسم تسويق المشاريع الوقفية",
   "short": "تسويق المشاريع",
   "owner": "MKT"
  },
  {
   "code": "DEV",
   "dept": "INV",
   "name": "قسم تنمية الوقف",
   "short": "تنمية الوقف",
   "owner": "DEV"
  },
  {
   "code": "RE",
   "dept": "INV",
   "name": "قسم إدارة العقارات الوقفية",
   "short": "العقارات الوقفية",
   "owner": "RE"
  },
  {
   "code": "PRJ",
   "dept": "INV",
   "name": "قسم المشاريع",
   "short": "المشاريع",
   "owner": "PRJ"
  },
  {
   "code": "ACC",
   "dept": "FIN",
   "name": "قسم حسابات الوقف",
   "short": "حسابات الوقف",
   "owner": "ACC"
  },
  {
   "code": "STB",
   "dept": "FIN",
   "name": "موازنة الدولة (ضمن قسم حسابات الوقف)",
   "short": "موازنة الدولة",
   "owner": "ACC"
  },
  {
   "code": "PUR",
   "dept": "FIN",
   "name": "قسم مشتريات الوقف",
   "short": "مشتريات الوقف",
   "owner": "PUR"
  },
  {
   "code": "CTL",
   "dept": "FIN",
   "name": "قسم رقابة أموال الوقف",
   "short": "رقابة أموال الوقف",
   "owner": "CTL"
  },
  {
   "code": "ARC",
   "dept": "FIN",
   "name": "قسم خدمات الوقف — شعبة الأرشيف المركزي",
   "short": "الأرشيف المركزي",
   "owner": "ARC"
  }
 ],
 "basis": {
  "stock": {
   "label": "رصيد في نهاية الربع",
   "short": "رصيد"
  },
  "ytd": {
   "label": "تراكمي منذ بداية السنة",
   "short": "تراكمي"
  },
  "quarter": {
   "label": "خلال الربع",
   "short": "ربعي"
  },
  "annual": {
   "label": "سنوي / موسمي",
   "short": "موسمي"
  },
  "list": {
   "label": "سجل تفصيلي (صفوف)",
   "short": "سجل"
  },
  "text": {
   "label": "نص / حالة",
   "short": "نص"
  }
 },
 "sources": {
  "A": {
   "label": "آلي",
   "desc": "يُسحب من نظام المصدر دون تدخل (في المرحلة الأولى: من قالب التغذية المستخرج من النظام)"
  },
  "S": {
   "label": "شبه آلي",
   "desc": "يُستورد من كشف أو تقرير أو سجل إلكتروني يرفعه القسم، ويتحقق منه البرنامج"
  },
  "M": {
   "label": "يدوي",
   "desc": "يُدخله القسم مع مرجع أو دليل إلزامي"
  },
  "C": {
   "label": "محسوب",
   "desc": "يحسبه البرنامج من مؤشرات أخرى ولا يُكتب باليد أبداً"
  }
 },
 "indicators": [
  {
   "code": "MSR-WQF-01",
   "dept": "MSR",
   "section": "WQF",
   "name": "إجمالي الحجج الوقفية ووثائق الوصايا",
   "unit": "عدد",
   "kind": "count",
   "basis": "quarter",
   "source": "S",
   "system": "سجل الحجج والوصايا",
   "direction": "up",
   "cover": [
    "gen",
    "dept"
   ],
   "formula": "",
   "note": "يُسجَّل ربعياً ويُحسب التراكمي آلياً. آلي بالكامل إذا كان سجل الحجج إلكترونياً.",
   "obs": "ورد 30 في الربع الأول و30 في الربع الثاني ثم 29 بعنوان «حتى سبتمبر 2026»؛ الأساس الزمني غير محسوم.",
   "seed": {
    "2026Q1": 30,
    "2026Q2": 30,
    "2026Q3": 29,
    "2025Q3": 24
   }
  },
  {
   "code": "MSR-WQF-02",
   "dept": "MSR",
   "section": "WQF",
   "name": "الوصايا المستلمة",
   "unit": "عدد",
   "kind": "count",
   "basis": "quarter",
   "source": "S",
   "system": "سجل الحجج والوصايا",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "بيانات 2026 للربع الثالث فقط بينما 2025 لفترة أطول (حسب هامش الصفحة 3)؛ المقارنة ليست مثلاً بمثل.",
   "seed": {
    "2026Q3": 1,
    "2025Q3": 3
   }
  },
  {
   "code": "MSR-WQF-03",
   "dept": "MSR",
   "section": "WQF",
   "name": "مبالغ بناء المساجد المستلمة",
   "unit": "مليون ر.ق",
   "kind": "amount",
   "basis": "quarter",
   "source": "S",
   "system": "سجل الحجج والوصايا",
   "direction": "up",
   "cover": [
    "gen",
    "dept"
   ],
   "formula": "",
   "note": "يُستمد من سجل تبرعات المساجد؛ يرتبط بسجل المساجد الممولة.",
   "obs": "23.97 + 27.14 في الربعين الأول والثاني ثم 23.18 بعنوان «حتى سبتمبر»؛ الرقم ربعي لا تراكمي.",
   "seed": {
    "2026Q1": 23.974,
    "2026Q2": 27.14,
    "2026Q3": 23.183,
    "2025Q3": 20.5
   }
  },
  {
   "code": "MSR-WQF-04",
   "dept": "MSR",
   "section": "WQF",
   "name": "عدد المساجد الممولة",
   "unit": "عدد",
   "kind": "count",
   "basis": "quarter",
   "source": "S",
   "system": "سجل الحجج والوصايا",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 13,
    "2026Q2": 9,
    "2026Q3": 19,
    "2025Q3": 20
   }
  },
  {
   "code": "MSR-WQF-05",
   "dept": "MSR",
   "section": "WQF",
   "name": "الأوقاف النقدية — القيمة",
   "unit": "مليون ر.ق",
   "kind": "amount",
   "basis": "quarter",
   "source": "S",
   "system": "سجل الحجج والوصايا",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "قفزة من 6.56 إلى 140.28 تستوجب تعليقاً تفسيرياً تلقائياً (قاعدة التغير الشاذ).",
   "seed": {
    "2026Q1": 18.6,
    "2026Q2": 6.02,
    "2026Q3": 140.282,
    "2025Q3": 6.56
   }
  },
  {
   "code": "MSR-WQF-06",
   "dept": "MSR",
   "section": "WQF",
   "name": "الأوقاف النقدية — عدد الحجج",
   "unit": "عدد",
   "kind": "count",
   "basis": "quarter",
   "source": "S",
   "system": "سجل الحجج والوصايا",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 22,
    "2026Q2": 15,
    "2026Q3": 22,
    "2025Q3": 9
   }
  },
  {
   "code": "MSR-WQF-07",
   "dept": "MSR",
   "section": "WQF",
   "name": "الأوقاف النقدية الصغيرة (أقل من 100 ألف ر.ق)",
   "unit": "عدد",
   "kind": "count",
   "basis": "quarter",
   "source": "S",
   "system": "سجل الحجج والوصايا",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q2": 809,
    "2026Q3": 589
   }
  },
  {
   "code": "MSR-WQF-08",
   "dept": "MSR",
   "section": "WQF",
   "name": "أوقاف الأسهم — القيمة السوقية",
   "unit": "مليون ر.ق",
   "kind": "amount",
   "basis": "quarter",
   "source": "S",
   "system": "كشوف المحافظ والبنوك",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "قيمة 2025 وردت كعدد («3 أوقاف أسهم») لا كقيمة؛ وحدة المقارنة مختلفة.",
   "seed": {
    "2026Q1": 5.03,
    "2026Q2": 46.46,
    "2026Q3": 4.828
   }
  },
  {
   "code": "MSR-WQF-09",
   "dept": "MSR",
   "section": "WQF",
   "name": "أوقاف الأسهم — عدد الحجج",
   "unit": "عدد",
   "kind": "count",
   "basis": "quarter",
   "source": "S",
   "system": "سجل الحجج والوصايا",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 3,
    "2026Q2": 2,
    "2026Q3": 2,
    "2025Q3": 1
   }
  },
  {
   "code": "MSR-WQF-10",
   "dept": "MSR",
   "section": "WQF",
   "name": "الأوقاف العقارية — عدد العقارات",
   "unit": "عدد",
   "kind": "count",
   "basis": "quarter",
   "source": "S",
   "system": "سجل الحجج والوصايا",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "الربع الثاني: عقار استثماري + 10 عقارات بنظارة الغير.",
   "obs": "",
   "seed": {
    "2026Q1": 3,
    "2026Q2": 11
   }
  },
  {
   "code": "MSR-WQF-11",
   "dept": "MSR",
   "section": "WQF",
   "name": "الأوقاف العقارية — القيمة السوقية",
   "unit": "مليون ر.ق",
   "kind": "amount",
   "basis": "quarter",
   "source": "S",
   "system": "سجل الحجج والوصايا",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q2": 8.76
   }
  },
  {
   "code": "MSR-WQF-12",
   "dept": "MSR",
   "section": "WQF",
   "name": "دعم مراكز تعليم القرآن الكريم — القيمة",
   "unit": "مليون ر.ق",
   "kind": "amount",
   "basis": "quarter",
   "source": "S",
   "system": "سجل القسم (إكسل / ورقي)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "1.28 في الربع الثاني ثم 1.152 بعنوان «حتى سبتمبر»؛ تراكمي ينقص.",
   "seed": {
    "2026Q2": 1.28,
    "2026Q3": 1.152,
    "2025Q3": 0.917
   }
  },
  {
   "code": "MSR-WQF-13",
   "dept": "MSR",
   "section": "WQF",
   "name": "مراكز تعليم القرآن المدعومة — العدد",
   "unit": "عدد",
   "kind": "count",
   "basis": "quarter",
   "source": "S",
   "system": "سجل القسم (إكسل / ورقي)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q2": 14,
    "2026Q3": 10,
    "2025Q3": 9
   }
  },
  {
   "code": "MSR-WQF-14",
   "dept": "MSR",
   "section": "WQF",
   "name": "تبرعات أخرى (إفطار صائم، أضاحي، دعم مشاريع)",
   "unit": "مليون ر.ق",
   "kind": "amount",
   "basis": "quarter",
   "source": "S",
   "system": "سجل القسم (إكسل / ورقي)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "الربع الأول: إفطار الصائم من 5 متبرعين.",
   "obs": "",
   "seed": {
    "2026Q1": 1.68,
    "2026Q2": 0.71
   }
  },
  {
   "code": "MSR-WQF-15",
   "dept": "MSR",
   "section": "WQF",
   "name": "إجمالي المبالغ الوقفية والتبرعات",
   "unit": "مليون ر.ق",
   "kind": "amount",
   "basis": "quarter",
   "source": "C",
   "system": "محسوب في البرنامج",
   "direction": "up",
   "cover": [
    "dept"
   ],
   "formula": "المساجد + الأوقاف النقدية + أوقاف الأسهم + مراكز القرآن + تبرعات أخرى (± العقارات حسب القرار)",
   "note": "",
   "obs": "التعريف تغيّر ثلاث مرات: الربع الأول (مساجد + إفطار + دعم دولي)، الثاني (يشمل القيمة السوقية للعقارات)، الثالث (دون العقارات).",
   "seed": {
    "2026Q1": 26.239,
    "2026Q2": 90.37,
    "2026Q3": 169.447,
    "2025Q3": 29.06
   },
   "calc": {
    "op": "sum",
    "of": [
     "MSR-WQF-03",
     "MSR-WQF-05",
     "MSR-WQF-08",
     "MSR-WQF-12",
     "MSR-WQF-14"
    ],
    "note": "دون الأوقاف العقارية إلى حين قرار الفريق"
   }
  },
  {
   "code": "MSR-WQF-16",
   "dept": "MSR",
   "section": "WQF",
   "name": "مكالمات الخط الساخن",
   "unit": "عدد",
   "kind": "count",
   "basis": "quarter",
   "source": "S",
   "system": "مركز الاتصال وبوابة الرسائل",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 945,
    "2026Q2": 840,
    "2026Q3": 858,
    "2025Q3": 771
   }
  },
  {
   "code": "MSR-WQF-17",
   "dept": "MSR",
   "section": "WQF",
   "name": "الرسائل النصية للواقفين",
   "unit": "عدد",
   "kind": "count",
   "basis": "quarter",
   "source": "S",
   "system": "مركز الاتصال وبوابة الرسائل",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 7350,
    "2026Q2": 4300,
    "2026Q3": 3250,
    "2025Q3": 3160
   }
  },
  {
   "code": "MSR-WQF-18",
   "dept": "MSR",
   "section": "WQF",
   "name": "استقبال الواقفين والنظار في مركز الواقفين",
   "unit": "عدد",
   "kind": "count",
   "basis": "quarter",
   "source": "M",
   "system": "سجل القسم (إكسل / ورقي)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 65,
    "2026Q2": 35,
    "2026Q3": 60,
    "2025Q3": 32
   }
  },
  {
   "code": "MSR-WQF-19",
   "dept": "MSR",
   "section": "WQF",
   "name": "الكتب والمراسلات مع الواقفين والنظار",
   "unit": "عدد",
   "kind": "count",
   "basis": "quarter",
   "source": "S",
   "system": "نظام المراسلات (G2G)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 479
   }
  },
  {
   "code": "MSR-WQF-20",
   "dept": "MSR",
   "section": "WQF",
   "name": "كتب رفع التقرير والحسابات السنوية للنظار",
   "unit": "عدد",
   "kind": "count",
   "basis": "annual",
   "source": "M",
   "system": "سجل القسم (إكسل / ورقي)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "نشاط سنوي يظهر في الربع الأول فقط (رفع تقرير 2025 وحساباته).",
   "obs": "",
   "seed": {
    "2026Q1": 85
   }
  },
  {
   "code": "MSR-WQF-21",
   "dept": "MSR",
   "section": "WQF",
   "name": "كتب للنظار لفتح حساب بنكي باسم الوقف",
   "unit": "عدد",
   "kind": "count",
   "basis": "quarter",
   "source": "S",
   "system": "نظام المراسلات (G2G)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q2": 6,
    "2026Q3": 1,
    "2025Q3": 12
   }
  },
  {
   "code": "MSR-WQF-22",
   "dept": "MSR",
   "section": "WQF",
   "name": "تقارير النظار المحوّلة لإدارة شؤون الأموال الوقفية",
   "unit": "عدد",
   "kind": "count",
   "basis": "quarter",
   "source": "M",
   "system": "سجل القسم (إكسل / ورقي)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q2": 6,
    "2026Q3": 2,
    "2025Q3": 5
   }
  },
  {
   "code": "MSR-WQF-23",
   "dept": "MSR",
   "section": "WQF",
   "name": "تسجيل وتحديث سندات ملكية العقارات الوقفية",
   "unit": "عدد",
   "kind": "count",
   "basis": "quarter",
   "source": "S",
   "system": "نظام العقارات والإيجارات",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 15,
    "2026Q2": 27,
    "2026Q3": 20,
    "2025Q3": 31
   }
  },
  {
   "code": "MSR-STD-01",
   "dept": "MSR",
   "section": "STD",
   "name": "إجمالي دعم الدراسات والمشاريع الرعوية",
   "unit": "ر.ق",
   "kind": "amount",
   "basis": "quarter",
   "source": "C",
   "system": "محسوب في البرنامج",
   "direction": "up",
   "cover": [
    "gen",
    "dept"
   ],
   "formula": "مجموع مبالغ سجل المشاريع والمبادرات المدعومة في الفترة",
   "note": "",
   "obs": "قائمة الربع الأول مجموعها 8,123,900 بينما الإجمالي المعروض 8,118,400.",
   "seed": {
    "2026Q1": 8118400,
    "2026Q2": 5807000,
    "2026Q3": 27607349,
    "2025Q3": 30094264
   }
  },
  {
   "code": "MSR-STD-02",
   "dept": "MSR",
   "section": "STD",
   "name": "عدد المشاريع والمبادرات المدعومة",
   "unit": "عدد",
   "kind": "count",
   "basis": "quarter",
   "source": "C",
   "system": "محسوب في البرنامج",
   "direction": "up",
   "cover": [
    "dept"
   ],
   "formula": "عدد صفوف السجل في الفترة",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 11,
    "2026Q2": 8,
    "2026Q3": 5,
    "2025Q3": 5
   }
  },
  {
   "code": "MSR-STD-03",
   "dept": "MSR",
   "section": "STD",
   "name": "عدد المستفيدين من المشاريع المدعومة",
   "unit": "عدد",
   "kind": "count",
   "basis": "quarter",
   "source": "C",
   "system": "محسوب في البرنامج",
   "direction": "up",
   "cover": [],
   "formula": "مجموع المستفيدين في السجل",
   "note": "أعداد المستفيدين لعام 2025 غير متاحة (هامش الصفحة 4 من تقرير الربع الثالث).",
   "obs": "",
   "seed": {
    "2026Q2": 3760,
    "2026Q3": 2607,
    "2025Q3": "غير متاح"
   }
  },
  {
   "code": "MSR-STD-04",
   "dept": "MSR",
   "section": "STD",
   "name": "سجل المشاريع والمبادرات المدعومة",
   "unit": "قائمة",
   "kind": "list",
   "basis": "list",
   "source": "M",
   "system": "سجل القسم (إكسل / ورقي)",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "حقول الصف: اسم المشروع/المبادرة، الجهة المستفيدة، المبلغ، عدد المستفيدين، تاريخ الاعتماد، بند الموازنة. يُربط ببند الدعم في نظام الموازنة عند توفره فيصبح شبه آلي.",
   "obs": "",
   "seed": {
    "2026Q1": 8,
    "2026Q2": 8,
    "2026Q3": 5,
    "2025Q3": 5
   }
  },
  {
   "code": "MSR-STD-05",
   "dept": "MSR",
   "section": "STD",
   "name": "الفعاليات المدعومة",
   "unit": "عدد",
   "kind": "count",
   "basis": "quarter",
   "source": "M",
   "system": "سجل القسم (إكسل / ورقي)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 14
   }
  },
  {
   "code": "MSR-MKT-01",
   "dept": "MSR",
   "section": "MKT",
   "name": "إجمالي المخرجات الإعلامية",
   "unit": "عدد",
   "kind": "count",
   "basis": "quarter",
   "source": "C",
   "system": "محسوب في البرنامج",
   "direction": "up",
   "cover": [
    "dept"
   ],
   "formula": "مجموع المكونات المعتمدة (أخبار الوكالة والصحف + صفحات الشرق + صفحات الراية + منشورات التواصل + الموقع الرسمي + التصريحات)",
   "note": "",
   "obs": "المكونات اختلفت كل ربع: الأول يضم صفحات رمضان والمسابقة ومجموعها لا يساوي 162؛ الثاني يضم الموقع الرسمي؛ الثالث يضم منشورات التواصل.",
   "seed": {
    "2026Q1": 162,
    "2026Q2": 86,
    "2026Q3": 89,
    "2025Q3": 92
   },
   "calc": {
    "op": "sum",
    "of": [
     "MSR-MKT-02",
     "MSR-MKT-03",
     "MSR-MKT-04",
     "MSR-MKT-05",
     "MSR-MKT-06",
     "MSR-MKT-07",
     "MSR-MKT-08",
     "MSR-MKT-09"
    ],
    "note": "المكونات حسب قرار الفريق؛ حلقات ذخر وإعلانات رمضان خارج الإجمالي"
   }
  },
  {
   "code": "MSR-MKT-02",
   "dept": "MSR",
   "section": "MKT",
   "name": "الأخبار المنشورة في وكالة الأنباء القطرية والصحف",
   "unit": "عدد",
   "kind": "count",
   "basis": "quarter",
   "source": "M",
   "system": "سجل القسم (إكسل / ورقي)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q2": 30,
    "2026Q3": 25,
    "2025Q3": 28
   }
  },
  {
   "code": "MSR-MKT-03",
   "dept": "MSR",
   "section": "MKT",
   "name": "الأخبار المنشورة في الموقع الرسمي",
   "unit": "عدد",
   "kind": "count",
   "basis": "quarter",
   "source": "S",
   "system": "نظام إدارة المحتوى ومنصات التواصل",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 46,
    "2026Q2": 25
   }
  },
  {
   "code": "MSR-MKT-04",
   "dept": "MSR",
   "section": "MKT",
   "name": "منشورات وسائل التواصل الاجتماعي",
   "unit": "عدد",
   "kind": "count",
   "basis": "quarter",
   "source": "S",
   "system": "نظام إدارة المحتوى ومنصات التواصل",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q3": 40,
    "2025Q3": 40
   }
  },
  {
   "code": "MSR-MKT-05",
   "dept": "MSR",
   "section": "MKT",
   "name": "الصفحات الأسبوعية بجريدة الشرق",
   "unit": "عدد",
   "kind": "count",
   "basis": "quarter",
   "source": "M",
   "system": "سجل القسم (إكسل / ورقي)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 12,
    "2026Q2": 12,
    "2026Q3": 12,
    "2025Q3": 12
   }
  },
  {
   "code": "MSR-MKT-06",
   "dept": "MSR",
   "section": "MKT",
   "name": "الصفحات الأسبوعية بجريدة الراية",
   "unit": "عدد",
   "kind": "count",
   "basis": "quarter",
   "source": "M",
   "system": "سجل القسم (إكسل / ورقي)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 12,
    "2026Q2": 12,
    "2026Q3": 12,
    "2025Q3": 12
   }
  },
  {
   "code": "MSR-MKT-07",
   "dept": "MSR",
   "section": "MKT",
   "name": "الصفحات اليومية الرمضانية بجريدة الشرق",
   "unit": "عدد",
   "kind": "count",
   "basis": "annual",
   "source": "M",
   "system": "سجل القسم (إكسل / ورقي)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "مؤشر موسمي (رمضان).",
   "obs": "",
   "seed": {
    "2026Q1": 29
   }
  },
  {
   "code": "MSR-MKT-08",
   "dept": "MSR",
   "section": "MKT",
   "name": "التصريحات الصحفية والردود الإعلامية",
   "unit": "عدد",
   "kind": "count",
   "basis": "quarter",
   "source": "M",
   "system": "سجل القسم (إكسل / ورقي)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 18,
    "2026Q2": 7
   }
  },
  {
   "code": "MSR-MKT-09",
   "dept": "MSR",
   "section": "MKT",
   "name": "مسابقة شهر رمضان (الشرق + تواصل)",
   "unit": "عدد",
   "kind": "count",
   "basis": "annual",
   "source": "M",
   "system": "سجل القسم (إكسل / ورقي)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "مؤشر موسمي (رمضان).",
   "obs": "",
   "seed": {
    "2026Q1": 48
   }
  },
  {
   "code": "MSR-MKT-10",
   "dept": "MSR",
   "section": "MKT",
   "name": "إعلانات رمضان (تلفزيون وإذاعة)",
   "unit": "عدد",
   "kind": "count",
   "basis": "annual",
   "source": "M",
   "system": "سجل القسم (إكسل / ورقي)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "الربع الأول: 120 تلفزيون قطر، 30 إذاعة قطر، 30 إذاعة القرآن.",
   "obs": "",
   "seed": {
    "2026Q1": 180
   }
  },
  {
   "code": "MSR-MKT-11",
   "dept": "MSR",
   "section": "MKT",
   "name": "حلقات برنامج «ذخر» الإذاعي",
   "unit": "عدد",
   "kind": "count",
   "basis": "quarter",
   "source": "M",
   "system": "سجل القسم (إكسل / ورقي)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q3": 3,
    "2025Q3": 3
   }
  },
  {
   "code": "MSR-MKT-12",
   "dept": "MSR",
   "section": "MKT",
   "name": "الحملات والفعاليات المنفذة",
   "unit": "قائمة",
   "kind": "list",
   "basis": "list",
   "source": "M",
   "system": "سجل القسم (إكسل / ورقي)",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "حقول الصف: اسم الحملة/الفعالية، النوع، التاريخ، الشريك، رابط أو دليل.",
   "obs": "",
   "seed": {
    "2026Q1": 14,
    "2026Q2": 4,
    "2026Q3": 4
   }
  },
  {
   "code": "MSR-MKT-13",
   "dept": "MSR",
   "section": "MKT",
   "name": "المشاركات في المعارض والمؤتمرات",
   "unit": "قائمة",
   "kind": "list",
   "basis": "list",
   "source": "M",
   "system": "سجل القسم (إكسل / ورقي)",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "الربع الأول: أسبوع النزيل الخليجي؛ الثاني: مؤتمر الدوحة للمال الإسلامي؛ الثالث: العودة للمدارس و«ساعة لساعة».",
   "obs": "",
   "seed": {
    "2026Q1": 1,
    "2026Q2": 1,
    "2026Q3": 2,
    "2025Q3": 1
   }
  },
  {
   "code": "INV-DEV-01",
   "dept": "INV",
   "section": "DEV",
   "name": "قيمة المحفظة الاستثمارية (القيمة السوقية)",
   "unit": "ر.ق",
   "kind": "amount",
   "basis": "stock",
   "source": "S",
   "system": "كشوف المحافظ والبنوك",
   "direction": "up",
   "cover": [
    "gen",
    "dept"
   ],
   "formula": "",
   "note": "رصيد في تاريخ نهاية الربع؛ يُستورد من كشوف المحافظ أو نظام الاستثمار إن وجد.",
   "obs": "",
   "seed": {
    "2026Q1": 8989728996,
    "2026Q2": 9099215116,
    "2026Q3": 9051210260,
    "2025Q3": 9046317714
   }
  },
  {
   "code": "INV-DEV-02",
   "dept": "INV",
   "section": "DEV",
   "name": "إجمالي ريع (أرباح) المحفظة الاستثمارية",
   "unit": "ر.ق",
   "kind": "amount",
   "basis": "ytd",
   "source": "C",
   "system": "محسوب في البرنامج",
   "direction": "up",
   "cover": [
    "gen",
    "dept"
   ],
   "formula": "ريع العقارات + عوائد الودائع + أرباح الأسهم المدرجة + أرباح الأسهم غير المدرجة",
   "note": "",
   "obs": "غلاف تقرير الربع الثالث استخدم 289.5 (رقم حسابات الوقف) لسنة 2026 و315.811 (رقم تنمية الوقف) لسنة 2025.",
   "seed": {
    "2026Q1": 97898910,
    "2026Q2": 209441771,
    "2026Q3": 289221838,
    "2025Q3": 315810928
   },
   "calc": {
    "op": "sum",
    "of": [
     "INV-DEV-04",
     "INV-DEV-06",
     "INV-DEV-08",
     "INV-DEV-10"
    ],
    "scale": 1000000
   }
  },
  {
   "code": "INV-DEV-03",
   "dept": "INV",
   "section": "DEV",
   "name": "المحفظة العقارية — القيمة",
   "unit": "مليون ر.ق",
   "kind": "amount",
   "basis": "stock",
   "source": "S",
   "system": "كشوف المحافظ والبنوك",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 4850,
    "2026Q2": 4945,
    "2026Q3": 5067,
    "2025Q3": 4809.7
   }
  },
  {
   "code": "INV-DEV-04",
   "dept": "INV",
   "section": "DEV",
   "name": "المحفظة العقارية — ريع الإيجارات",
   "unit": "مليون ر.ق",
   "kind": "amount",
   "basis": "ytd",
   "source": "A",
   "system": "نظام العقارات والإيجارات",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "هو نفسه مؤشر تحصيل الإيجارات INV-RE-01؛ يُعرّف مرة واحدة ويُشار إليه في الصفحتين.",
   "obs": "",
   "seed": {
    "2026Q1": 54,
    "2026Q2": 113.5,
    "2026Q3": 170.9,
    "2025Q3": 167.98
   }
  },
  {
   "code": "INV-DEV-05",
   "dept": "INV",
   "section": "DEV",
   "name": "محفظة الودائع — القيمة",
   "unit": "مليون ر.ق",
   "kind": "amount",
   "basis": "stock",
   "source": "S",
   "system": "كشوف المحافظ والبنوك",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 2057,
    "2026Q2": 2057,
    "2026Q3": 2057,
    "2025Q3": 2040.3
   }
  },
  {
   "code": "INV-DEV-06",
   "dept": "INV",
   "section": "DEV",
   "name": "محفظة الودائع — العوائد",
   "unit": "مليون ر.ق",
   "kind": "amount",
   "basis": "ytd",
   "source": "S",
   "system": "كشوف المحافظ والبنوك",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 17,
    "2026Q2": 34.3,
    "2026Q3": 51.6,
    "2025Q3": 53.55
   }
  },
  {
   "code": "INV-DEV-07",
   "dept": "INV",
   "section": "DEV",
   "name": "محفظة الأسهم المدرجة — القيمة السوقية",
   "unit": "مليون ر.ق",
   "kind": "amount",
   "basis": "stock",
   "source": "S",
   "system": "كشوف المحافظ والبنوك",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 1747,
    "2026Q2": 1754,
    "2026Q3": 1584,
    "2025Q3": 1858.6
   }
  },
  {
   "code": "INV-DEV-08",
   "dept": "INV",
   "section": "DEV",
   "name": "محفظة الأسهم المدرجة — الأرباح الموزعة",
   "unit": "مليون ر.ق",
   "kind": "amount",
   "basis": "ytd",
   "source": "S",
   "system": "كشوف المحافظ والبنوك",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 27,
    "2026Q2": 48.7,
    "2026Q3": 48.7,
    "2025Q3": 80.28
   }
  },
  {
   "code": "INV-DEV-09",
   "dept": "INV",
   "section": "DEV",
   "name": "محفظة الأسهم غير المدرجة — القيمة",
   "unit": "مليون ر.ق",
   "kind": "amount",
   "basis": "stock",
   "source": "S",
   "system": "كشوف المحافظ والبنوك",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "التقييم سنوي؛ قيمة 2025 تستند إلى تقييم نهاية 2024.",
   "obs": "",
   "seed": {
    "2026Q1": 333,
    "2026Q2": 342.6,
    "2026Q3": 342.6,
    "2025Q3": 337.7
   }
  },
  {
   "code": "INV-DEV-10",
   "dept": "INV",
   "section": "DEV",
   "name": "محفظة الأسهم غير المدرجة — الأرباح",
   "unit": "مليون ر.ق",
   "kind": "amount",
   "basis": "ytd",
   "source": "S",
   "system": "كشوف المحافظ والبنوك",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 0,
    "2026Q2": 13,
    "2026Q3": 18,
    "2025Q3": 14.0
   }
  },
  {
   "code": "INV-DEV-11",
   "dept": "INV",
   "section": "DEV",
   "name": "قراءة المقارنة (تعليق تحليلي)",
   "unit": "نص",
   "kind": "text",
   "basis": "text",
   "source": "M",
   "system": "سجل القسم (إكسل / ورقي)",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "فقرة يكتبها القسم؛ يقترح البرنامج صياغة أولية من الأرقام ويُبقي القرار للقسم.",
   "obs": "",
   "seed": {
    "2026Q1": "✓",
    "2026Q2": "✓",
    "2026Q3": "✓"
   }
  },
  {
   "code": "INV-RE-01",
   "dept": "INV",
   "section": "RE",
   "name": "تحصيل الإيجارات",
   "unit": "مليون ر.ق",
   "kind": "amount",
   "basis": "ytd",
   "source": "A",
   "system": "نظام العقارات والإيجارات",
   "direction": "up",
   "cover": [
    "gen",
    "dept"
   ],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 54.42,
    "2026Q2": 113.5,
    "2026Q3": 170.9,
    "2025Q3": 167.983
   }
  },
  {
   "code": "INV-RE-02",
   "dept": "INV",
   "section": "RE",
   "name": "المستهدف من تحصيل الإيجارات",
   "unit": "مليون ر.ق",
   "kind": "amount",
   "basis": "ytd",
   "source": "S",
   "system": "نظام العقارات والإيجارات",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "غير معروض في التقارير؛ يُستنتج من نسبة الإنجاز (نحو 178 مليون حتى سبتمبر 2026). يجب إدخاله ليُحسب المؤشر التالي.",
   "obs": "",
   "seed": {}
  },
  {
   "code": "INV-RE-03",
   "dept": "INV",
   "section": "RE",
   "name": "نسبة إنجاز تحصيل الإيجارات",
   "unit": "%",
   "kind": "percent",
   "basis": "ytd",
   "source": "C",
   "system": "محسوب في البرنامج",
   "direction": "up",
   "cover": [],
   "formula": "المحصَّل ÷ المستهدف",
   "note": "",
   "obs": "سُمّيت «نسبة التحصيل» في صفحة و«نسبة الإنجاز» في أخرى داخل التقرير نفسه.",
   "seed": {
    "2026Q1": 91.4,
    "2026Q2": 97,
    "2026Q3": 96,
    "2025Q3": 100
   },
   "calc": {
    "op": "ratio",
    "of": [
     "INV-RE-01",
     "INV-RE-02"
    ],
    "scale": 100
   }
  },
  {
   "code": "INV-RE-04",
   "dept": "INV",
   "section": "RE",
   "name": "المصروفات المعتمدة (صيانة وخدمات الوحدات)",
   "unit": "مليون ر.ق",
   "kind": "amount",
   "basis": "ytd",
   "source": "A",
   "system": "نظام الموازنة",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 15.02,
    "2026Q2": 19.4,
    "2026Q3": 29.0,
    "2025Q3": 29.306
   }
  },
  {
   "code": "INV-RE-05",
   "dept": "INV",
   "section": "RE",
   "name": "إجمالي طلبات العقارات",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "C",
   "system": "محسوب في البرنامج",
   "direction": "up",
   "cover": [],
   "formula": "الصيانة + سندات القبض + عقود الإيجارات + طلبات الصرف",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 922,
    "2026Q2": 1673,
    "2026Q3": 2597,
    "2025Q3": 2813
   },
   "calc": {
    "op": "sum",
    "of": [
     "INV-RE-06",
     "INV-RE-09",
     "INV-RE-10",
     "INV-RE-11"
    ]
   }
  },
  {
   "code": "INV-RE-06",
   "dept": "INV",
   "section": "RE",
   "name": "طلبات الصيانة",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "A",
   "system": "نظام العقارات والإيجارات",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 371,
    "2026Q2": 454,
    "2026Q3": 1101,
    "2025Q3": 1245
   },
   "calc": {
    "op": "sum",
    "of": [
     "INV-RE-07",
     "INV-RE-08"
    ]
   }
  },
  {
   "code": "INV-RE-07",
   "dept": "INV",
   "section": "RE",
   "name": "طلبات الصيانة الشاملة",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "A",
   "system": "نظام العقارات والإيجارات",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 89,
    "2026Q2": 103,
    "2026Q3": 205,
    "2025Q3": 267
   }
  },
  {
   "code": "INV-RE-08",
   "dept": "INV",
   "section": "RE",
   "name": "طلبات الصيانات الأخرى المتفرقة",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "A",
   "system": "نظام العقارات والإيجارات",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 282,
    "2026Q2": 351,
    "2026Q3": 896,
    "2025Q3": 978
   }
  },
  {
   "code": "INV-RE-09",
   "dept": "INV",
   "section": "RE",
   "name": "طلبات سندات القبض",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "A",
   "system": "نظام العقارات والإيجارات",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "قيمة 2026 (541) تختلف عن «سندات قبض» في قسم الرقابة (625) رغم تطابق 2025 (796) في الصفحتين.",
   "seed": {
    "2026Q1": 189,
    "2026Q2": 452,
    "2026Q3": 541,
    "2025Q3": 796
   }
  },
  {
   "code": "INV-RE-10",
   "dept": "INV",
   "section": "RE",
   "name": "طلبات عقود الإيجارات",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "A",
   "system": "نظام العقارات والإيجارات",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "444 في الربع الثاني و444 في الثالث؛ قيمة تراكمية لم تتغير.",
   "seed": {
    "2026Q1": 240,
    "2026Q2": 444,
    "2026Q3": 444,
    "2025Q3": 269
   }
  },
  {
   "code": "INV-RE-11",
   "dept": "INV",
   "section": "RE",
   "name": "طلبات الصرف",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "A",
   "system": "نظام العقارات والإيجارات",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 122,
    "2026Q2": 323,
    "2026Q3": 511,
    "2025Q3": 503
   }
  },
  {
   "code": "INV-RE-12",
   "dept": "INV",
   "section": "RE",
   "name": "عدد الوحدات حسب الحالة (مؤجرة / شاغرة / صيانة / أخرى)",
   "unit": "عدد",
   "kind": "count",
   "basis": "stock",
   "source": "A",
   "system": "نظام العقارات والإيجارات",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "الأعداد غير معروضة في التقارير (النسب فقط)؛ تخزين الأعداد يجعل النسب التالية محسوبة.",
   "obs": "",
   "seed": {}
  },
  {
   "code": "INV-RE-13",
   "dept": "INV",
   "section": "RE",
   "name": "نسبة الوحدات المؤجرة",
   "unit": "%",
   "kind": "percent",
   "basis": "stock",
   "source": "C",
   "system": "محسوب في البرنامج",
   "direction": "up",
   "cover": [
    "dept"
   ],
   "formula": "المؤجرة ÷ إجمالي الوحدات",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 91,
    "2026Q2": 93,
    "2026Q3": 93,
    "2025Q3": 84.4
   }
  },
  {
   "code": "INV-RE-14",
   "dept": "INV",
   "section": "RE",
   "name": "نسبة الوحدات الشاغرة",
   "unit": "%",
   "kind": "percent",
   "basis": "stock",
   "source": "C",
   "system": "محسوب في البرنامج",
   "direction": "down",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 6,
    "2026Q2": 6.8,
    "2026Q3": 6.7,
    "2025Q3": 2.4
   }
  },
  {
   "code": "INV-RE-15",
   "dept": "INV",
   "section": "RE",
   "name": "نسبة الوحدات تحت الصيانة",
   "unit": "%",
   "kind": "percent",
   "basis": "stock",
   "source": "C",
   "system": "محسوب في البرنامج",
   "direction": "down",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "توزيع 2025 يشمل حالات إضافية (إنشاء وتطوير) فلا يكتمل إلى 100%.",
   "seed": {
    "2026Q1": 3,
    "2026Q2": 0.2,
    "2026Q3": 0.1,
    "2025Q3": 1.2
   }
  },
  {
   "code": "INV-PRJ-01",
   "dept": "INV",
   "section": "PRJ",
   "name": "الموازنة المعتمدة للمشاريع الوقفية",
   "unit": "ر.ق",
   "kind": "amount",
   "basis": "stock",
   "source": "A",
   "system": "نظام الموازنة",
   "direction": "up",
   "cover": [
    "gen",
    "dept"
   ],
   "formula": "",
   "note": "المثال الذي ذكرته: المعتمد حتى الربع، ومنه يُحسب المنصرف والفائض.",
   "obs": "",
   "seed": {
    "2026Q1": 230190330,
    "2026Q2": 335392284,
    "2026Q3": 451393616,
    "2025Q3": 371089325
   }
  },
  {
   "code": "INV-PRJ-02",
   "dept": "INV",
   "section": "PRJ",
   "name": "المنصرف من موازنة المشاريع",
   "unit": "%",
   "kind": "percent",
   "basis": "stock",
   "source": "A",
   "system": "نظام الموازنة",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "يُخزَّن المبلغ من نظام الموازنة وتُحسب النسبة؛ النسب المعروضة كما وردت.",
   "obs": "",
   "seed": {
    "2026Q1": 7.9,
    "2026Q2": 29,
    "2026Q3": 37,
    "2025Q3": 19.6
   }
  },
  {
   "code": "INV-PRJ-03",
   "dept": "INV",
   "section": "PRJ",
   "name": "الارتباطات",
   "unit": "%",
   "kind": "percent",
   "basis": "stock",
   "source": "A",
   "system": "نظام الموازنة",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 7.6,
    "2026Q2": 3,
    "2026Q3": 1,
    "2025Q3": 6.1
   }
  },
  {
   "code": "INV-PRJ-04",
   "dept": "INV",
   "section": "PRJ",
   "name": "طلبات الطرح",
   "unit": "%",
   "kind": "percent",
   "basis": "stock",
   "source": "A",
   "system": "نظام الموازنة",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 31.0,
    "2026Q2": 21,
    "2026Q3": 20,
    "2025Q3": 28.1
   }
  },
  {
   "code": "INV-PRJ-05",
   "dept": "INV",
   "section": "PRJ",
   "name": "الدفعات المستحقة",
   "unit": "%",
   "kind": "percent",
   "basis": "stock",
   "source": "A",
   "system": "نظام الموازنة",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 53.5,
    "2026Q2": 48,
    "2026Q3": 37,
    "2025Q3": 30.7
   }
  },
  {
   "code": "INV-PRJ-06",
   "dept": "INV",
   "section": "PRJ",
   "name": "نسبة استخدام الموازنة",
   "unit": "%",
   "kind": "percent",
   "basis": "stock",
   "source": "C",
   "system": "محسوب في البرنامج",
   "direction": "up",
   "cover": [],
   "formula": "(المنصرف + الارتباطات + طلبات الطرح + الدفعات المستحقة) ÷ المعتمد",
   "note": "",
   "obs": "في الربع الأول نسب التوزيع من المستخدم (مجموعها 100%)، وفي الثالث من المعتمد (مجموعها 95%)؛ أساسان مختلفان.",
   "seed": {
    "2026Q1": 88.5,
    "2026Q2": 98,
    "2026Q3": 95,
    "2025Q3": 84.5
   },
   "calc": {
    "op": "sum",
    "of": [
     "INV-PRJ-02",
     "INV-PRJ-03",
     "INV-PRJ-04",
     "INV-PRJ-05"
    ]
   }
  },
  {
   "code": "INV-PRJ-07",
   "dept": "INV",
   "section": "PRJ",
   "name": "الفائض غير المستخدم",
   "unit": "%",
   "kind": "percent",
   "basis": "stock",
   "source": "C",
   "system": "محسوب في البرنامج",
   "direction": "neutral",
   "cover": [],
   "formula": "المعتمد − المستخدم",
   "note": "الربع الأول: 26.4 مليون ر.ق.",
   "obs": "",
   "seed": {
    "2026Q1": 11.5,
    "2026Q2": 2,
    "2026Q3": 5,
    "2025Q3": 15.5
   },
   "calc": {
    "op": "complement",
    "of": [
     "INV-PRJ-06"
    ]
   }
  },
  {
   "code": "INV-PRJ-08",
   "dept": "INV",
   "section": "PRJ",
   "name": "عدد المشاريع الوقفية",
   "unit": "عدد",
   "kind": "count",
   "basis": "stock",
   "source": "C",
   "system": "محسوب في البرنامج",
   "direction": "up",
   "cover": [
    "dept"
   ],
   "formula": "عدد المشاريع النشطة في سجل المشاريع",
   "note": "",
   "obs": "الربع الأول: 43 بينما مجموع الحالات المعروضة 40.",
   "seed": {
    "2026Q1": 43,
    "2026Q2": 40,
    "2026Q3": 44,
    "2025Q3": 23
   },
   "calc": {
    "op": "sum",
    "of": [
     "INV-PRJ-09",
     "INV-PRJ-10",
     "INV-PRJ-11",
     "INV-PRJ-12",
     "INV-PRJ-13"
    ]
   }
  },
  {
   "code": "INV-PRJ-09",
   "dept": "INV",
   "section": "PRJ",
   "name": "المشاريع تحت الطرح للتصميم",
   "unit": "عدد",
   "kind": "count",
   "basis": "stock",
   "source": "S",
   "system": "سجل المشاريع (القسم)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 3,
    "2026Q2": 6,
    "2026Q3": 3,
    "2025Q3": 0
   }
  },
  {
   "code": "INV-PRJ-10",
   "dept": "INV",
   "section": "PRJ",
   "name": "المشاريع تحت التصميم — الرئيسية",
   "unit": "عدد",
   "kind": "count",
   "basis": "stock",
   "source": "S",
   "system": "سجل المشاريع (القسم)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "قيمة 2025 (9) غير مفصولة بين رئيسية وصغيرة.",
   "obs": "",
   "seed": {
    "2026Q1": 6,
    "2026Q2": 6,
    "2026Q3": 6,
    "2025Q3": 9
   }
  },
  {
   "code": "INV-PRJ-11",
   "dept": "INV",
   "section": "PRJ",
   "name": "المشاريع تحت التصميم — الصغيرة",
   "unit": "عدد",
   "kind": "count",
   "basis": "stock",
   "source": "S",
   "system": "سجل المشاريع (القسم)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 21,
    "2026Q2": 15,
    "2026Q3": 23
   }
  },
  {
   "code": "INV-PRJ-12",
   "dept": "INV",
   "section": "PRJ",
   "name": "المشاريع تحت الطرح للتنفيذ",
   "unit": "عدد",
   "kind": "count",
   "basis": "stock",
   "source": "S",
   "system": "سجل المشاريع (القسم)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 3,
    "2026Q2": 4,
    "2026Q3": 4,
    "2025Q3": 4
   }
  },
  {
   "code": "INV-PRJ-13",
   "dept": "INV",
   "section": "PRJ",
   "name": "المشاريع تحت التنفيذ",
   "unit": "عدد",
   "kind": "count",
   "basis": "stock",
   "source": "S",
   "system": "سجل المشاريع (القسم)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 7,
    "2026Q2": 9,
    "2026Q3": 8,
    "2025Q3": 5
   }
  },
  {
   "code": "INV-PRJ-14",
   "dept": "INV",
   "section": "PRJ",
   "name": "المشاريع المكتملة والمفتتحة خلال السنة",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "S",
   "system": "سجل المشاريع (القسم)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2025Q3": 5
   }
  },
  {
   "code": "INV-PRJ-15",
   "dept": "INV",
   "section": "PRJ",
   "name": "سجل المشاريع الوقفية",
   "unit": "قائمة",
   "kind": "list",
   "basis": "list",
   "source": "S",
   "system": "سجل المشاريع (القسم)",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "حقول الصف: اسم المشروع، الحالة، الموازنة، المنصرف، نسبة الإنجاز الفعلي، تاريخ التسليم المتوقع. منه تُحسب كل أعداد الحالات.",
   "obs": "",
   "seed": {}
  },
  {
   "code": "FIN-ACC-01",
   "dept": "FIN",
   "section": "ACC",
   "name": "إجمالي حقوق الواقفين (القيمة الدفترية)",
   "unit": "ر.ق",
   "kind": "amount",
   "basis": "stock",
   "source": "A",
   "system": "النظام المالي (الأستاذ العام)",
   "direction": "up",
   "cover": [
    "gen",
    "dept"
   ],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 6537237491,
    "2026Q2": 6643551222,
    "2026Q3": 6749047956,
    "2025Q3": 6238040321
   }
  },
  {
   "code": "FIN-ACC-02",
   "dept": "FIN",
   "section": "ACC",
   "name": "العقارات والممتلكات والمعدات",
   "unit": "مليون ر.ق",
   "kind": "amount",
   "basis": "stock",
   "source": "A",
   "system": "النظام المالي (الأستاذ العام)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 2950.7,
    "2026Q2": 2901.8,
    "2026Q3": 2976.5,
    "2025Q3": 2689.5
   }
  },
  {
   "code": "FIN-ACC-03",
   "dept": "FIN",
   "section": "ACC",
   "name": "الأسهم والشركات الزميلة",
   "unit": "مليون ر.ق",
   "kind": "amount",
   "basis": "stock",
   "source": "A",
   "system": "النظام المالي (الأستاذ العام)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 2088.3,
    "2026Q2": 2204.4,
    "2026Q3": 2211.5,
    "2025Q3": 2092.9
   }
  },
  {
   "code": "FIN-ACC-04",
   "dept": "FIN",
   "section": "ACC",
   "name": "الودائع لأجل",
   "unit": "مليون ر.ق",
   "kind": "amount",
   "basis": "stock",
   "source": "A",
   "system": "النظام المالي (الأستاذ العام)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 2057.2,
    "2026Q2": 2057.2,
    "2026Q3": 2057.2,
    "2025Q3": 2040.3
   }
  },
  {
   "code": "FIN-ACC-05",
   "dept": "FIN",
   "section": "ACC",
   "name": "نقد وأرصدة البنوك",
   "unit": "مليون ر.ق",
   "kind": "amount",
   "basis": "stock",
   "source": "A",
   "system": "النظام المالي (الأستاذ العام)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 60.0,
    "2026Q2": 90.2,
    "2026Q3": 122.7,
    "2025Q3": 22.9
   }
  },
  {
   "code": "FIN-ACC-06",
   "dept": "FIN",
   "section": "ACC",
   "name": "ريع الوقف (الإيرادات)",
   "unit": "ر.ق",
   "kind": "amount",
   "basis": "ytd",
   "source": "A",
   "system": "النظام المالي (الأستاذ العام)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "يختلف عن ريع المحفظة في قسم تنمية الوقف (أساس محاسبي مقابل أساس المحافظ)؛ يُعرض كل منهما باسمه.",
   "obs": "",
   "seed": {
    "2026Q1": 74560000,
    "2026Q2": 210292271,
    "2026Q3": 289483838,
    "2025Q3": 318222453
   }
  },
  {
   "code": "FIN-ACC-07",
   "dept": "FIN",
   "section": "ACC",
   "name": "مصاريف الأنشطة وإدارة الوقف",
   "unit": "ر.ق",
   "kind": "amount",
   "basis": "ytd",
   "source": "A",
   "system": "النظام المالي (الأستاذ العام)",
   "direction": "down",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 63450000,
    "2026Q2": 124791408,
    "2026Q3": 207546064,
    "2025Q3": 202500874
   }
  },
  {
   "code": "FIN-ACC-08",
   "dept": "FIN",
   "section": "ACC",
   "name": "صافي الريع بعد المصاريف",
   "unit": "ر.ق",
   "kind": "amount",
   "basis": "ytd",
   "source": "C",
   "system": "محسوب في البرنامج",
   "direction": "up",
   "cover": [],
   "formula": "الإيرادات − المصاريف",
   "note": "مؤشر مقترح غير موجود في التقارير الحالية؛ يُحسب تلقائياً.",
   "obs": "",
   "seed": {
    "2026Q1": 11110000,
    "2026Q2": 85500863,
    "2026Q3": 81937774,
    "2025Q3": 115721579
   },
   "calc": {
    "op": "diff",
    "of": [
     "FIN-ACC-06",
     "FIN-ACC-07"
    ]
   }
  },
  {
   "code": "FIN-STB-01",
   "dept": "FIN",
   "section": "STB",
   "name": "إجمالي المعتمد للصرف — موازنة الدولة التشغيلية",
   "unit": "ر.ق",
   "kind": "amount",
   "basis": "stock",
   "source": "A",
   "system": "نظام الموازنة",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "المعتمد تغيّر من 8.0 مليون في الربع الأول إلى 7.5 مليون في الثاني دون إشارة؛ يلزم ترقيم نسخ الموازنة.",
   "seed": {
    "2026Q1": 8000000,
    "2026Q2": 7500000,
    "2026Q3": 7500000,
    "2025Q3": 5500000
   }
  },
  {
   "code": "FIN-STB-02",
   "dept": "FIN",
   "section": "STB",
   "name": "إجمالي المنصرف فعلياً — موازنة الدولة",
   "unit": "ر.ق",
   "kind": "amount",
   "basis": "ytd",
   "source": "A",
   "system": "نظام الموازنة",
   "direction": "up",
   "cover": [
    "dept"
   ],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 388879,
    "2026Q2": 2148763,
    "2026Q3": 5373981,
    "2025Q3": 2754209
   }
  },
  {
   "code": "FIN-STB-03",
   "dept": "FIN",
   "section": "STB",
   "name": "نسبة الصرف الإجمالية",
   "unit": "%",
   "kind": "percent",
   "basis": "ytd",
   "source": "C",
   "system": "محسوب في البرنامج",
   "direction": "up",
   "cover": [],
   "formula": "المنصرف ÷ المعتمد",
   "note": "",
   "obs": "2025 بكسرين عشريين (50.08%) و2026 عدد صحيح (72%)؛ دقة العرض غير موحدة.",
   "seed": {
    "2026Q1": 5,
    "2026Q2": 29,
    "2026Q3": 72,
    "2025Q3": 50.08
   },
   "calc": {
    "op": "ratio",
    "of": [
     "FIN-STB-02",
     "FIN-STB-01"
    ],
    "scale": 100
   }
  },
  {
   "code": "FIN-STB-04",
   "dept": "FIN",
   "section": "STB",
   "name": "بند: هدايا الواقفين",
   "unit": "ر.ق",
   "kind": "budgetline",
   "basis": "ytd",
   "source": "A",
   "system": "نظام الموازنة",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": {
     "spent": 0,
     "approved": 1008000
    },
    "2026Q2": {
     "spent": 0,
     "approved": 1008000
    },
    "2026Q3": {
     "spent": 1008000,
     "approved": 1008000
    },
    "2025Q3": {
     "spent": 0,
     "approved": 1040000
    }
   }
  },
  {
   "code": "FIN-STB-05",
   "dept": "FIN",
   "section": "STB",
   "name": "بند: الحملة الإعلانية في رمضان (إذاعة وتلفزيون)",
   "unit": "ر.ق",
   "kind": "budgetline",
   "basis": "ytd",
   "source": "A",
   "system": "نظام الموازنة",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": {
     "spent": 0,
     "approved": 800000
    },
    "2026Q2": {
     "spent": 684000,
     "approved": 684000
    },
    "2026Q3": {
     "spent": 684000,
     "approved": 684000
    },
    "2025Q3": {
     "spent": 744000,
     "approved": 744000
    }
   }
  },
  {
   "code": "FIN-STB-06",
   "dept": "FIN",
   "section": "STB",
   "name": "بند: مصروفات الهواتف (أوريدو)",
   "unit": "ر.ق",
   "kind": "budgetline",
   "basis": "ytd",
   "source": "A",
   "system": "نظام الموازنة",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "المعتمد 150 ألفاً في الربع الأول ثم 600 ألف بعده.",
   "seed": {
    "2026Q1": {
     "spent": 38905,
     "approved": 150000
    },
    "2026Q2": {
     "spent": 280187,
     "approved": 600000
    },
    "2026Q3": {
     "spent": 442090,
     "approved": 600000
    },
    "2025Q3": {
     "spent": 384951,
     "approved": 600000
    }
   }
  },
  {
   "code": "FIN-STB-07",
   "dept": "FIN",
   "section": "STB",
   "name": "بند: أوامر التكليف (مهام وظيفية)",
   "unit": "ر.ق",
   "kind": "budgetline",
   "basis": "ytd",
   "source": "A",
   "system": "نظام الموازنة",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": {
     "spent": 147000,
     "approved": 588000
    },
    "2026Q2": {
     "spent": 294000,
     "approved": 588000
    },
    "2026Q3": {
     "spent": 441000,
     "approved": 588000
    },
    "2025Q3": {
     "spent": 294000,
     "approved": 294000
    }
   }
  },
  {
   "code": "FIN-STB-08",
   "dept": "FIN",
   "section": "STB",
   "name": "بند: استئجار السيارات",
   "unit": "ر.ق",
   "kind": "budgetline",
   "basis": "ytd",
   "source": "A",
   "system": "نظام الموازنة",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "المعتمد تغيّر ثلاث مرات خلال السنة (458 → 471 → 507 ألفاً).",
   "seed": {
    "2026Q1": {
     "spent": 118503,
     "approved": 458220
    },
    "2026Q2": {
     "spent": 232008,
     "approved": 471348
    },
    "2026Q3": {
     "spent": 376944,
     "approved": 507288
    },
    "2025Q3": {
     "spent": 310428,
     "approved": 550800
    }
   }
  },
  {
   "code": "FIN-STB-09",
   "dept": "FIN",
   "section": "STB",
   "name": "بند: نفقات الحلقات الإذاعية (برنامج ذخر)",
   "unit": "ر.ق",
   "kind": "budgetline",
   "basis": "ytd",
   "source": "A",
   "system": "نظام الموازنة",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q2": {
     "spent": 0,
     "approved": 420000
    },
    "2026Q3": {
     "spent": 420000,
     "approved": 420000
    },
    "2025Q3": "غير متاح"
   }
  },
  {
   "code": "FIN-STB-10",
   "dept": "FIN",
   "section": "STB",
   "name": "بند: هدايا تذكارية للإدارة العامة للأوقاف",
   "unit": "ر.ق",
   "kind": "budgetline",
   "basis": "ytd",
   "source": "A",
   "system": "نظام الموازنة",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q2": {
     "spent": 0,
     "approved": 400000
    },
    "2026Q3": {
     "spent": 0,
     "approved": 400000
    },
    "2025Q3": "غير متاح"
   }
  },
  {
   "code": "FIN-STB-11",
   "dept": "FIN",
   "section": "STB",
   "name": "بند: مصروفات الكهرباء والماء (كهرماء)",
   "unit": "ر.ق",
   "kind": "budgetline",
   "basis": "ytd",
   "source": "A",
   "system": "نظام الموازنة",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "المعتمد 600 ألف في الربع الأول ثم 360 ألفاً.",
   "seed": {
    "2026Q1": {
     "spent": 47271,
     "approved": 600000
    },
    "2026Q2": {
     "spent": 145198,
     "approved": 360000
    },
    "2026Q3": {
     "spent": 303710,
     "approved": 360000
    },
    "2025Q3": {
     "spent": 196313,
     "approved": 395000
    }
   }
  },
  {
   "code": "FIN-STB-12",
   "dept": "FIN",
   "section": "STB",
   "name": "بند: مصروفات ضيافة ومؤتمرات وقرطاسية",
   "unit": "ر.ق",
   "kind": "budgetline",
   "basis": "ytd",
   "source": "A",
   "system": "نظام الموازنة",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": {
     "spent": 5200,
     "approved": 500000
    }
   }
  },
  {
   "code": "FIN-STB-13",
   "dept": "FIN",
   "section": "STB",
   "name": "بند: صيانة نظام الحريق (شركة أوروبا للمصاعد)",
   "unit": "ر.ق",
   "kind": "budgetline",
   "basis": "ytd",
   "source": "A",
   "system": "نظام الموازنة",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": {
     "spent": 32000,
     "approved": 112000
    }
   }
  },
  {
   "code": "FIN-PUR-01",
   "dept": "FIN",
   "section": "PUR",
   "name": "إجمالي طلبات الشراء والتكليف والمناقصات",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "A",
   "system": "نظام المشتريات",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 91,
    "2026Q2": 204,
    "2026Q3": 263,
    "2025Q3": 143
   },
   "calc": {
    "op": "sum",
    "of": [
     "FIN-PUR-04",
     "FIN-PUR-06",
     "FIN-PUR-08",
     "FIN-PUR-10"
    ]
   }
  },
  {
   "code": "FIN-PUR-02",
   "dept": "FIN",
   "section": "PUR",
   "name": "التكلفة التقديرية الإجمالية",
   "unit": "مليون ر.ق",
   "kind": "amount",
   "basis": "ytd",
   "source": "A",
   "system": "نظام المشتريات",
   "direction": "neutral",
   "cover": [
    "dept"
   ],
   "formula": "",
   "note": "",
   "obs": "491 في الربع الأول ثم 201 في الثاني؛ تراكمي ينقص (مناقصة عامة واحدة بتقدير 424.86 مليوناً).",
   "seed": {
    "2026Q1": 491,
    "2026Q2": 201,
    "2026Q3": 216.7,
    "2025Q3": 194.03
   },
   "calc": {
    "op": "sum",
    "of": [
     "FIN-PUR-05",
     "FIN-PUR-07",
     "FIN-PUR-09",
     "FIN-PUR-11"
    ]
   }
  },
  {
   "code": "FIN-PUR-03",
   "dept": "FIN",
   "section": "PUR",
   "name": "إجمالي قيمة التعاقد",
   "unit": "مليون ر.ق",
   "kind": "amount",
   "basis": "ytd",
   "source": "A",
   "system": "نظام المشتريات",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 25.4,
    "2026Q2": 88.0,
    "2026Q3": 140.2,
    "2025Q3": 114.16
   }
  },
  {
   "code": "FIN-PUR-04",
   "dept": "FIN",
   "section": "PUR",
   "name": "تكليف مباشر — عدد الطلبات",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "A",
   "system": "نظام المشتريات",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 50,
    "2026Q2": 105,
    "2026Q3": 124,
    "2025Q3": 72
   }
  },
  {
   "code": "FIN-PUR-05",
   "dept": "FIN",
   "section": "PUR",
   "name": "تكليف مباشر — التكلفة التقديرية",
   "unit": "مليون ر.ق",
   "kind": "amount",
   "basis": "ytd",
   "source": "A",
   "system": "نظام المشتريات",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 36.58,
    "2026Q2": 71.94,
    "2026Q3": 72.56,
    "2025Q3": 54.351
   }
  },
  {
   "code": "FIN-PUR-06",
   "dept": "FIN",
   "section": "PUR",
   "name": "مناقصة محدودة — عدد الطلبات",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "A",
   "system": "نظام المشتريات",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 28,
    "2026Q2": 68,
    "2026Q3": 96,
    "2025Q3": 32
   }
  },
  {
   "code": "FIN-PUR-07",
   "dept": "FIN",
   "section": "PUR",
   "name": "مناقصة محدودة — التكلفة التقديرية",
   "unit": "مليون ر.ق",
   "kind": "amount",
   "basis": "ytd",
   "source": "A",
   "system": "نظام المشتريات",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "29.37 ثم 27.39؛ تراكمي ينقص.",
   "seed": {
    "2026Q1": 29.37,
    "2026Q2": 27.39,
    "2026Q3": 31.97,
    "2025Q3": 17.611
   }
  },
  {
   "code": "FIN-PUR-08",
   "dept": "FIN",
   "section": "PUR",
   "name": "أمر شراء — عدد الطلبات",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "A",
   "system": "نظام المشتريات",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 7,
    "2026Q2": 17,
    "2026Q3": 23,
    "2025Q3": 9
   }
  },
  {
   "code": "FIN-PUR-09",
   "dept": "FIN",
   "section": "PUR",
   "name": "أمر شراء — التكلفة التقديرية",
   "unit": "مليون ر.ق",
   "kind": "amount",
   "basis": "ytd",
   "source": "A",
   "system": "نظام المشتريات",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "0.44 ثم 0.38؛ تراكمي ينقص.",
   "seed": {
    "2026Q1": 0.44,
    "2026Q2": 0.38,
    "2026Q3": 0.5,
    "2025Q3": 0.237
   }
  },
  {
   "code": "FIN-PUR-10",
   "dept": "FIN",
   "section": "PUR",
   "name": "مناقصة عامة — عدد الطلبات",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "A",
   "system": "نظام المشتريات",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 6,
    "2026Q2": 14,
    "2026Q3": 20,
    "2025Q3": 30
   }
  },
  {
   "code": "FIN-PUR-11",
   "dept": "FIN",
   "section": "PUR",
   "name": "مناقصة عامة — التكلفة التقديرية",
   "unit": "مليون ر.ق",
   "kind": "amount",
   "basis": "ytd",
   "source": "A",
   "system": "نظام المشتريات",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 424.86,
    "2026Q2": 101.38,
    "2026Q3": 111.65,
    "2025Q3": 121.825
   }
  },
  {
   "code": "FIN-CTL-01",
   "dept": "FIN",
   "section": "CTL",
   "name": "إجمالي المستندات المنجزة — الرقابة المالية",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "C",
   "system": "محسوب في البرنامج",
   "direction": "up",
   "cover": [],
   "formula": "قيود + سندات قبض + سندات إيداع + تسويات + سندات صرف",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 1168,
    "2026Q2": 3168,
    "2026Q3": 4595,
    "2025Q3": 5016
   },
   "calc": {
    "op": "sum",
    "of": [
     "FIN-CTL-02",
     "FIN-CTL-03",
     "FIN-CTL-04",
     "FIN-CTL-05",
     "FIN-CTL-06"
    ]
   }
  },
  {
   "code": "FIN-CTL-02",
   "dept": "FIN",
   "section": "CTL",
   "name": "قيود يومية",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "A",
   "system": "النظام المالي (الأستاذ العام)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "يُعدّ من النظام المالي إذا كان سير اعتماد المستندات موثقاً فيه، وإلا من سجل القسم.",
   "obs": "",
   "seed": {
    "2026Q1": 757,
    "2026Q2": 2142,
    "2026Q3": 3164,
    "2025Q3": 3313
   }
  },
  {
   "code": "FIN-CTL-03",
   "dept": "FIN",
   "section": "CTL",
   "name": "سندات قبض",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "A",
   "system": "النظام المالي (الأستاذ العام)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 179,
    "2026Q2": 450,
    "2026Q3": 625,
    "2025Q3": 796
   }
  },
  {
   "code": "FIN-CTL-04",
   "dept": "FIN",
   "section": "CTL",
   "name": "سندات إيداع",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "A",
   "system": "النظام المالي (الأستاذ العام)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 136,
    "2026Q2": 317,
    "2026Q3": 459,
    "2025Q3": 554
   }
  },
  {
   "code": "FIN-CTL-05",
   "dept": "FIN",
   "section": "CTL",
   "name": "تسويات بنكية",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "A",
   "system": "النظام المالي (الأستاذ العام)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "297 في 2025 و297 في 2026 (حتى سبتمبر)؛ تطابق يستحق التحقق.",
   "seed": {
    "2026Q1": 74,
    "2026Q2": 222,
    "2026Q3": 297,
    "2025Q3": 297
   }
  },
  {
   "code": "FIN-CTL-06",
   "dept": "FIN",
   "section": "CTL",
   "name": "سندات صرف",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "A",
   "system": "النظام المالي (الأستاذ العام)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 22,
    "2026Q2": 37,
    "2026Q3": 50,
    "2025Q3": 56
   }
  },
  {
   "code": "FIN-CTL-07",
   "dept": "FIN",
   "section": "CTL",
   "name": "إجمالي التدقيق على العقود (معاملة مدققة)",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "C",
   "system": "محسوب في البرنامج",
   "direction": "up",
   "cover": [],
   "formula": "مجموع أنواع المعاملات المدققة",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 283,
    "2026Q2": 545,
    "2026Q3": 817,
    "2025Q3": 611
   },
   "calc": {
    "op": "sum",
    "of": [
     "FIN-CTL-08",
     "FIN-CTL-09",
     "FIN-CTL-10",
     "FIN-CTL-11",
     "FIN-CTL-12"
    ]
   }
  },
  {
   "code": "FIN-CTL-08",
   "dept": "FIN",
   "section": "CTL",
   "name": "تدقيق عقود العقارات",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "S",
   "system": "سجل القسم (إكسل / ورقي)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 116,
    "2026Q2": 207,
    "2026Q3": 281,
    "2025Q3": 268
   }
  },
  {
   "code": "FIN-CTL-09",
   "dept": "FIN",
   "section": "CTL",
   "name": "مراجعة ترسيات مشاريع الموازنة",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "S",
   "system": "سجل القسم (إكسل / ورقي)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 80,
    "2026Q2": 158,
    "2026Q3": 244,
    "2025Q3": 149
   }
  },
  {
   "code": "FIN-CTL-10",
   "dept": "FIN",
   "section": "CTL",
   "name": "مراجعة عقود موازنة الوقف",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "S",
   "system": "سجل القسم (إكسل / ورقي)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 79,
    "2026Q2": 153,
    "2026Q3": 247,
    "2025Q3": 169
   }
  },
  {
   "code": "FIN-CTL-11",
   "dept": "FIN",
   "section": "CTL",
   "name": "مراجعة تقارير الأوقاف بنظارة الغير",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "S",
   "system": "سجل القسم (إكسل / ورقي)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q2": 21,
    "2026Q3": 21,
    "2025Q3": 19
   }
  },
  {
   "code": "FIN-CTL-12",
   "dept": "FIN",
   "section": "CTL",
   "name": "مراجعة ترسيات وعقود المتبرعين للمساجد",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "S",
   "system": "سجل القسم (إكسل / ورقي)",
   "direction": "up",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "8 في الربع الأول ثم 6 في الثاني؛ تراكمي ينقص.",
   "seed": {
    "2026Q1": 8,
    "2026Q2": 6,
    "2026Q3": 24,
    "2025Q3": 6
   }
  },
  {
   "code": "FIN-CTL-13",
   "dept": "FIN",
   "section": "CTL",
   "name": "إجمالي الرقابة المالية والتعاقدية",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "C",
   "system": "محسوب في البرنامج",
   "direction": "up",
   "cover": [
    "dept"
   ],
   "formula": "المستندات المنجزة + التدقيق على العقود",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 1451,
    "2026Q2": 3713,
    "2026Q3": 5412,
    "2025Q3": 5627
   },
   "calc": {
    "op": "sum",
    "of": [
     "FIN-CTL-01",
     "FIN-CTL-07"
    ]
   }
  },
  {
   "code": "FIN-ARC-01",
   "dept": "FIN",
   "section": "ARC",
   "name": "الخطابات الواردة الخارجية",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "A",
   "system": "نظام المراسلات (G2G)",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 747,
    "2026Q2": 1574,
    "2026Q3": 2429,
    "2025Q3": 2624
   }
  },
  {
   "code": "FIN-ARC-02",
   "dept": "FIN",
   "section": "ARC",
   "name": "الخطابات الصادرة الخارجية",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "A",
   "system": "نظام المراسلات (G2G)",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 176,
    "2026Q2": 373,
    "2026Q3": 590,
    "2025Q3": 1179
   }
  },
  {
   "code": "FIN-ARC-03",
   "dept": "FIN",
   "section": "ARC",
   "name": "النسخ الواردة لمكتب الأرشيف",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "A",
   "system": "نظام المراسلات (G2G)",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 1000,
    "2026Q2": 2271,
    "2026Q3": 3492,
    "2025Q3": 3026
   }
  },
  {
   "code": "FIN-ARC-04",
   "dept": "FIN",
   "section": "ARC",
   "name": "التعاميم والقرارات",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "A",
   "system": "نظام المراسلات (G2G)",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 25,
    "2026Q2": 74,
    "2026Q3": 99,
    "2025Q3": 105
   }
  },
  {
   "code": "FIN-ARC-05",
   "dept": "FIN",
   "section": "ARC",
   "name": "الإجراءات الواردة لمكتب الأرشيف",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "A",
   "system": "نظام المراسلات (G2G)",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 102,
    "2026Q2": 299,
    "2026Q3": 384,
    "2025Q3": 395
   }
  },
  {
   "code": "FIN-ARC-06",
   "dept": "FIN",
   "section": "ARC",
   "name": "الضمانات البنكية وشيكات المناقصات",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "A",
   "system": "نظام المراسلات (G2G)",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "",
   "seed": {
    "2026Q1": 38,
    "2026Q2": 111,
    "2026Q3": 214,
    "2025Q3": 96
   }
  },
  {
   "code": "FIN-ARC-07",
   "dept": "FIN",
   "section": "ARC",
   "name": "حالة الربط بنظام المراسلات الحكومية (G2G)",
   "unit": "حالة",
   "kind": "status",
   "basis": "text",
   "source": "M",
   "system": "سجل القسم (إكسل / ورقي)",
   "direction": "neutral",
   "cover": [],
   "formula": "",
   "note": "",
   "obs": "كُتبت «2G2» في التقارير الثلاثة؛ والبطاقتان المعروضتان لهذا الربط متطابقتان.",
   "seed": {
    "2026Q1": "تم الدمج",
    "2026Q2": "تم الدمج",
    "2026Q3": "تم الدمج",
    "2025Q3": "تم الدمج"
   }
  },
  {
   "code": "FIN-ARC-08",
   "dept": "FIN",
   "section": "ARC",
   "name": "إجمالي حركة الأرشيف المركزي",
   "unit": "عدد",
   "kind": "count",
   "basis": "ytd",
   "source": "C",
   "system": "محسوب في البرنامج",
   "direction": "neutral",
   "cover": [
    "dept"
   ],
   "formula": "الوارد الخارجي + الصادر الخارجي + النسخ الواردة + التعاميم",
   "note": "",
   "obs": "أرقام 2026 تطابق الصيغة تماماً، أما 4,150 لسنة 2025 فلا تطابق أي تركيبة من عناصر الصفحة 14.",
   "seed": {
    "2026Q1": 1948,
    "2026Q2": 4292,
    "2026Q3": 6610,
    "2025Q3": 4150
   },
   "calc": {
    "op": "sum",
    "of": [
     "FIN-ARC-01",
     "FIN-ARC-02",
     "FIN-ARC-03",
     "FIN-ARC-04"
    ]
   }
  }
 ],
 "unify": [
  {
   "id": "U01",
   "a": "INV-RE-01",
   "b": "INV-DEV-04",
   "confidence": "مرتفع",
   "default": "unified",
   "reason": "القيم متطابقة في كل الأرباع (54.42 / 113.5 / 170.9 و167.98 لسنة 2025)؛ «ريع الإيجارات» في تنمية الوقف هو نفسه «تحصيل الإيجارات» في العقارات.",
   "suggest": "توحيد: يُدخل في قسم العقارات ويُعرض في صفحة تنمية الوقف تلقائياً."
  },
  {
   "id": "U02",
   "a": "FIN-ACC-04",
   "b": "INV-DEV-05",
   "confidence": "مرتفع",
   "default": "pending",
   "reason": "«محفظة الودائع — القيمة» (2,057 مليون) في تنمية الوقف و«الودائع لأجل» (2,057.2 مليون) في حسابات الوقف هما الرصيد نفسه.",
   "suggest": "توحيد تحت مالك واحد (الأقرب للمصدر: حسابات الوقف من ميزان المراجعة، أو تنمية الوقف من كشوف البنوك)."
  },
  {
   "id": "U03",
   "a": "FIN-CTL-03",
   "b": "INV-RE-09",
   "confidence": "متوسط",
   "default": "pending",
   "reason": "«سندات قبض» في رقابة الأموال و«طلبات سندات القبض» في العقارات: قيمة 2025 متطابقة (796) لكن 2026 مختلفة (625 مقابل 541).",
   "suggest": "تحديد ما إذا كانا مؤشراً واحداً يُعدّ في مرحلتين (طلب ثم اعتماد)؛ إن كانا مختلفين يُعاد تسمية أحدهما."
  },
  {
   "id": "U04",
   "a": "FIN-ACC-06",
   "b": "INV-DEV-02",
   "confidence": "متوسط",
   "default": "separate",
   "reason": "«ريع الوقف (الإيرادات)» 289.48 مليون و«إجمالي ريع المحفظة» 289.22 مليون متقاربان لكن على أساسين (محاسبي / محافظ)، وغلاف الربع الثالث خلط بينهما.",
   "suggest": "إبقاؤهما منفصلين باسمين واضحين: «إيرادات الوقف (أساس محاسبي)» و«ريع المحافظ (أساس الاستثمار)»، مع اختيار واحد منهما للغلاف."
  },
  {
   "id": "U05",
   "a": "FIN-ACC-02",
   "b": "INV-DEV-03",
   "confidence": "منخفض",
   "default": "separate",
   "reason": "العقارات بالقيمة الدفترية (2,976.5 مليون) في الحسابات وبالقيمة السوقية (5,067 مليون) في تنمية الوقف؛ المعنى واحد والأساس مختلف.",
   "suggest": "إبقاؤهما منفصلين مع ذكر الأساس في الاسم."
  },
  {
   "id": "U06",
   "a": "FIN-ACC-03",
   "b": "INV-DEV-07",
   "confidence": "منخفض",
   "default": "separate",
   "reason": "«الأسهم والشركات الزميلة» (دفترية) تقابل مجموع الأسهم المدرجة وغير المدرجة (سوقية) في تنمية الوقف.",
   "suggest": "إبقاؤهما منفصلين مع ذكر الأساس في الاسم."
  },
  {
   "id": "U07",
   "a": "MSR-MKT-12",
   "b": "MSR-STD-05",
   "confidence": "مرتفع",
   "default": "pending",
   "reason": "«الفعاليات المدعومة» (14) ظهرت في صفحة الدراسات وصفحة التسويق وغلاف الإدارة في الربع الأول بالرقم نفسه.",
   "suggest": "توحيد في مؤشر واحد باسم «الحملات والفعاليات المدعومة والمنفذة» بمالك واحد."
  },
  {
   "id": "U08",
   "a": "FIN-ARC-02",
   "b": "MSR-WQF-19",
   "confidence": "منخفض",
   "default": "separate",
   "reason": "«الكتب والمراسلات مع الواقفين والنظار» جزء من «الخطابات الصادرة الخارجية» التي يعدّها الأرشيف المركزي.",
   "suggest": "إبقاؤهما منفصلين (جزء من كل) مع توضيح ذلك في الاسم."
  },
  {
   "id": "U09",
   "a": "FIN-CTL-06",
   "b": "INV-RE-11",
   "confidence": "منخفض",
   "default": "separate",
   "reason": "«سندات صرف» (50) في الرقابة و«طلبات الصرف» (511) في العقارات متشابها الاسم مختلفا المعنى والحجم.",
   "suggest": "إبقاؤهما منفصلين مع تسمية تمنع الخلط: «طلبات صرف عقارية» و«سندات صرف مدققة»."
  },
  {
   "id": "U10",
   "a": "FIN-STB-09",
   "b": "MSR-MKT-11",
   "confidence": "منخفض",
   "default": "separate",
   "reason": "حلقات برنامج «ذخر» تظهر كعدد حلقات في التسويق وكبند نفقات في موازنة الدولة.",
   "suggest": "مؤشران مرتبطان (عدد وتكلفة) لا يُوحَّدان، ويُربطان في التقرير."
  },
  {
   "id": "U11",
   "a": "FIN-STB-05",
   "b": "MSR-MKT-10",
   "confidence": "منخفض",
   "default": "separate",
   "reason": "إعلانات رمضان تظهر كعدد إعلانات في التسويق وكبند «الحملة الإعلانية في رمضان» في موازنة الدولة.",
   "suggest": "مؤشران مرتبطان (عدد وتكلفة) لا يُوحَّدان."
  },
  {
   "id": "U12",
   "a": "MSR-WQF-01",
   "b": "MSR-WQF-02",
   "confidence": "مرتفع",
   "default": "separate",
   "reason": "«الوصايا المستلمة» جزء من «إجمالي الحجج الوقفية ووثائق الوصايا».",
   "suggest": "إبقاؤهما: الأول إجمالي والثاني مكوّن منه؛ ويُستحسن إضافة «الحجج الوقفية» كمكوّن مستقل."
  }
 ],
 "cover": {
  "gen": [
   "FIN-ACC-01",
   "INV-DEV-01",
   "INV-DEV-02",
   "MSR-WQF-01",
   "INV-RE-01",
   "INV-PRJ-01",
   "MSR-WQF-03",
   "MSR-STD-01"
  ],
  "MSR": [
   "MSR-STD-02",
   "MSR-MKT-01",
   "MSR-STD-01",
   "MSR-WQF-15",
   "MSR-WQF-03",
   "MSR-WQF-01"
  ],
  "INV": [
   "INV-DEV-01",
   "INV-DEV-02",
   "INV-RE-01",
   "INV-PRJ-08",
   "INV-PRJ-01",
   "INV-RE-13"
  ],
  "FIN": [
   "FIN-STB-02",
   "FIN-ARC-08",
   "FIN-CTL-13",
   "FIN-PUR-02",
   "FIN-ACC-01"
  ]
 },
 "layout": {
  "WQF": [
   {
    "type": "hero",
    "of": "MSR-WQF-01",
    "sub": [
     "MSR-WQF-02"
    ],
    "labels": [
     "وصايا مستلمة"
    ]
   },
   {
    "type": "breakdown",
    "total": "MSR-WQF-15",
    "parts": [
     "MSR-WQF-03",
     "MSR-WQF-05",
     "MSR-WQF-08",
     "MSR-WQF-12",
     "MSR-WQF-14"
    ],
    "labels": [
     "بناء المساجد",
     "الأوقاف النقدية",
     "أوقاف الأسهم",
     "مراكز القرآن",
     "تبرعات أخرى"
    ]
   },
   {
    "type": "group",
    "title": "بناء المساجد",
    "of": [
     "MSR-WQF-03",
     "MSR-WQF-04"
    ],
    "labels": [
     "المبالغ المستلمة",
     "عدد المساجد"
    ]
   },
   {
    "type": "group",
    "title": "الأوقاف النقدية",
    "of": [
     "MSR-WQF-05",
     "MSR-WQF-06",
     "MSR-WQF-07"
    ],
    "labels": [
     "القيمة",
     "عدد الحجج",
     "أوقاف أقل من 100 ألف"
    ]
   },
   {
    "type": "group",
    "title": "أوقاف الأسهم",
    "of": [
     "MSR-WQF-08",
     "MSR-WQF-09"
    ],
    "labels": [
     "القيمة السوقية",
     "عدد الحجج"
    ]
   },
   {
    "type": "group",
    "title": "الأوقاف العقارية",
    "of": [
     "MSR-WQF-10",
     "MSR-WQF-11"
    ],
    "labels": [
     "عدد العقارات",
     "القيمة السوقية"
    ]
   },
   {
    "type": "group",
    "title": "مراكز تعليم القرآن الكريم",
    "of": [
     "MSR-WQF-12",
     "MSR-WQF-13"
    ],
    "labels": [
     "قيمة الدعم",
     "عدد المراكز"
    ]
   },
   {
    "type": "tiles",
    "title": "التواصل مع الواقفين والنظار",
    "of": [
     "MSR-WQF-16",
     "MSR-WQF-17",
     "MSR-WQF-18",
     "MSR-WQF-19",
     "MSR-WQF-20",
     "MSR-WQF-21",
     "MSR-WQF-22",
     "MSR-WQF-23"
    ],
    "labels": [
     "مكالمات الخط الساخن",
     "رسائل نصية للواقفين",
     "استقبال في مركز الواقفين",
     "كتب ومراسلات",
     "كتب التقرير السنوي للنظار",
     "كتب فتح حساب بنكي",
     "تقارير النظار المحوّلة",
     "تحديث سندات الملكية"
    ]
   }
  ],
  "STD": [
   {
    "type": "hero",
    "of": "MSR-STD-01",
    "sub": [
     "MSR-STD-02",
     "MSR-STD-03"
    ],
    "labels": [
     "مشاريع ومبادرات",
     "مستفيد"
    ]
   },
   {
    "type": "notes",
    "title": "المشاريع والمبادرات المدعومة",
    "of": [
     "MSR-STD-04"
    ]
   },
   {
    "type": "tiles",
    "title": "مؤشرات أخرى",
    "of": [
     "MSR-STD-05"
    ],
    "labels": [
     "الفعاليات المدعومة"
    ]
   }
  ],
  "MKT": [
   {
    "type": "breakdown",
    "total": "MSR-MKT-01",
    "parts": [
     "MSR-MKT-02",
     "MSR-MKT-03",
     "MSR-MKT-04",
     "MSR-MKT-05",
     "MSR-MKT-06",
     "MSR-MKT-07",
     "MSR-MKT-08",
     "MSR-MKT-09"
    ],
    "labels": [
     "وكالة الأنباء والصحف",
     "الموقع الرسمي",
     "وسائل التواصل",
     "صفحات الشرق",
     "صفحات الراية",
     "صفحات رمضان",
     "تصريحات وردود",
     "مسابقة رمضان"
    ],
    "hero": true
   },
   {
    "type": "tiles",
    "title": "البث والإذاعة",
    "of": [
     "MSR-MKT-10",
     "MSR-MKT-11"
    ],
    "labels": [
     "إعلانات رمضان",
     "حلقات برنامج ذخر"
    ]
   },
   {
    "type": "notes",
    "title": "الحملات والفعاليات",
    "of": [
     "MSR-MKT-12"
    ]
   },
   {
    "type": "notes",
    "title": "المعارض والمؤتمرات",
    "of": [
     "MSR-MKT-13"
    ]
   }
  ],
  "DEV": [
   {
    "type": "heroes",
    "of": [
     "INV-DEV-01",
     "INV-DEV-02"
    ]
   },
   {
    "type": "breakdown",
    "title": "تركيبة المحفظة",
    "total": "INV-DEV-01",
    "parts": [
     "INV-DEV-03",
     "INV-DEV-05",
     "INV-DEV-07",
     "INV-DEV-09"
    ],
    "labels": [
     "العقارية",
     "الودائع",
     "الأسهم المدرجة",
     "الأسهم غير المدرجة"
    ],
    "nototal": true
   },
   {
    "type": "breakdown",
    "title": "مصادر الريع",
    "total": "INV-DEV-02",
    "parts": [
     "INV-DEV-04",
     "INV-DEV-06",
     "INV-DEV-08",
     "INV-DEV-10"
    ],
    "labels": [
     "ريع العقارات",
     "عوائد الودائع",
     "أرباح الأسهم المدرجة",
     "أرباح غير المدرجة"
    ],
    "nototal": true
   },
   {
    "type": "notes",
    "title": "قراءة المقارنة",
    "of": [
     "INV-DEV-11"
    ],
    "quote": true
   }
  ],
  "RE": [
   {
    "type": "hero",
    "of": "INV-RE-01",
    "sub": [
     "INV-RE-03",
     "INV-RE-02"
    ],
    "labels": [
     "نسبة الإنجاز",
     "المستهدف"
    ]
   },
   {
    "type": "donut",
    "title": "حالة الوحدات",
    "parts": [
     "INV-RE-13",
     "INV-RE-14",
     "INV-RE-15"
    ],
    "labels": [
     "مؤجرة",
     "شاغرة",
     "تحت الصيانة"
    ]
   },
   {
    "type": "breakdown",
    "title": "توزيع طلبات العقارات",
    "total": "INV-RE-05",
    "parts": [
     "INV-RE-06",
     "INV-RE-09",
     "INV-RE-10",
     "INV-RE-11"
    ],
    "labels": [
     "صيانة",
     "سندات قبض",
     "عقود إيجار",
     "طلبات صرف"
    ]
   },
   {
    "type": "breakdown",
    "title": "طلبات الصيانة",
    "total": "INV-RE-06",
    "parts": [
     "INV-RE-07",
     "INV-RE-08"
    ],
    "labels": [
     "صيانة شاملة",
     "صيانات متفرقة"
    ]
   },
   {
    "type": "card",
    "of": "INV-RE-04"
   },
   {
    "type": "tiles",
    "title": "مؤشرات أخرى",
    "of": [
     "INV-RE-12"
    ],
    "labels": [
     "الوحدات حسب الحالة"
    ]
   }
  ],
  "PRJ": [
   {
    "type": "hero",
    "of": "INV-PRJ-01",
    "sub": [
     "INV-PRJ-06",
     "INV-PRJ-07"
    ],
    "labels": [
     "نسبة الاستخدام",
     "غير المستخدم"
    ]
   },
   {
    "type": "stack100",
    "title": "استخدام الموازنة المعتمدة",
    "parts": [
     "INV-PRJ-02",
     "INV-PRJ-03",
     "INV-PRJ-04",
     "INV-PRJ-05"
    ],
    "labels": [
     "منصرف",
     "ارتباطات",
     "طلبات طرح",
     "دفعات مستحقة"
    ],
    "rest": "غير مستخدم"
   },
   {
    "type": "bars",
    "title": "المشاريع الوقفية حسب الحالة",
    "total": "INV-PRJ-08",
    "parts": [
     "INV-PRJ-09",
     "INV-PRJ-10",
     "INV-PRJ-11",
     "INV-PRJ-12",
     "INV-PRJ-13"
    ],
    "labels": [
     "تحت الطرح للتصميم",
     "تحت التصميم — رئيسية",
     "تحت التصميم — صغيرة",
     "تحت الطرح للتنفيذ",
     "تحت التنفيذ"
    ]
   },
   {
    "type": "card",
    "of": "INV-PRJ-14"
   },
   {
    "type": "notes",
    "title": "سجل المشاريع",
    "of": [
     "INV-PRJ-15"
    ]
   }
  ],
  "ACC": [
   {
    "type": "hero",
    "of": "FIN-ACC-01"
   },
   {
    "type": "bars",
    "title": "مكونات الأصول",
    "parts": [
     "FIN-ACC-02",
     "FIN-ACC-03",
     "FIN-ACC-04",
     "FIN-ACC-05"
    ],
    "labels": [
     "العقارات والممتلكات والمعدات",
     "الأسهم والشركات الزميلة",
     "الودائع لأجل",
     "نقد وأرصدة البنوك"
    ]
   },
   {
    "type": "card",
    "of": "FIN-ACC-06"
   },
   {
    "type": "card",
    "of": "FIN-ACC-07"
   },
   {
    "type": "card",
    "of": "FIN-ACC-08"
   }
  ],
  "STB": [
   {
    "type": "hero",
    "of": "FIN-STB-02",
    "sub": [
     "FIN-STB-01",
     "FIN-STB-03"
    ],
    "labels": [
     "المعتمد للصرف",
     "نسبة الصرف"
    ],
    "meter": [
     "FIN-STB-02",
     "FIN-STB-01"
    ]
   },
   {
    "type": "meters",
    "title": "بنود المصروفات التشغيلية: المعتمد والمنصرف ونسبة الإنجاز",
    "of": [
     "FIN-STB-04",
     "FIN-STB-05",
     "FIN-STB-06",
     "FIN-STB-07",
     "FIN-STB-08",
     "FIN-STB-09",
     "FIN-STB-10",
     "FIN-STB-11",
     "FIN-STB-12",
     "FIN-STB-13"
    ],
    "labels": [
     "هدايا الواقفين",
     "الحملة الإعلانية في رمضان",
     "مصروفات الهواتف (أوريدو)",
     "أوامر التكليف",
     "استئجار السيارات",
     "حلقات برنامج ذخر",
     "هدايا تذكارية",
     "الكهرباء والماء (كهرماء)",
     "ضيافة ومؤتمرات وقرطاسية",
     "صيانة نظام الحريق"
    ]
   }
  ],
  "PUR": [
   {
    "type": "hero",
    "of": "FIN-PUR-02",
    "sub": [
     "FIN-PUR-01",
     "FIN-PUR-03"
    ],
    "labels": [
     "إجمالي الطلبات",
     "قيمة التعاقد"
    ]
   },
   {
    "type": "methods",
    "title": "حسب طريقة الطرح",
    "rows": [
     [
      "تكليف مباشر",
      "FIN-PUR-04",
      "FIN-PUR-05"
     ],
     [
      "مناقصة محدودة",
      "FIN-PUR-06",
      "FIN-PUR-07"
     ],
     [
      "أمر شراء",
      "FIN-PUR-08",
      "FIN-PUR-09"
     ],
     [
      "مناقصة عامة",
      "FIN-PUR-10",
      "FIN-PUR-11"
     ]
    ]
   }
  ],
  "CTL": [
   {
    "type": "hero",
    "of": "FIN-CTL-13",
    "sub": [
     "FIN-CTL-01",
     "FIN-CTL-07"
    ],
    "labels": [
     "مستندات منجزة",
     "معاملات مدققة"
    ]
   },
   {
    "type": "breakdown",
    "title": "الرقابة المالية: المستندات المنجزة",
    "total": "FIN-CTL-01",
    "parts": [
     "FIN-CTL-02",
     "FIN-CTL-03",
     "FIN-CTL-04",
     "FIN-CTL-05",
     "FIN-CTL-06"
    ],
    "labels": [
     "قيود يومية",
     "سندات قبض",
     "سندات إيداع",
     "تسويات بنكية",
     "سندات صرف"
    ]
   },
   {
    "type": "breakdown",
    "title": "التدقيق على العقود",
    "total": "FIN-CTL-07",
    "parts": [
     "FIN-CTL-08",
     "FIN-CTL-09",
     "FIN-CTL-10",
     "FIN-CTL-11",
     "FIN-CTL-12"
    ],
    "labels": [
     "عقود العقارات",
     "ترسيات مشاريع الموازنة",
     "عقود موازنة الوقف",
     "تقارير نظارة الغير",
     "عقود المتبرعين للمساجد"
    ]
   }
  ],
  "ARC": [
   {
    "type": "breakdown",
    "title": "حركة الأرشيف المركزي",
    "total": "FIN-ARC-08",
    "parts": [
     "FIN-ARC-01",
     "FIN-ARC-02",
     "FIN-ARC-03",
     "FIN-ARC-04"
    ],
    "labels": [
     "الوارد الخارجي",
     "الصادر الخارجي",
     "النسخ الواردة",
     "التعاميم والقرارات"
    ],
    "hero": true
   },
   {
    "type": "tiles",
    "title": "مؤشرات أخرى",
    "of": [
     "FIN-ARC-05",
     "FIN-ARC-06"
    ],
    "labels": [
     "الإجراءات الواردة للأرشيف",
     "ضمانات بنكية وشيكات مناقصات"
    ]
   },
   {
    "type": "notes",
    "title": "نظام المراسلات الحكومية G2G",
    "of": [
     "FIN-ARC-07"
    ]
   }
  ]
 }
};
