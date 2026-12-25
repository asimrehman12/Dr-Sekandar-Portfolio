/* ============================================================
   CENTRAL CONTENT CONFIG
   Every value below is DEMO CONTENT — replace before publishing.
   Loaded as a classic script; exposes global SITE for js/main.js.
   ============================================================ */

/* ------------------------- image helpers ------------------------- */

/* Inline-SVG placeholder — used automatically as a fallback
   when a remote photo fails to load. */
const placeholder = (label, from, to) =>
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 900'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${from}'/><stop offset='1' stop-color='${to}'/></linearGradient></defs><rect width='800' height='900' fill='url(#g)'/><circle cx='400' cy='360' r='120' fill='#fff' opacity='.16'/><path d='M150 900c0-170 110-290 250-290s250 120 250 290z' fill='#fff' opacity='.16'/><text x='400' y='820' fill='#fff' opacity='.7' font-family='sans-serif' font-size='28' text-anchor='middle'>${label}</text></svg>`
  );

/* Unsplash CDN helper — returns a sized, auto-formatted photo URL. */
const unsplash = (photoId) =>
  `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=900&q=75`;

/* --------------------------- image sources --------------------------- */

const IMG = {
  portrait: "assets/images/doctor-portrait.png",
  about:    "assets/images/doctor-about.png",
  a1: "assets/images/preventive-care.jpg",
  a2: "assets/images/healthy-habits.jpg",
  a3: "assets/images/health-assessment.jpg",
  a4: "assets/images/consultation-prep.jpg",
  a5: "assets/images/health-records.jpg",
  a6: "assets/images/check-up.jpg",
};

/* Fallback artwork used automatically if a remote photo fails to load. */
const IMG_FALLBACK = {
  portrait: placeholder("TEMPORARY IMAGE", "#1d4468", "#142C46"),
  about:    placeholder("TEMPORARY IMAGE", "#2D9C95", "#142C46"),
  a1: placeholder("Demo image", "#2D9C95", "#1d4468"),
  a2: placeholder("Demo image", "#536575", "#142C46"),
  a3: placeholder("Demo image", "#1d4468", "#2D9C95"),
  a4: placeholder("Demo image", "#2D9C95", "#536575"),
  a5: placeholder("Demo image", "#536575", "#1d4468"),
  a6: placeholder("Demo image", "#142C46", "#2D9C95"),
};

/* --------------------------- site content --------------------------- */

const SITE = {

  /* ---------- identity ---------- */
  name:       "Dr. Sekandar Zaman",
  qualLine:   "MBBS · FCPS · MRCP",
  specialty:  "General Physician",
  experience: "Experience: 12 years",

  /* ---------- contact & booking ---------- */
  whatsapp:       "971503474953",        
  clinic:         "Via Medica International Healthcare LLC",
  address:        "Sky Tower, Shams Boutik 29th Floor - Al Reem Island - Abu Dhabi - United Arab Emirates",
  phone:          "+971 50 347 4953",
  email:          "sekandarzaman@gmail.com",
  hours:          "11 Am - 12 Am",
  appointmentUrl: "",                            // DEMO — empty = demo state; set to approved booking URL

  /* ---------- map (Google Maps embed) ---------- */
  map: {
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d162.80174440878014!2d54.40853430291624!3d24.49634369122535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5e687d00000001%3A0x949b9669cc3150cd!2sVia%20Medica%20International%20Healthcare%20LLC!5e1!3m2!1sen!2s!4v1798202813392!5m2!1sen!2s",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Via+Medica+International+Healthcare+LLC+Abu+Dhabi",
    label: "Via Medica International Healthcare — Abu Dhabi",
  },

  /* ---------- developer credit ---------- */
  credit: {
    name: "Asim Rehman",
    url:  "https://my-portfolio-ash23.vercel.app/",   // ← replace with your real portfolio URL
  },

  /* ----------social---------- */
  social: [
    ["Linkedin",  "https://www.linkedin.com/in/sekandar-zaman-87bb17111/"],
    ["Facebook",  "https://www.facebook.com/share/18QHcKATcT/"],
    ["Instagram", "https://www.instagram.com/sekandarzaman?fqnt=MXVycWQ5d3JjYTY3cQ=="],
  ],

  /* ---------- images ---------- */
  img:   IMG,
  imgFb: IMG_FALLBACK,

  /* ---------- navigation ---------- */
  nav: [
    ["Home",            "index.html"],
    ["About",           "about.html"],
    ["Expertise",       "index.html#expertise"],
    ["Qualifications",  "index.html#qualifications"],
    ["Experience",      "index.html#experience"],
    ["Health Insights", "insights.html"],
    ["Contact",         "contact.html"],
  ],

  /* ---------- expertise (DEMO — confirm against authorised scope) ---------- */
  expertise: [
    ["stethoscope",    "General Medical Consultations", "I focus on listening carefully and explaining clearly."],
    ["heart-pulse",    "Internal Medicine",             "Adult medical care, subject to confirmation of my scope."],
    ["shield-check",   "Preventive Health",             "I offer guidance on routine health assessment and prevention."],
    ["clipboard-list", "Patient Assessment",            "I take a careful history and review each case thoroughly."],
    ["calendar-check", "Long-Term Health Management",   "I aim for continuity of care for ongoing health needs."],
    ["book-open",      "General Health Guidance",       "I share general information in plain language."],
  ],

  /* ---------- qualifications ---------- */
  quals: [
    ["DOH Licensed General Practitioner", "Department of Health, Abu Dhabi", "Current"],
    ["MRCP · Internal Medicine", "Royal College of Physicians, UK", "2023"],
    ["FCPS · Internal Medicine", "CPSP / Saidu Group of Teaching Hospitals", "2020"],
    ["MBBS", "Ayub Medical College, Abbottabad", "2013"],
  ],

  /* ---------- experience timeline ---------- */
  experienceTimeline: [
    [
      "General Practitioner — Via Medica International Healthcare LLC",
      "Abu Dhabi, UAE · 2025–Present. Emergency response, beach safety monitoring, and preventive care."
    ],
    [
      "General Practitioner — Kohat Medical Center",
      "Abu Dhabi, UAE · 2021–2025. Primary & occupational healthcare, workplace injury assessments, and chronic disease management."
    ],
    [
      "Medical Officer — DHQ Teaching Hospital",
      "KPK, Pakistan · 2021. Critical emergency care in resource-limited settings; mentored junior staff."
    ],
    [
      "Resident Medical Officer, Internal Medicine — Saidu Teaching Hospital",
      "Swat, Pakistan · 2017–2020. Outpatient consultations, ward rounds, and multidisciplinary treatment planning."
    ],
    [
      "Family Medicine Resident — Saidu Group of Teaching Hospital",
      "Swat, Pakistan · 2018. Primary care, paediatric/geriatric care, and chronic disease management."
    ],
    [
      "Medical Officer — Médecins Sans Frontières (MSF)",
      "France · 2014–2016. Acute medical/surgical emergencies, trauma stabilization, and field procedures."
    ]
  ],

  /* ---------- articles ---------- */
  articles: [
    [
      "Preventive",
      "Understanding the Importance of Preventive Healthcare",
      "Why routine assessment is part of long-term care.",
      "a1",
      "preventive-healthcare",
      [
        "## What preventive healthcare means",
        "Preventive healthcare is care focused on identifying health risks early, before symptoms become serious, and on reducing the chance of disease developing in the first place. It includes routine check-ups, screening tests, vaccination review, and practical lifestyle guidance tailored to your age and medical history.",
        "## Why early detection matters",
        "Many common conditions — such as high blood pressure, elevated blood sugar, high cholesterol, and certain organ-function changes — can progress quietly for years without obvious symptoms. Identifying them earlier usually allows simpler, more effective management and fewer complications later.",
        "## What preventive care covers",
        "A preventive consultation may include blood pressure and weight checks, blood tests, screening appropriate for your age and risk profile, review of chronic conditions, and discussion of occupational or travel-related health risks. It is also an opportunity to ask questions about nutrition, sleep, stress, and physical activity.",
        "## Your role in prevention",
        "Prevention works best as a partnership. Bringing an updated list of medications, previous test results, and family history helps your doctor make better recommendations. Follow-up appointments and recommended screenings are most useful when kept on schedule.",
        "## A note on individual care",
        "Preventive advice is not one-size-fits-all. The right tests and the right timing depend on your personal and family medical history, current symptoms, and local clinical guidelines. Any decision about screening or treatment should be made with a qualified healthcare professional."
      ]
    ],
    [
      "Lifestyle",
      "Building Healthy Habits for Long-Term Wellbeing",
      "Small, sustainable routines for everyday health.",
      "a2",
      "healthy-habits",
      [
        "## Start small and stay consistent",
        "Lasting health improvements rarely come from dramatic short-term changes. Small, realistic habits — a short daily walk, one extra glass of water, a consistent sleep time — are easier to maintain and usually produce better long-term results than sudden, extreme routines.",
        "## Movement and daily activity",
        "Regular physical activity supports cardiovascular health, weight management, mood, and sleep quality. Even moderate activity, such as brisk walking for 20–30 minutes on most days, can make a meaningful difference when done consistently.",
        "## Nutrition basics",
        "A balanced diet generally emphasizes vegetables, whole grains, adequate protein, and limited processed foods and sugary drinks. You do not need complicated rules; portion awareness and regular meal timing often help more than restrictive diets.",
        "## Sleep, stress, and recovery",
        "Sleep is an active part of health, not lost time. Aiming for a regular sleep schedule and addressing persistent stress early can improve energy, concentration, and overall wellbeing. If sleep problems or stress are ongoing, they are worth discussing in a consultation.",
        "## When to seek guidance",
        "If you have an existing medical condition, take regular medication, or are planning a major lifestyle change, discuss it with your doctor first so the plan is safe and suited to your circumstances."
      ]
    ],
    [
      "Assessment",
      "Why Regular Health Assessments Matter",
      "What a routine check-up is for.",
      "a3",
      "regular-health-assessments",
      [
        "## More than just a formality",
        "A regular health assessment is a structured review of your current health status, risk factors, and preventive needs. It is not only for people who feel unwell — it is especially valuable for detecting subtle changes before they become symptomatic.",
        "## Reviewing the whole picture",
        "Assessments typically combine a clinical history, physical examination, blood pressure and weight checks, relevant blood tests, and review of previous records. This helps connect individual findings to your broader health picture rather than viewing them in isolation.",
        "## Tracking changes over time",
        "One measurement gives a snapshot; repeated measurements over time show trends. Trends in blood pressure, blood sugar, cholesterol, and weight are often more informative than a single result and can guide earlier intervention when needed.",
        "## Supporting occupational and daily life",
        "For working adults — including those in demanding or industrial environments — periodic assessments help confirm fitness for duty, identify occupational health risks, and support long-term capacity to work safely.",
        "## Planning next steps",
        "After an assessment, your doctor can recommend follow-up tests, lifestyle adjustments, vaccinations, or referral to a specialist if needed. The value of the assessment lies in acting on the findings through a clear, agreed plan."
      ]
    ],
    [
      "Preventive",
      "Questions to Prepare Before a Consultation",
      "Making the most of appointment time.",
      "a4",
      "prepare-for-consultation",
      [
        "## Why preparation helps",
        "Consultations are often brief. Writing down your main concerns and questions beforehand helps ensure the most important issues are addressed and reduces the chance of forgetting details during the visit.",
        "## Describe your symptoms clearly",
        "Note when symptoms started, whether they are constant or intermittent, what makes them better or worse, and any associated changes such as sleep, appetite, or energy levels. A short timeline of events is particularly useful.",
        "## Bring your medication and history details",
        "Keep a list of current medicines, doses, allergies, previous surgeries, and relevant family history. Bringing previous test results or discharge summaries — paper or digital — gives your doctor better context.",
        "## Ask about next steps",
        "Useful questions include: What could be causing this? What tests, if any, are needed? What should I do if symptoms worsen? When should I follow up? Are there lifestyle changes that would help in the meantime?",
        "## Be open about sensitive topics",
        "Sleep problems, stress, smoking, alcohol use, and sexual or mental health concerns are legitimate medical topics. Sharing them openly helps your doctor give accurate, safe advice."
      ]
    ],
    [
      "Lifestyle",
      "Understanding Your Health Records",
      "Keeping information organised.",
      "a5",
      "health-records",
      [
        "## What health records include",
        "Your health records may include consultation notes, laboratory results, imaging reports, prescriptions, vaccination history, and discharge summaries. Together they form a timeline of your medical care that becomes more useful the more complete it is.",
        "## Why organisation matters",
        "When records are easy to find, your doctor can quickly see previous results, avoid unnecessary repeat tests, and identify trends or medication interactions more reliably. It also helps during emergencies when fast decisions are needed.",
        "## Simple ways to stay organised",
        "Keep a single folder — physical or digital — for recent reports. Note the date and reason for each test. Keep an updated medication list in your wallet or phone. Share relevant records with each new clinician rather than relying on memory.",
        "## Privacy and sharing",
        "Treat health records as confidential. Share them only with healthcare professionals involved in your care or through secure, authorised channels. Avoid sending sensitive reports through general messaging apps or unverified websites.",
        "## Reviewing records with your doctor",
        "If a report contains unfamiliar terms or values marked outside the reference range, discuss it in a consultation. Reference ranges vary by laboratory and individual context, and a single abnormal value does not automatically mean disease."
      ]
    ],
    [
      "Assessment",
      "What Happens in a General Check-Up",
      "A plain overview of a typical visit.",
      "a6",
      "general-check-up",
      [
        "## Before the examination",
        "A check-up usually begins with a conversation about your general health, current concerns, medications, allergies, family history, and lifestyle factors such as activity, sleep, smoking, and diet. This history guides what is examined next.",
        "## Physical assessment",
        "The doctor typically checks blood pressure, pulse, weight, height or body mass index, and may examine the heart, lungs, abdomen, and other systems depending on your symptoms and age. In some settings, vision, hearing, or occupational fitness checks are also included.",
        "## Investigations",
        "Blood tests, urine tests, ECG, or imaging may be requested depending on your history and findings. Not every check-up requires every test; the selection is based on clinical need and relevant screening guidelines.",
        "## Discussing results and recommendations",
        "Findings are reviewed with you, along with any recommended follow-up, lifestyle adjustments, vaccinations, or specialist referral. Clear notes and a plan help you know what to do next and when to return.",
        "## When to seek urgent care",
        "A routine check-up is not for emergencies. If you experience chest pain, severe shortness of breath, sudden weakness, or another urgent symptom, seek emergency medical care immediately rather than waiting for a scheduled appointment."
      ]
    ]
  ],
};