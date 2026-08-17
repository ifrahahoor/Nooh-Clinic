import { Doctor, ClinicService, OpeningHourDay, PatientReview, FAQItem, BlogPost } from '../types';

export const CLINIC_INFO = {
  name: 'DR NOOH CLINIC',
  nameUrdu: 'ڈاکٹر نوح کلینک',
  primaryTagline: 'Complete Family Healthcare',
  primaryTaglineUrdu: 'آپ کے اور آپ کے خاندان کی صحت کے لیے معیاری طبی سہولت',
  secondaryTagline: 'Caring Today, Healthy Tomorrow',
  secondaryTaglineUrdu: 'آج کی نگہداشت، صحت مند کل',
  phone: '0320-6455077',
  phoneRaw: '03206455077',
  whatsappNumber: '923206455077',
  whatsappPrefilledMessage: 'Assalam-o-Alaikum, I would like to book an appointment at Dr Nooh Clinic.',
  whatsappPrefilledMessageUrdu: 'السلام علیکم، میں ڈاکٹر نوح کلینک میں اپائنٹمنٹ بک کروانا چاہتا / چاہتی ہوں۔',
  address: {
    street: '136-A, Hunza Block, Allama Iqbal Town',
    city: 'Lahore',
    postalCode: '54000',
    country: 'Pakistan',
    full: '136-A, Hunza Block, Allama Iqbal Town, Lahore, 54000, Pakistan',
    fullUrdu: '136-اے، ہنزہ بلاک، علامہ اقبال ٹاؤن، لاہور، 54000، پاکستان'
  },
  googleMapsUrl: 'https://maps.google.com/?q=136-A+Hunza+Block+Allama+Iqbal+Town+Lahore+Pakistan',
  googleMapsEmbedQuery: '136-A+Hunza+Block+Allama+Iqbal+Town+Lahore',
  googleReviewUrl: 'https://search.google.com/local/writereview?placeid=ChIJDrNoohClinicLahore',
  verifiedRating: {
    stars: 5.0,
    reviewCount: 3,
    platform: 'Google Reviews'
  }
};

export const DOCTORS: Doctor[] = [
  {
    id: 'dr-muhammad-nooh',
    name: {
      en: 'Dr. Muhammad Nooh',
      ur: 'ڈاکٹر محمد نوح'
    },
    title: {
      en: 'General Physician & Family Physician',
      ur: 'جنرل فزیشن و فیملی فزیشن'
    },
    qualifications: 'MBBS (UHS) RPMC',
    specialty: {
      en: 'General Physician & Family Physician',
      ur: 'جنرل فزیشن اور فیملی فزیشن'
    },
    roles: {
      en: ['General Physician', 'Family Physician', 'Family Medicine', 'General OPD'],
      ur: ['جنرل فزیشن', 'فیملی فزیشن', 'فیملی میڈیسن', 'جنرل او پی ڈی']
    },
    focusAreas: {
      en: [
        'Comprehensive Family Health Consultations',
        'General OPD Assessments & Diagnostic Workups',
        'Blood Pressure & Hypertension Management',
        'Diabetes Monitoring & Routine Care',
        'Preventive Health Checkups for Adults & Seniors',
        'Minor Clinical Procedures'
      ],
      ur: [
        'خاندان کے تمام افراد کے عمومی طبی معائنے',
        'جنرل او پی ڈی اور تشخیصی جائزہ',
        'بلڈ پریشر اور ہائی بلڈ پریشر کا معائنہ',
        'شوگر (ذیابیطس) کی مانیٹرنگ اور دیکھ بھال',
        'بڑوں اور بزرگوں کے لیے حفاظتی ہیلتھ چیک اپ',
        'معمولی کلینیکل پروسیجرز'
      ]
    },
    bio: {
      en: 'Dr. Muhammad Nooh (MBBS UHS, RPMC) is a dedicated General and Family Physician providing personalized and attentive outpatient healthcare for patients of all age groups at Dr Nooh Clinic in Allama Iqbal Town, Lahore.',
      ur: 'ڈاکٹر محمد نوح (MBBS UHS, RPMC) ایک مخلص اور تجربہ کار جنرل و فیملی فزیشن ہیں جو علامہ اقبال ٹاؤن، لاہور میں ہر عمر کے مریضوں کو بہترین اور ہمدردانہ طبی خدمات فراہم کر رہے ہیں۔'
    },
    timingNote: {
      en: 'Available during evening clinic hours and Sunday clinic slots.',
      ur: 'شام کے اوقات اور اتوار کو کلینک میں دستیاب۔'
    },
    gender: 'male'
  },
  {
    id: 'dr-zuha-sana',
    name: {
      en: 'Dr. Zuha Sana',
      ur: 'ڈاکٹر زہا ثناء'
    },
    title: {
      en: 'General Physician',
      ur: 'جنرل فزیشن'
    },
    qualifications: 'MBBS (UHS) RPMC',
    specialty: {
      en: 'General Physician',
      ur: 'جنرل فزیشن'
    },
    roles: {
      en: ['General Physician', "Women's Health", 'Child Health & Care', 'General OPD'],
      ur: ['جنرل فزیشن', 'خواتین کی صحت', 'بچوں کی صحت اور نگہداشت', 'جنرل او پی ڈی']
    },
    focusAreas: {
      en: [
        "General Women's Healthcare Consultations",
        'Maternal & General Wellness Guidance',
        'Child Health, Growth & Routine Wellness',
        'General OPD for Female Patients & Families',
        'Preventive Vaccinations & Health Advice',
        'Lifestyle & Nutritional Consultation'
      ],
      ur: [
        'خواتین کی عمومی صحت اور مشاورت',
        'ماؤں اور خواتین کے عمومی مسائل پر رہنمائی',
        'بچوں کی نشوونما اور عمومی نگہداشت',
        'خواتین اور بچوں کے لیے جنرل او پی ڈی',
        'حفاظتی ٹیکے اور صحت عامہ کی احتیاطی تدابیر',
        'طرز زندگی اور غذائی مشورے'
      ]
    },
    bio: {
      en: 'Dr. Zuha Sana (MBBS UHS, RPMC) is a compassionate General Physician practicing at Dr Nooh Clinic, providing general outpatient care with particular focus on supportive women’s health consultations, child wellness, and family healthcare.',
      ur: 'ڈاکٹر زہا ثناء (MBBS UHS, RPMC) ڈاکٹر نوح کلینک میں جنرل فزیشن کے طور پر خدمات انجام دے رہی ہیں، جن کی خصوصی توجہ خواتین کی عمومی صحت کے مسائل، بچوں کی نگہداشت اور فیملی ہیلتھ کیئر پر ہے۔'
    },
    timingNote: {
      en: 'Available for general OPD and family healthcare consultations during scheduled clinic hours.',
      ur: 'مقررہ کلینک اوقات میں جنرل او پی ڈی اور فیملی ہیلتھ مشاورت کے لیے دستیاب۔'
    },
    gender: 'female'
  }
];

export const CLINIC_SERVICES: ClinicService[] = [
  {
    id: 'general-opd',
    slug: 'general-opd',
    title: {
      en: 'General OPD',
      ur: 'جنرل او پی ڈی'
    },
    shortDescription: {
      en: 'General medical consultation and assessment for everyday illnesses, symptoms, and health reviews.',
      ur: 'روزمرہ کی بیماریوں، علامات اور طبی جائزے کے لیے عمومی میڈیکل کنسلٹیشن اور تشخیص۔'
    },
    fullDescription: {
      en: 'Our General Outpatient Department (OPD) offers prompt and thorough medical consultations for patients experiencing acute symptoms such as fever, cough, flu, stomach discomfort, aches, allergies, and generalized fatigue. Our qualified physicians conduct careful physical assessments and guide you with accurate treatment plans.',
      ur: 'ہمارا جنرل او پی ڈی بخار، کھانسی، نزلہ، زکام، پیٹ کے امراض، جسمانی درد اور الرجی جیسی فوری بیماریوں کے لیے جامع معائنہ اور علاج فراہم کرتا ہے۔'
    },
    whoBenefits: {
      en: [
        'Individuals with sudden fever, throat infection, or viral illnesses',
        'Patients needing medical evaluation for unexplained aches or pain',
        'Anyone seeking routine primary health checks and prescription reviews'
      ],
      ur: [
        'اچانک بخار، گلے کے انفیکشن یا وائرل بیماریوں میں مبتلا افراد',
        'درد یا نامعلوم جسمانی تکلیف کا معائنہ کروانے والے مریض',
        'معمول کے طبی چیک اپ اور نسخے کی تجدید کے خواہشمند افراد'
      ]
    },
    whatItInvolves: {
      en: [
        'Detailed clinical history taking & physical examination',
        'Vital signs recording (Temperature, Pulse, Blood Pressure, Oxygen Saturation)',
        'Evidence-based prescription & guidance on recovery'
      ],
      ur: [
        'تفصیلی ہسٹری اور جسمانی معائنہ',
        'اہم علامات کا ریکارڈ (درجہ حرارت، نبض، بلڈ پریشر، آکسیجن)',
        'معیاری ادویات کی تجویز اور صحت یابی کے رہنما اصول'
      ]
    },
    iconName: 'Stethoscope',
    tag: {
      en: 'Primary Care',
      ur: 'بنیادی نگہداشت'
    }
  },
  {
    id: 'family-medicine',
    slug: 'family-medicine',
    title: {
      en: 'Family Medicine',
      ur: 'فیملی میڈیسن'
    },
    shortDescription: {
      en: 'Continuous, comprehensive healthcare support for individuals and all members of your family.',
      ur: 'آپ کے پورے خاندان کے تمام افراد کے لیے مسلسل اور جامع طبی نگہداشت۔'
    },
    fullDescription: {
      en: 'Family medicine at Dr Nooh Clinic is designed to be your family’s trusted first port of call. We provide holistic medical care spanning all generations—from young children to elderly parents—understanding your household’s unique medical background and preventive needs.',
      ur: 'ڈاکٹر نوح کلینک میں فیملی میڈیسن پورے خاندان کے لیے قابلِ اعتماد طبی سہولت ہے، جس میں بچوں سے لے کر بزرگوں تک تمام افراد کا خیال رکھا جاتا ہے۔'
    },
    whoBenefits: {
      en: [
        'Families seeking a dedicated neighborhood doctor',
        'Households managing recurring seasonal or chronic conditions',
        'Patients of all age brackets needing coordinated preventive care'
      ],
      ur: [
        'خاندان جو اپنے علاقے میں مستقل قابلِ اعتماد ڈاکٹر کے متلاشی ہیں',
        'موسمی یا پرانی بیماریوں کا شکار فیملی ممبرز',
        'تمام عمر کے افراد جنہیں مستقل نگہداشت درکار ہے'
      ]
    },
    whatItInvolves: {
      en: [
        'Longitudinal health records for your whole family',
        'Preventive health screenings and lifestyle guidance',
        'Timely referrals and follow-up management'
      ],
      ur: [
        'خاندان کا باقاعدہ میڈیکل ریکارڈ',
        'حفاظتی اسکریننگ اور لائف اسٹائل کی رہنمائی',
        'ضرورت کے مطابق فالو اپ اور خصوصی مشورے'
      ]
    },
    iconName: 'Users',
    tag: {
      en: 'All Ages',
      ur: 'تمام عمر کے لیے'
    }
  },
  {
    id: 'child-health',
    slug: 'child-health',
    title: {
      en: 'Child Health & Care',
      ur: 'بچوں کی صحت اور نگہداشت'
    },
    shortDescription: {
      en: 'Gentle, friendly healthcare services and wellness checks for infants, toddlers, and growing children.',
      ur: 'شیر خوار، نوزائیدہ اور بڑھتے ہوئے بچوں کے لیے پرسکون اور ہمدردانہ طبی معائنہ۔'
    },
    fullDescription: {
      en: 'We understand that children require a gentle and reassuring touch. Dr Nooh Clinic provides general child health reviews, monitoring childhood fevers, respiratory infections, stomach upsets, skin rashes, dietary intake, and routine developmental milestones.',
      ur: 'ہم سمجھتے ہیں کہ بچوں کو خاص توجہ اور نرمی کی ضرورت ہوتی ہے۔ ڈاکٹر نوح کلینک میں بچوں کے بخار، سانس، پیٹ کی خرابی اور نشوونما کا جائزہ لیا جاتا ہے۔'
    },
    whoBenefits: {
      en: [
        'Infants and children experiencing acute fevers, coughs, or tummy aches',
        'Parents seeking advice on childhood growth, nutrition, and weight',
        'Children needing routine wellness checks and vaccination consultations'
      ],
      ur: [
        'بخار، کھانسی یا پیٹ کے درد میں مبتلا بچے',
        'بچوں کی نشوونما، غذا اور وزن سے متعلق رہنمائی کے خواہشمند والدین',
        'بچوں کے معمول کے چیک اپ اور حفاظتی ٹیکوں کے مشورے'
      ]
    },
    whatItInvolves: {
      en: [
        'Gentle physical evaluation in a child-friendly environment',
        'Growth and weight assessment support',
        'Guidance for parents on hydration, nutrition, and fever care at home'
      ],
      ur: [
        'بچوں کے موافق پرسکون ماحول میں معائنہ',
        'بچوں کی نشوونما اور وزن کی جانچ',
        'گھر پر بخار اور خوراک کے انتظام کے لیے والدین کو رہنمائی'
      ]
    },
    iconName: 'Baby',
    tag: {
      en: 'Pediatric Care',
      ur: 'بچوں کی نگہداشت'
    }
  },
  {
    id: 'womens-health',
    slug: 'womens-health',
    title: {
      en: "Gyne Care / Women's Health",
      ur: 'خواتین کی صحت و گائنی کیئر'
    },
    shortDescription: {
      en: "General women's healthcare consultation, maternity wellness advice, and reproductive health guidance.",
      ur: 'خواتین کی عمومی صحت، زچگی کے دوران دیکھ بھال اور طبی مشورے۔'
    },
    fullDescription: {
      en: 'Dr. Zuha Sana and the medical team at Dr Nooh Clinic provide respectful and confidential consultations for women’s general healthcare. This includes general wellness advice, menstrual cycle health, routine antenatal guidance, nutritional support, and general gyne care consultations.',
      ur: 'ڈاکٹر نوح کلینک میں خواتین کے لیے پردے اور رازداری کے ساتھ عمومی طبی مشاورت، غذائی رہنمائی اور گائنی کیئر کی سہولت میسر ہے۔'
    },
    whoBenefits: {
      en: [
        'Women seeking confidential general health assessments',
        'Expectant mothers seeking supportive general wellness checkups',
        'Young women and mothers with nutritional and hormonal questions'
      ],
      ur: [
        'رازداری کے ساتھ طبی معائنہ کروانے والی خواتین',
        'حمل کے دوران عمومی چیک اپ اور مشورہ چاہنے والی مائیں',
        'غذائی کمی یا کمزوری کا شکار خواتین'
      ]
    },
    whatItInvolves: {
      en: [
        'Private consultation room with female doctor availability',
        'General health and wellness reviews tailored for women',
        'Nutritional guidance, anemia screenings, and preventive advice'
      ],
      ur: [
        'خاتون ڈاکٹر کی دستیابی کے ساتھ نجی اور آرام دہ ماحول',
        'خواتین کے لیے مخصوص طبی جائزہ اور خون کی کمی (انیمیا) کی جانچ',
        'صحت بخش غذا اور لائف اسٹائل رہنمائی'
      ]
    },
    iconName: 'HeartHandshake',
    tag: {
      en: "Women's Wellness",
      ur: 'خواتین کی بہبود'
    }
  },
  {
    id: 'vaccination',
    slug: 'vaccination',
    title: {
      en: 'Vaccination',
      ur: 'حفاظتی ٹیکے (ویکسینیشن)'
    },
    shortDescription: {
      en: 'Immunization advice and routine vaccination services subject to clinic stock and schedule.',
      ur: 'کلینک کے شیڈول کے مطابق معمول کے حفاظتی ٹیکوں کی دستیابی اور رہنمائی۔'
    },
    fullDescription: {
      en: 'Immunization is a vital shield for infants, children, and adults against preventable infectious diseases. We provide professional vaccination consultations, schedule tracking, and administer routine vaccines available at our clinic.',
      ur: 'حفاظتی ٹیکے مہلک بیماریوں سے بچاؤ کا سب سے مؤثر ذریعہ ہیں۔ کلینک میں شیڈول کے مطابق بچوں اور بڑوں کے لیے ویکسینیشن رہنمائی دی جاتی ہے۔'
    },
    whoBenefits: {
      en: [
        'Newborns and infants following national immunization schedules',
        'Children requiring booster doses and catch-up vaccines',
        'Adults and elderly patients seeking seasonal or travel protection'
      ],
      ur: [
        'نوزائیدہ بچے جنہیں حفاظتی ٹیکوں کے کورس کی ضرورت ہو',
        'بوسٹر ڈوز کے ضرورت مند بچے',
        'موسمی بیماریوں سے بچاؤ کے خواہشمند بڑے اور بزرگ'
      ]
    },
    whatItInvolves: {
      en: [
        'Vaccination card review and schedule planning',
        'Pre-vaccination health check to ensure patient is fit for inoculation',
        'Safe and hygienic administration'
      ],
      ur: [
        'ویکسینیشن کارڈ کا جائزہ اور شیڈول کی ترتیب',
        'ٹیکہ لگانے سے قبل مریض کی صحت کا معائنہ',
        'صاف ستھرا اور محفوظ طریقہ کار'
      ]
    },
    iconName: 'ShieldPlus',
    tag: {
      en: 'Preventive',
      ur: 'حفاظتی اقدام'
    }
  },
  {
    id: 'bp-diabetes-care',
    slug: 'bp-diabetes-care',
    title: {
      en: 'BP & Diabetes Care',
      ur: 'بلڈ پریشر اور شوگر کی دیکھ بھال'
    },
    shortDescription: {
      en: 'General monitoring, medication reviews, and lifestyle management support for blood pressure and diabetes.',
      ur: 'بلڈ پریشر اور شوگر کا باقاعدہ معائنہ، ادویات کا جائزہ اور پرہیز کی رہنمائی۔'
    },
    fullDescription: {
      en: 'Hypertension (high blood pressure) and diabetes mellitus require structured, ongoing monitoring to prevent long-term complications. At Dr Nooh Clinic, we offer blood pressure measurement, blood sugar tracking, medication adjustments, and personalized diet guidance.',
      ur: 'ہائی بلڈ پریشر اور شوگر کو قابو میں رکھنا طویل المدتی پیچیدگیوں سے بچاتا ہے۔ ڈاکٹر نوح کلینک میں بی پی اور شوگر کی باقاعدہ جانچ اور ادویات کی ترتیب کی جاتی ہے۔'
    },
    whoBenefits: {
      en: [
        'Patients diagnosed with high blood pressure or diabetes',
        'Individuals experiencing dizziness, headaches, or unusual thirst',
        'Seniors needing frequent vital checkups close to home'
      ],
      ur: [
        'ہائی بلڈ پریشر یا شوگر کے تصدیق شدہ مریض',
        'چکر، سر درد یا غیر معمولی پیاس محسوس کرنے والے افراد',
        'بزرگ شہری جنہیں گھر کے قریب باقاعدہ چیک اپ درکار ہو'
      ]
    },
    whatItInvolves: {
      en: [
        'Accurate blood pressure measurement and blood glucose screening',
        'Review of current prescription medications and dosages',
        'Customized lifestyle, sodium intake, and dietary advice'
      ],
      ur: [
        'بلڈ پریشر اور شوگر کا درست معائنہ',
        'استعمال شدہ ادویات اور خوراک کا تفصیلی جائزہ',
        'نمک، میٹھے کے پرہیز اور ورزش کی رہنمائی'
      ]
    },
    iconName: 'Activity',
    tag: {
      en: 'Chronic Care',
      ur: 'دائمی امراض کی دیکھ بھال'
    }
  },
  {
    id: 'minor-procedures',
    slug: 'minor-procedures',
    title: {
      en: 'Minor Procedures',
      ur: 'معمولی طبی پروسیجرز'
    },
    shortDescription: {
      en: 'Aseptic wound dressing, stitch removal, nebulization, ear irrigation, and minor clinical procedures.',
      ur: 'زخموں کی مرہم پٹی، ٹانکے کھولنا، نیبولائزیشن اور دیگر بنیادی کلینیکل پروسیجرز۔'
    },
    fullDescription: {
      en: 'Our clinical setup is equipped to perform minor primary outpatient procedures in a sterile, safe environment. Services include wound cleaning, dressing changes, minor suturing, stitch removals, nebulization for acute asthma or chest congestion, and emergency first aid stabilization.',
      ur: 'کلینک میں صفائی اور جراثیم سے پاک ماحول میں زخموں کی ڈریسنگ، ٹانکے کھولنا، نیبولائزر لگانا اور بنیادی ابتدائی طبی امداد دی جاتی ہے۔'
    },
    whoBenefits: {
      en: [
        'Patients with minor cuts, abrasions, or burns needing antiseptic dressing',
        'Patients with wheezing, asthma flare-ups needing immediate nebulization',
        'Post-operative patients requiring routine stitch/staple removal'
      ],
      ur: [
        'معمولی کٹ، چھلنے یا جلنے کے زخموں کی ڈریسنگ کے ضرورت مند',
        'دمہ یا سینے کی جکڑن کے مریض جنہیں نیبولائزر کی ضرورت ہو',
        'آپریشن کے بعد ٹانکے کھلوانے والے مریض'
      ]
    },
    whatItInvolves: {
      en: [
        'Sterile single-use medical consumables and antiseptic protocols',
        'Gentle and pain-conscious clinical technique',
        'Wound care instructions for home recovery'
      ],
      ur: [
        'جراثیم سے پاک ڈسپوزایبل اشیاء کا استعمال',
        'آرام دہ اور احتیاط پر مبنی طریقہ کار',
        'گھر پر زخم کی دیکھ بھال کی ہدایات'
      ]
    },
    iconName: 'Bandage',
    tag: {
      en: 'Clinical Care',
      ur: 'کلینیکل سہولت'
    }
  },
  {
    id: 'indoor-pharmacy',
    slug: 'indoor-pharmacy',
    title: {
      en: 'Indoor Pharmacy',
      ur: 'انڈور فارمیسی'
    },
    shortDescription: {
      en: 'Convenient on-site access to genuine prescribed medicines, primary first-aid items, and healthcare essentials.',
      ur: 'مستند اور معیاری تجویز کردہ ادویات اور ابتدائی طبی اشیاء کلینک کے اندر ہی دستیاب۔'
    },
    fullDescription: {
      en: 'Save time and avoid hassle with our on-site indoor pharmacy. Patients can immediately collect genuine, properly stored medications prescribed by our doctors right after their consultation, ensuring adherence to the treatment plan without needing to visit multiple medical stores.',
      ur: 'کلینک کے اندر موجود فارمیسی سے معائنے کے بعد ڈاکٹر کی تجویز کردہ اصلی اور معیاری ادویات فوری طور پر حاصل کریں تاکہ وقت کا زیاں نہ ہو۔'
    },
    whoBenefits: {
      en: [
        'Patients wanting immediate access to prescribed treatment',
        'Families looking for authentic, temperature-controlled medicines',
        'Neighborhood residents needing essential first-aid supplies'
      ],
      ur: [
        'مریض جو معائنے کے فوری بعد نسخے کی دوائیں حاصل کرنا چاہتے ہیں',
        'معیاری اور مستند ادویات کے خواہشمند افراد',
        'ابتدائی طبی امداد کی ضروری اشیاء کی فوری فراہمی'
      ]
    },
    whatItInvolves: {
      en: [
        'Prescription verification and medication counseling',
        'Proper dosage and timing explanations by clinic staff',
        'Convenient one-stop clinic experience'
      ],
      ur: [
        'نسخے کی تصدیق اور ادویات کے استعمال کی رہنمائی',
        'دوائی کی خوراک اور وقت کے بارے میں واضح ہدایات',
        'ایک ہی چھت تلے مکمل طبی سہولت'
      ]
    },
    iconName: 'Pill',
    tag: {
      en: 'On-Site',
      ur: 'کلینک کے اندر'
    }
  }
];

export const OPENING_HOURS: OpeningHourDay[] = [
  {
    dayIndex: 1, // Monday
    dayName: {
      en: 'Monday',
      ur: 'پیر'
    },
    hours: {
      en: '4:00 PM – 11:30 PM',
      ur: 'شام 4:00 تا رات 11:30'
    },
    openTime24: '16:00',
    closeTime24: '23:30'
  },
  {
    dayIndex: 2, // Tuesday
    dayName: {
      en: 'Tuesday',
      ur: 'منگل'
    },
    hours: {
      en: '4:00 PM – 12:00 AM',
      ur: 'شام 4:00 تا رات 12:00'
    },
    openTime24: '16:00',
    closeTime24: '24:00'
  },
  {
    dayIndex: 3, // Wednesday
    dayName: {
      en: 'Wednesday',
      ur: 'بدھ'
    },
    hours: {
      en: '4:00 PM – 12:00 AM',
      ur: 'شام 4:00 تا رات 12:00'
    },
    openTime24: '16:00',
    closeTime24: '24:00'
  },
  {
    dayIndex: 4, // Thursday
    dayName: {
      en: 'Thursday',
      ur: 'جمعرات'
    },
    hours: {
      en: '4:00 PM – 12:00 AM',
      ur: 'شام 4:00 تا رات 12:00'
    },
    openTime24: '16:00',
    closeTime24: '24:00'
  },
  {
    dayIndex: 5, // Friday
    dayName: {
      en: 'Friday',
      ur: 'جمعہ'
    },
    hours: {
      en: '4:00 PM – 12:00 AM',
      ur: 'شام 4:00 تا رات 12:00'
    },
    openTime24: '16:00',
    closeTime24: '24:00'
  },
  {
    dayIndex: 6, // Saturday
    dayName: {
      en: 'Saturday',
      ur: 'ہفتہ'
    },
    hours: {
      en: '4:00 PM – 12:00 AM',
      ur: 'شام 4:00 تا رات 12:00'
    },
    openTime24: '16:00',
    closeTime24: '24:00'
  },
  {
    dayIndex: 0, // Sunday
    dayName: {
      en: 'Sunday',
      ur: 'اتوار'
    },
    hours: {
      en: '10:00 AM – 11:30 PM',
      ur: 'صبح 10:00 تا رات 11:30'
    },
    openTime24: '10:00',
    closeTime24: '23:30',
    isSunday: true
  }
];

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: 'rev-1',
    author: 'Verified Patient',
    rating: 5,
    date: 'Google Review',
    source: 'Google Verified Review',
    comment: {
      en: 'Outstanding patient care by Dr Muhammad Nooh.',
      ur: 'ڈاکٹر محمد نوح کی جانب سے مریضوں کی بہترین اور شاندار دیکھ بھال۔'
    }
  },
  {
    id: 'rev-2',
    author: 'Local Patient',
    rating: 5,
    date: 'Google Review',
    source: 'Google Verified Review',
    comment: {
      en: 'Good doctors and staff. Very helpful for family consultations.',
      ur: 'بہت اچھے ڈاکٹرز اور عملہ۔ فیملی چیک اپ کے لیے بہترین اور معاون۔'
    }
  },
  {
    id: 'rev-3',
    author: 'Clinic Visitor',
    rating: 5,
    date: 'Google Review',
    source: 'Google Verified Review',
    comment: {
      en: 'Professional doctor and pleasant clinic environment in Allama Iqbal Town.',
      ur: 'پیشہ ورانہ ڈاکٹر اور علامہ اقبال ٹاؤن میں پرسکون اور صاف ستھرا ماحول۔'
    }
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'timings',
    question: {
      en: 'What are the clinic timings?',
      ur: 'کلینک کے اوقات کیا ہیں؟'
    },
    answer: {
      en: 'Dr Nooh Clinic is open Monday through Saturday from 4:00 PM to 12:00 AM (Monday closes at 11:30 PM). On Sunday, the clinic is open from 10:00 AM to 11:30 PM. Please check our Clinic Hours section for real-time status.',
      ur: 'ڈاکٹر نوح کلینک پیر سے ہفتہ شام 4:00 سے رات 12:00 بجے تک (پیر کو رات 11:30 بجے تک) کھلا رہتا ہے۔ اتوار کو کلینک صبح 10:00 سے رات 11:30 بجے تک کھلا رہتا ہے۔'
    }
  },
  {
    id: 'faq-2',
    category: 'general',
    question: {
      en: 'Where is Dr Nooh Clinic located?',
      ur: 'ڈاکٹر نوح کلینک کہاں واقع ہے؟'
    },
    answer: {
      en: 'The clinic is located at 136-A, Hunza Block, Allama Iqbal Town, Lahore, 54000, Pakistan. You can use the "Get Directions" button on our website for instant navigation via Google Maps.',
      ur: 'کلینک 136-اے، ہنزہ بلاک، علامہ اقبال ٹاؤن، لاہور، 54000 میں واقع ہے۔ آپ گوگل میپس کے ذریعے باآسانی راستہ تلاش کر سکتے ہیں۔'
    }
  },
  {
    id: 'faq-3',
    category: 'appointment',
    question: {
      en: 'How can I book an appointment?',
      ur: 'میں اپائنٹمنٹ کیسے بک کروا سکتا / سکتی ہوں؟'
    },
    answer: {
      en: 'You can call us directly at 0320-6455077, send a WhatsApp message, or use our online appointment request form on this website. Our reception will contact you to confirm the time slot.',
      ur: 'آپ ہمیں براہِ راست 0320-6455077 پر کال کر سکتے ہیں، واٹس ایپ میسج بھیج سکتے ہیں یا ویب سائٹ پر دیے گئے فارم کے ذریعے رابطہ کر سکتے ہیں۔'
    }
  },
  {
    id: 'faq-4',
    category: 'services',
    question: {
      en: 'Do you provide family medicine?',
      ur: 'کیا آپ فیملی میڈیسن کی سہولت فراہم کرتے ہیں؟'
    },
    answer: {
      en: 'Yes, Family Medicine is one of our core services. We provide ongoing, preventive, and general healthcare for children, adults, and elderly family members.',
      ur: 'جی ہاں، فیملی میڈیسن ہماری بنیادی خدمات میں شامل ہے، جس میں ہر عمر کے فیملی ممبرز کا علاج اور معائنہ کیا جاتا ہے۔'
    }
  },
  {
    id: 'faq-5',
    category: 'services',
    question: {
      en: 'Do you provide child healthcare?',
      ur: 'کیا آپ بچوں کے علاج اور نگہداشت کی سہولت فراہم کرتے ہیں؟'
    },
    answer: {
      en: 'Yes, Child Health & Care is listed among our services. We provide primary care for childhood illnesses, fevers, nutritional advice, and routine wellness checkups.',
      ur: 'جی ہاں، بچوں کی صحت اور دیکھ بھال ہماری خدمات میں شامل ہے، جس میں بچوں کی بیماریوں اور نشوونما کا معائنہ شامل ہے۔'
    }
  },
  {
    id: 'faq-6',
    category: 'services',
    question: {
      en: "Do you provide women's healthcare?",
      ur: 'کیا آپ خواتین کی صحت کے لیے خدمات فراہم کرتے ہیں؟'
    },
    answer: {
      en: "Yes, Dr. Zuha Sana provides supportive general women's healthcare consultations, maternal wellness guidance, and general gyne care consultations in a private, respectful environment.",
      ur: 'جی ہاں، ڈاکٹر زہا ثناء خواتین کے عمومی طبی مسائل، زچگی کی رہنمائی اور گائنی کیئر سے متعلق پردے کے ساتھ مشاورت فراہم کرتی ہیں۔'
    }
  },
  {
    id: 'faq-7',
    category: 'services',
    question: {
      en: 'Do you provide vaccinations?',
      ur: 'کیا کلینک میں ویکسینیشن کی سہولت موجود ہے؟'
    },
    answer: {
      en: 'Vaccination is listed as a clinic service. Availability of specific routine vaccines is subject to current clinic stock, so we recommend confirming with the clinic prior to your visit.',
      ur: 'ویکسینیشن کلینک کی خدمات کا حصہ ہے۔ مخصوص ٹیکوں کی دستیابی کے لیے وزٹ سے قبل کلینک فون نمبر پر رابطہ کیجیے۔'
    }
  },
  {
    id: 'faq-8',
    category: 'services',
    question: {
      en: 'Do you have an indoor pharmacy?',
      ur: 'کیا کلینک کے اندر میڈیکل اسٹور / فارمیسی موجود ہے؟'
    },
    answer: {
      en: 'Yes, our clinic features an indoor pharmacy stocking prescribed genuine medicines and primary medical essentials for the convenience of our patients.',
      ur: 'جی ہاں، کلینک کے اندر فارمیسی موجود ہے جہاں سے آپ معائنے کے بعد باآسانی اصلی ادویات حاصل کر سکتے ہیں۔'
    }
  },
  {
    id: 'faq-9',
    category: 'appointment',
    question: {
      en: 'Can I visit without an appointment?',
      ur: 'کیا میں بغیر اپائنٹمنٹ کے کلینک آ سکتا / سکتی ہوں؟'
    },
    answer: {
      en: 'Please contact the clinic at 0320-6455077 to confirm current walk-in availability and queue status before visiting.',
      ur: 'براہِ کرم واک ان معائنے اور انتظار کے وقت کی تصدیق کے لیے کلینک آنے سے پہلے 0320-6455077 پر رابطہ فرمائیں۔'
    }
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    slug: 'general-health-checkup',
    title: {
      en: 'When Should You Get a General Health Checkup?',
      ur: 'آپ کو کب جنرل ہیلتھ چیک اپ کروانا چاہیے؟'
    },
    excerpt: {
      en: 'Routine preventative consultations help identify subtle changes in blood pressure, blood glucose, and vital markers before symptoms escalate.',
      ur: 'معمول کے معائنے سے بلڈ پریشر، شوگر اور دیگر اہم علامات کو بروقت جانچ کر بڑی پیچیدگیوں سے بچا جا سکتا ہے۔'
    },
    readTime: '3 min read',
    category: {
      en: 'Preventive Care',
      ur: 'حفاظتی نگہداشت'
    },
    content: {
      en: [
        'Many lifestyle and systemic health conditions develop gradually without noticeable warning signs. Regular consultations with your family physician allow early detection through simple checks like blood pressure tracking, basic metabolic markers, and lifestyle reviews.',
        'Adults over 30 and individuals with a family history of diabetes or cardiovascular disease benefit significantly from annual health reviews.',
        'At Dr Nooh Clinic, our doctors provide patient-focused consultations tailored to your age, lifestyle, and individual medical history.'
      ],
      ur: [
        'بہت سی بیماریاں بغیر کسی واضح علامت کے خاموشی سے بڑھتی ہیں۔ اپنے فیملی ڈاکٹر سے باقاعدہ رابطہ ابتدائی مرحلے میں ہی مسائل کو پکڑنے میں مدد دیتا ہے۔',
        '30 سال سے زائد عمر کے افراد اور جن کی فیملی میں شوگر یا بلڈ پریشر کی ہسٹری ہو، ان کے لیے سالانہ چیک اپ انتہائی ضروری ہے۔',
        'ڈاکٹر نوح کلینک میں آپ کی عمر اور معمولات کے مطابق جامع طبی رہنمائی فراہم کی جاتی ہے۔'
      ]
    }
  },
  {
    id: 'post-2',
    slug: 'understanding-blood-pressure',
    title: {
      en: 'Understanding Blood Pressure & Daily Monitoring',
      ur: 'بلڈ پریشر کو سمجھنا اور روزانہ کی نگہداشت'
    },
    excerpt: {
      en: 'High blood pressure is often dubbed the silent condition. Learn why consistent measurement is essential for long-term health.',
      ur: 'بلڈ پریشر کو خاموش بیماری کہا جاتا ہے۔ جانیے کہ مستقل چیک اپ کیوں ضروری ہے۔'
    },
    readTime: '4 min read',
    category: {
      en: 'Cardiovascular Health',
      ur: 'دل اور شریانوں کی صحت'
    },
    content: {
      en: [
        'Blood pressure is the force of circulating blood against the walls of your arteries. When readings consistently stay elevated, it places extra strain on the heart and vital organs.',
        'Simple daily habits such as reducing excessive dietary sodium, managing psychological stress, engaging in moderate walking, and taking prescribed antihypertensives on time help maintain healthy blood pressure levels.',
        'Regular monitoring at your local clinic ensures your readings remain within safe target ranges.'
      ],
      ur: [
        'بلڈ پریشر خون کی شریانوں پر پڑنے والا دباؤ ہے۔ مسلسل زیادہ دباؤ دل اور گردوں پر بوجھ ڈالتا ہے۔',
        'کھانے میں نمک کا کم استعمال، واک کرنا، ذہنی دباؤ سے بچنا اور ڈاکٹر کی دی گئی ادویات کا باقاعدہ استعمال بلڈ پریشر کو کنٹرول رکھتا ہے۔',
        'قریبی کلینک سے باقاعدہ چیک اپ کروانا آپ کو پیچیدگیوں سے محفوظ رکھتا ہے۔'
      ]
    }
  },
  {
    id: 'post-3',
    slug: 'diabetes-monitoring',
    title: {
      en: 'Diabetes: Why Regular Monitoring Matters',
      ur: 'ذیابیطس (شوگر): باقاعدہ مانیٹرنگ کی اہمیت'
    },
    excerpt: {
      en: 'Keeping blood sugar levels balanced through balanced nutrition, active movement, and medical guidance.',
      ur: 'صحت بخش غذا، متحرک طرز زندگی اور ڈاکٹر کے مشورے سے شوگر کو متوازن رکھیں۔'
    },
    readTime: '4 min read',
    category: {
      en: 'Diabetes Care',
      ur: 'شوگر کی دیکھ بھال'
    },
    content: {
      en: [
        'Diabetes management relies on partnership between the patient and their primary healthcare provider. Monitoring fasting and post-meal glucose provides key insights into how food and physical activity affect your metabolism.',
        'Routine checks also evaluate foot health, kidney markers, and vision health to prevent diabetes-related complications.',
        'Consult our general physicians for structured advice on tracking and daily management.'
      ],
      ur: [
        'شوگر کا علاج مریض اور فیملی ڈاکٹر کے تعاون پر منحصر ہے۔ نہار منہ اور کھانے کے بعد کی شوگر کا ریکارڈ رکھنا بہت مددگار ہوتا ہے۔',
        'باقاعدہ معائنے سے پاؤں، گردوں اور آنکھوں کو شوگر کے اثرات سے محفوظ رکھا جا سکتا ہے۔',
        'روزانہ کی احتیاط اور ادویات کی درست ترتیب کے لیے ڈاکٹر نوح کلینک کے ڈاکٹرز سے رجوع فرمائیں۔'
      ]
    }
  },
  {
    id: 'post-4',
    slug: 'family-health-habits',
    title: {
      en: 'Healthy Habits for the Whole Family',
      ur: 'پورے خاندان کے لیے صحت مند عادات'
    },
    excerpt: {
      en: 'Practical steps households in Lahore can adopt to boost immunity, hydration, and wholesome nutrition.',
      ur: 'لاہور کے گھرانوں کے لیے قوتِ مدافعت، پانی کے مناسب استعمال اور متوازن خوراک کے آسان اصول۔'
    },
    readTime: '3 min read',
    category: {
      en: 'Family Wellness',
      ur: 'فیملی ویلنس'
    },
    content: {
      en: [
        'Building family-wide healthy habits creates lasting wellness. Prioritize balanced meals with fresh seasonal vegetables, adequate clean drinking water, and reduced consumption of sweetened beverages.',
        'Encourage children to engage in physical outdoor play rather than prolonged screen time.',
        'Maintaining clean hand hygiene helps shield households from seasonal viral outbreaks.'
      ],
      ur: [
        'گھر میں اچھی عادات اپنانا سب کے لیے فائدہ مند ہے۔ تازہ سبزیوں، صاف پانی اور کم میٹھی غذاؤں کو ترجیح دیں۔',
        'بچوں کو موبائل اسکرین کے بجائے جسمانی سرگرمیوں اور کھیل کود کی طرف راغب کریں۔',
        'ہاتھوں کی صفائی کا خیال رکھنا موسمی وائرل بیماریوں سے بچاؤ کا آسان طریقہ ہے۔'
      ]
    }
  },
  {
    id: 'post-5',
    slug: 'children-routine-healthcare',
    title: {
      en: "Children's Routine Healthcare & Growth",
      ur: 'بچوں کی معمول کی نگہداشت اور نشوونما'
    },
    excerpt: {
      en: 'Recognizing early symptoms in infants and understanding normal growth milestones.',
      ur: 'بچوں میں بیماری کی ابتدائی علامات کو سمجھنا اور نشوونما کے اہم مراحل۔'
    },
    readTime: '3 min read',
    category: {
      en: 'Child Care',
      ur: 'بچوں کی نگہداشت'
    },
    content: {
      en: [
        'Young children often communicate discomfort through changes in sleep patterns, appetite, or irritability. Monitoring hydration and temperature during fever episodes is essential.',
        'Regular wellness visits help track height, weight gain, and physical milestones.',
        'Always consult a qualified doctor before administering over-the-counter pediatric medications.'
      ],
      ur: [
        'چھوٹے بچے تکلیف کا اظہار نیند یا بھوک میں کمی سے کرتے ہیں۔ بخار کی صورت میں پانی کی مقدار اور درجہ حرارت کا خیال رکھیں۔',
        'باقاعدہ چیک اپ سے قد اور وزن کے مناسب بڑھنے کی تصدیق ہوتی ہے۔',
        'بغیر ڈاکٹر کے مشورے کے بچوں کو خود سے کوئی دوا مت دیں۔'
      ]
    }
  },
  {
    id: 'post-6',
    slug: 'vaccination-preventive-care',
    title: {
      en: 'Vaccination and Preventive Healthcare',
      ur: 'حفاظتی ٹیکے اور بیماریوں سے تحفظ'
    },
    excerpt: {
      en: 'How timely immunizations safeguard individuals and communities from preventable illnesses.',
      ur: 'بروقت ویکسینیشن کس طرح آپ کو اور معاشرے کو متعدی امراض سے محفوظ رکھتی ہے۔'
    },
    readTime: '3 min read',
    category: {
      en: 'Immunization',
      ur: 'ویکسینیشن'
    },
    content: {
      en: [
        'Vaccines train the immune system to recognize and defeat harmful pathogens safely without causing the illness itself.',
        'Following recommended schedules ensures maximum protection for infants, school-age children, and adults.',
        'Confirm vaccine availability with Dr Nooh Clinic to keep your immunization records up to date.'
      ],
      ur: [
        'ویکسینز جسم کے مدافعتی نظام کو بیماری سے لڑنے کے لیے مضبوط بناتی ہیں۔',
        'وقت پر ٹیکے لگوانا بچوں اور بڑوں دونوں کو محفوظ رکھتا ہے۔',
        'اپنے ویکسینیشن شیڈول کی تصدیق کے لیے کلینک کے عملے سے رابطہ کریں۔'
      ]
    }
  },
  {
    id: 'post-7',
    slug: 'womens-general-health',
    title: {
      en: "Women's General Health & Nutritional Support",
      ur: 'خواتین کی عمومی صحت اور غذائی نگہداشت'
    },
    excerpt: {
      en: 'Addressing iron deficiency, maternal wellness, and preventative healthcare for women of all ages.',
      ur: 'خون کی کمی، زچگی کے دوران دیکھ بھال اور خواتین کی صحت کے اہم نکات۔'
    },
    readTime: '4 min read',
    category: {
      en: "Women's Health",
      ur: 'خواتین کی صحت'
    },
    content: {
      en: [
        'Women frequently juggle family and professional obligations, often neglecting their own nutritional needs and vitality. Anemia (iron deficiency) and Vitamin D deficiency are common yet easily manageable concerns.',
        'Regular general health reviews and open consultations with a female doctor provide a comfortable space to discuss wellness, reproductive health, and lifestyle.',
        'Dr. Zuha Sana offers dedicated, respectful guidance for female patients at our clinic.'
      ],
      ur: [
        'خواتین اکثر گھریلو مصروفیات میں اپنی صحت اور خوراک کو نظر انداز کر دیتی ہیں۔ خون کی کمی اور وٹامن ڈی کی کمی کو بروقت معائنے سے ٹھیک کیا جا سکتا ہے۔',
        'خاتون ڈاکٹر سے مشاورت پرسکون اور اعتماد کے ساتھ مسائل کے حل میں مددگار ہوتی ہے۔',
        'ڈاکٹر زہا ثناء خواتین کے طبی معائنے کے لیے کلینک میں دستیاب ہیں۔'
      ]
    }
  }
];
