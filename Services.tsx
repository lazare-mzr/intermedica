import { Doctor, InvitedDoctor, Service } from './types';

export const clinicInfo = {
  name: {
    ka: 'შპს ინტერმედიკა',
    en: 'LLC Intermedika'
    
  },
  photo: '/doctors/logo1-png.jpg',
  
  description: {
    ka: 'შპს ინტერმედიკა ამბულატორიული კლინიკა გამორჩეულია ადგილობრივი და მოწვეული გამოცდილი, პროფესიონალი სპეციალისტებით; ჩვენი მიზანია უმაღლესი ხარისხის ამბულატორიული მომსახურების მიწოდება მომხმარებლისთვის თანამედროვე მიდგომების გამოყენებით.',
    en: 'LLC Intermedika Outpatient Clinic is distinguished by local and invited experienced, professional specialists; our goal is to provide the highest quality outpatient services to the consumer using modern approaches.'
  },
  address: {
    ka: 'შპს ინტერმედიკა-ფარნავაზ მეფის N66',
    en: 'LLC Intermedika-Parnavaz Mepe St. N66'
  },
  phone: '0422 22 53 35, 568120404',
  contactText: {
    ka: 'ინტერმედიკის სერვისებით სარგებლობისთვის გთხოვთ დაგვიკავშირდეთ შემდეგ ნომერზე: 0422 22 53 35, 568120404 ჩვენი კონსულტანტები დაგეხმარებიან ექიმთან ვიზიტის დაგეგმვაში.',
    en: 'To use Intermedika services, please contact us at the following number: 0422 22 53 35, 568120404. Our consultants will help you plan your visit to the doctor.'
  }
};

export const services: Service[] = [
  { id: 'lab', name: { ka: 'ლაბორატორია', en: 'Laboratory' } },
  { id: 'ultrasound', name: { ka: 'ულტრაბგერითი კვლევა', en: 'Ultrasound examination' } },
  { id: 'xray', name: { ka: 'რენტგენი', en: 'X-ray' } },
  { id: 'pediatrics', name: { ka: 'პედიატრი', en: 'Pediatrician' } },
  { id: 'endocrinology', name: { ka: 'ენდოკრინოლოგი', en: 'Endocrinologist' } },
  { id: 'cardiology', name: { ka: 'კარდიოლოგი', en: 'Cardiologist' } },
  { id: 'procedure', name: { ka: 'საპროცედურო', en: 'Procedure room' } },
  { id: 'psychology', name: { ka: 'ფსიქოლოგი ფსიქოთერაპევტი', en: 'Psychologist Psychotherapist' } },
  { id: 'urology', name: { ka: 'უროლოგი', en: 'Urologist' } },
  { id: 'gastroenterology', name: { ka: 'გასტროენტეროლოგი', en: 'Gastroenterologist' } },
  { id: 'gynecology', name: { ka: 'გინეკოლოგი', en: 'Gynecologist' } },
  { id: 'ophthalmology', name: { ka: 'ოფთალმოლოგი', en: 'Ophthalmologist' } },
  { id: 'neurology', name: { ka: 'ნევროპათოლოგი', en: 'Neuropathologist' } },
  { id: 'therapy', name: { ka: 'თერაპევტი', en: 'Therapist' } }
];

export const ophthalmologyServices = {
  ka: `ინტერმედიკა გთავაზობთ ოფთალმოლოგიურ კონსულტაციას:
1. ბიომიკროსკოპია-ნაპრალოვანი სანათის დიაგნოსტიკა
2. ოფთალმოსკოპია- თვალის ფსკერის დათვალიერება
3. ვიზომეტრია- მხედველობის სიმახვილის განსაზღვრა
4. ტონომეტრია-თვალშიგა წნევის გაზომვა
5. აუტორეფრაქტომეტრია-რეფრაქციის განსაზღვრა
6. სათვალის შერჩევა
7. გონიოსკოპია
8. უცხო სხეულის ამოღება
9. დემოდეკოზის მკურნალობა`,
  en: `Intermedika offers ophthalmological consultation:
1. Biomicroscopy - slit lamp diagnostics
2. Ophthalmoscopy - examination of the fundus
3. Visometry - determination of visual acuity
4. Tonometry - measurement of intraocular pressure
5. Autorefractometry - determination of refraction
6. Eyeglass selection
7. Gonioscopy
8. Foreign body removal
9. Demodecosis treatment`
};

export const doctors: Doctor[] = [
  {
  id: 'nona-ioseliani',
  name: { ka: 'ნონა იოსელიანი', en: 'Nona Ioseliani' },
  specialty: { ka: 'ოფთალმოლოგი', en: 'Ophthalmologist' },
  photo: '/doctors/nona-ioseliani.png',
  education: {
    ka: `ბათუმი, შოთა რუსთაველის სახელმწიფო უნივერსიტეტი 2011-2017
საბუნებისმეტყველო მეცნიერებათა და ჯანდაცვის ფაკულტეტი (ბაკალავრი)
ბელარუსის დიპლომისშემდგომი განათლების სამედიცინო აკადემია 2018-2020
სპეციალობა- ოფთალმოლოგია
ბელარუსის დიპლომის შემდგომი განათლების სამედიცინო აკადემია 2018-2020
სტაჟირება „თვალის დაავადებების ლაზერული მკურნალობა"
„ჩიჩუების სამედიცინო ცენტრი მზერა"-დამატებითი დიპლომისშემდგომი სამედიცინო განათლების უნიფიცირებული კურსი-ოფთალმოლოგია.2020-2021`,
    en: `Batumi, Shota Rustaveli State University 2011-2017
Faculty of Natural Sciences and Healthcare (Bachelor)
Medical Academy of Postgraduate Education of Belarus 2018-2020
Specialty - Ophthalmology
Medical Academy of Postgraduate Education of Belarus 2018-2020
Internship "Laser Treatment of Eye Diseases"
"Chichua Medical Center Mzera" - Additional Unified Course of Postgraduate Medical Education - Ophthalmology. 2020-2021`
  }


  },
  {
  id: 'nona-kostava',
  name: { ka: 'ნონა კოსტავა', en: 'Nona Kostava' },
  specialty: { ka: 'ექიმი ლაბორანტი', en: 'Medical Laboratory Technician' },
  photo: '/doctors/nona-kostava.png',
},

  {
  id: 'irina-tevzadze',
  name: { ka: 'ირინა თევზაძე', en: 'Irina Tevzadze' },
  specialty: { ka: 'ექიმი ლაბორანტი', en: 'Medical Laboratory Technician' },
  photo: '/doctors/irina-tevzadze.png',
},

  {
    id: 'nona-nakashidze',
    name: { ka: 'ნონა ნაკაშიძე', en: 'Nona Nakashidze' },
    specialty: { ka: 'ფსიქოანალიტიკური ფსიქოთერაპევტი, ბავშვთა და მოზარდთა ფსიქიატრი', en: 'Psychoanalytic Psychotherapist, Child and Adolescent Psychiatrist' },photo: '/doctors/nona-nakashidze.png',
    education: {
      ka: `1989-1996, თბილისის სახელმწიფო სამედიცინო უნივერსიტეტის სამკურნალო ფაკულტეტი;
1997, სახელმწიფო სამედიცინო აკადემია, სპეციალიზაცია ბავშვთა და მოზარდთა ფსიქიატრიაში;
2013, PPIEE registered analyzand;
ამჟამად – EPI (The Han Groen Prakken ევროპის ფსიქოანალიტკური ინსტიტუტი) საერთაშორისო ფსიქოანალიტიკური ასოციაციის კანდიდატი (IPA CANDIDATE)`,
      en: `1989-1996, Faculty of Medicine, Tbilisi State Medical University;
1997, State Medical Academy, Specialization in Child and Adolescent Psychiatry;
2013, PPIEE registered analyzand;
Currently – EPI (The Han Groen Prakken European Psychoanalytic Institute) International Psychoanalytic Association Candidate (IPA CANDIDATE)`
    },
    experience: {
      ka: `1996-2006, ფსიქონევროლოგიური საავადმყოფოს ფსიქიატრი;
2004-2010, აჭარის ფსიქონევროლოგიური დისპანსერის ფსიქიატრი;
2007-2013, ფსიქოთერაპევტი – GCRT (წამების მსხვერპლთა ფსიქოსოციალური რეაბილიტაცია);
2012-2017, შპს ბათუმის მე-4 პოლიკლინიკის კლინიკური ფსიქიატრიის კონსულტანტი;
ამჟამად – შპს "ინტერმედიკა" – ფსიქოანალიტიკოს, ფსიქოთერაპევტი. მოზარდებისა და ბავშვების კლინიკური ფსიქიატრი.`,
      en: `1996-2006, Psychiatrist at Psychoneurological Hospital;
2004-2010, Psychiatrist at Adjara Psychoneurological Dispensary;
2007-2013, Psychotherapist – GCRT (Psychosocial Rehabilitation of Torture Victims);
2012-2017, Clinical Psychiatry Consultant at LLC Batumi 4th Polyclinic;
Currently – LLC "Intermedika" – Psychoanalyst, Psychotherapist. Clinical Psychiatrist for Adolescents and Children.`
    },
    conferences: {
      ka: `2018, The Han Groen Prakken-ის ევროპის ფსიქოანალიტიკური ინსტიტუტი, IV საერთაშორისო სკოლა, ერკნერი, ბერლინი;
2018, რიგით მე-3 EPI კავკასიის სემინარი ერევანი, სომხეთი;
2017, The Han Groen Prakken-ის ევროპის ფსიქოანალიტიკური ინსტიტუტი, III საერთაშორისო სკოლა, ბარსელონა, ესპანეთი;
2017, რიგით მე-2 EPI კავკასიის სემინარი, ყაზბეგი, საქართველო;
2016, The Han Groen Prakken-ის ევროპის ფსიქოანალიტიკური ინსტიტუტი, II საერთაშორისო სკოლა, ზემერინგი, ავსტრია;
2015, The Han Groen –Prakken ევროპის ფსიქოანალიტიკური ინსტიტუტი – EPI. იზეო, იტალია;
2015, ფსიქოანალიტიკური, ფსიქოთერაპიული სემინარები EFPP მხარდაჭერით;
2014, რიგით მე-15 PIEE წევრთა და კანდიდატთა სემინარი, რიგა.`,
      en: `2018, The Han Groen Prakken European Psychoanalytic Institute, IV International School, Erkner, Berlin;
2018, 3rd EPI Caucasus Seminar, Yerevan, Armenia;
2017, The Han Groen Prakken European Psychoanalytic Institute, III International School, Barcelona, Spain;
2017, 2nd EPI Caucasus Seminar, Kazbegi, Georgia;
2016, The Han Groen Prakken European Psychoanalytic Institute, II International School, Semmering, Austria;
2015, The Han Groen-Prakken European Psychoanalytic Institute – EPI. Iseo, Italy;
2015, Psychoanalytic, Psychotherapeutic Seminars with EFPP support;
2014, 15th PIEE Members and Candidates Seminar, Riga.`
    }
  },
  {
    id: 'nona-chikvaize',
    name: { ka: 'ნონა ჩიკვაიძე', en: 'Nona Chikvaize' },
    specialty: { ka: 'ექიმი გინეკოლოგი', en: 'Gynecologist' },
    photo: '/doctors/nona-chikvaidze.png',
    workDays: { ka: 'ორშაბათი-პარასკევი', en: 'Monday-Friday' },
    workHours: { ka: 'ორშაბათი ოთხშაბათი პარასკევი 10:00-14:00 / სამშაბათი ხუთშაბათი 15:00-17:00', en: 'Monday Wednesday Friday 10:00-14:00 / Tuesday Thursday 15:00-17:00' }
  },
  {
    id: 'rusudan-mzhavanaze',
    name: { ka: 'რუსუდან მჟავანაძე', en: 'Rusudan Mzhavanaze' },
    specialty: { ka: 'ექიმი გინეკოლოგი', en: 'Gynecologist' },
    photo: '/doctors/rusudan-mzhavanaze.png',
    workDays: { ka: 'ორშაბათი-პარასკევი', en: 'Monday-Friday' },
    workHours: { ka: 'ორშაბათი ოთხშაბათი პარასკევი 14:00-17:00 / სამშაბათი ხუთშაბათი 10:00-14:00', en: 'Monday Wednesday Friday 14:00-17:00 / Tuesday Thursday 10:00-14:00' }
  },
  {
    id: 'salome-tskhomelidze',
    name: { ka: 'სალომე ცხომელიძე', en: 'Salome Tskhomelidze' },
    specialty: { ka: 'ჰემატოლოგი', en: 'Hematologist' },
    photo: '/doctors/salome-tskhomelidze.png'
  },
  {
  id: 'shorena-kunchulia',
  name: { ka: 'შორენა კუნჭულია', en: 'Shorena Kunchulia' },
  specialty: { ka: 'ნევროპათოლოგი', en: 'Neuropathologist' },
  photo: '/doctors/shorena-kunchulia.png',
  workDays: { ka: 'ორშაბათი ოთხშაბათი პარასკევი', en: 'Monday Wednesday Friday' },
  workHours: { ka: '09:00-17:00', en: '09:00-17:00' }
},

  {
    id: 'shorena-zhozhadze',
    name: { ka: 'შორენა ჟოჟაძე', en: 'Shorena Zhozhadze' },
    specialty: { ka: 'მედიცინის დოქტორი, კარდიოლოგი, ექოკარდიოსკოპიური კაბინეტის ექიმი', en: 'Doctor of Medicine, Cardiologist, Echocardioscopic Cabinet Doctor' },
    photo: '/doctors/shorena-zhozhadze.png',
    workDays: { ka: 'ორშაბათი-პარასკევი', en: 'Monday-Friday' },
    workHours: { ka: 'ორშაბათი ოთხშაბათი პარასკევი 15:00-17:00 / სამშაბათი ხუთშაბათი 10:00-14:00', en: 'Monday Wednesday Friday 15:00-17:00 / Tuesday Thursday 10:00-14:00' }
  },
  {
  id: 'khatuna-diasamidze',
  name: { ka: 'ხათუნა დიასამიძე', en: 'Khatuna Diasamidze' },
  specialty: {
    ka: 'კარდიოლოგი, ექოკარდიოსკოპიური კაბინეტის ექიმი',
    en: 'Cardiologist, Echocardioscopic Cabinet Doctor'
  },
  photo: '/doctors/shorena-zhozhadze1.png',
  workDays: { ka: 'ორშაბათი-პარასკევი', en: 'Monday-Friday' },
  workHours: {
    ka: 'ორშაბათი ოთხშაბათი პარასკევი 10:00-14:00 / სამშაბათი ხუთშაბათი 14:00-17:00',
    en: 'Monday Wednesday Friday 10:00-14:00 / Tuesday Thursday 14:00-17:00'
  }
},

  {
    id: 'grigol-chakhvadze',
    name: { ka: 'გრიგოლ ჩახვაძე', en: 'Grigol Chakhvadze' },
    specialty: { ka: 'რადიოლოგი', en: 'Radiologist' },
    photo: '/doctors/grigol-chakhvadze.png',
    workDays: { ka: 'ორშაბათი-პარასკევი', en: 'Monday-Friday' },
    workHours: { ka: 'ორშაბათი-პარასკევი 09:00-17:00', en: 'Monday-Friday 09:00-17:00' }
  },
  {
    id: 'ekaterine-zoidze',
    name: { ka: 'ეკატერინე ზოიძე', en: 'Ekaterine Zoidze' },
    specialty: { ka: 'გასტროენტეროლოგი', en: 'Gastroenterologist' },
    photo: '/doctors/ekaterine-zoidze.png',
    workDays: { ka: 'ორშაბათი-პარასკევი', en: 'Monday-Friday' },
    workHours: { ka: 'ორშაბათი-პარასკევი 09:00-16:00', en: 'Monday-Friday 09:00-16:00' }
  },
  {
    id: 'tamar-barbakadze',
    name: { ka: 'თამარ ბარბაქაძე', en: 'Tamar Barbakadze' },
    specialty: { ka: 'პედიატრი', en: 'Pediatrician' },
    photo: '/doctors/tamar-barbaqadze.png',
    workHours: { ka: 'ორშაბათი-პარასკევი 09:00-17:00', en: 'Monday-Friday 09:00-17:00' }
  },
  {
    id: 'tamar-tskhomelidze',
    name: { ka: 'თამარ ცხომელიძე', en: 'Tamar Tskhomelidze' },
    specialty: { ka: 'ენდოკრინოლოგი', en: 'Endocrinologist' },
    photo: '/doctors/tamar-cxomelidze.png',
    workDays: { ka: 'ორშაბათი პარასკევი', en: 'Monday Friday' },
    workHours: { ka: '09:00-17:00', en: '09:00-17:00' }
  },
  {
    id: 'tamuna-tsetskhladze',
    name: { ka: 'თამუნა ცეცხლაძე', en: 'Tamuna Tsetskhladze' },
    specialty: { ka: 'რადიოლოგი', en: 'Radiologist' },
    photo: '/doctors/tamuna-tsetskhladze.png',
    workDays: { ka: 'ორშაბათი-პარასკევი', en: 'Monday-Friday' },
    workHours: { ka: 'ორშაბათი-პარასკევი 09:00-17:00', en: 'Monday-Friday 09:00-17:00' }
  },
  {
    id: 'irakli-badoevi',
    name: { ka: 'ირაკლი ბადოევი', en: 'Irakli Badoevi' },
    specialty: { ka: 'უროლოგი', en: 'Urologist' },
    photo: '/doctors/irakli-badoevi.png',
    workDays: { ka: 'ორშაბათი პარასკევი', en: 'Monday Friday' },
    workHours: { ka: 'ორშაბათი-პარასკევი 09:00-14:00', en: 'Monday-Friday 09:00-14:00' }
  },
  {
    id: 'marina-chemia',
    name: { ka: 'მარინა ჩემია', en: 'Marina Chemia' },
    specialty: { ka: 'თერაპევტი', en: 'Therapist' },
    photo: '/doctors/marina-chemia.png',
    workDays: { ka: 'ორშაბათი ოთხშაბათი პარასკევი', en: 'Monday Wednesday Friday' },
    workHours: { ka: '10:00-15:00', en: '10:00-15:00' }
  }
];

export const invitedDoctors: InvitedDoctor[] = [
  {
    id: 'zura-dzidzava',
    name: { ka: 'ზურა ძიძავა', en: 'Zura Dzidzava' },
    photo: '/doctors/zura-dzidzava.png',
    specialty: { ka: 'ბავშვთა ქირურგი, ახალშობილთა ქირურგი, ევროპის ბავშვთა ქირურგთა ასოციაციის წევრი, კავკასიის საერთაშორისო უნივერსიტეტის ბავშვთა ქირურგიის ლექტორი', en: 'Pediatric Surgeon, Neonatal Surgeon, Member of the European Association of Pediatric Surgeons, Lecturer of Pediatric Surgery at Caucasus International University' }
  },
  {
    id: 'archil-akhmeteli',
    name: { ka: 'არჩილ ახმეტელი', en: 'Archil Akhmeteli' },
    photo: '/doctors/beso-zenaishvili.png',
    specialty: { ka: 'მედიცინის დოქტორი, რადიოლოგი', en: 'Doctor of Medicine, Radiologist' }
  },
  {
    id: 'beso-zenaishvili',
    name: { ka: 'ბესო ზენაიშვილი', en: 'Beso Zenaishvili' },
    photo: '/doctors/besiki.png',
    specialty: { ka: 'ბავშვთა ნეფროლოგი, ევროპის ბავშვთა ნეფროლოგიის ასოციაციის წევრი, პედიატრიული დეპარტამენტის ხელმძღვანელი, თსსუ დიპლომისშემდგომი და უწყვეტი პროფესიული განვითარების ინსტიტუტის პედაგოგი', en: 'Pediatric Nephrologist, Member of the European Pediatric Nephrology Association, Head of Pediatric Department, Lecturer at TSMU Institute of Postgraduate and Continuous Professional Development' },
    description: {
      ka: `თუ თქვენს ბავშვს აქვს თირკმელთან და შარდის ბუშტთან დაკავშირებული შემდეგი პრობლემები:
- საშარდე გზების ინფექცია (ცისტიტი, პიელონეფრიტი)
- ჰემატურია (სისხლიანი შარდი)
- პროტეინურია (ცილა შარდში)
- გლომერულონეფრიტი ენურეზი (შარდის შეუკავებლობა)
- შარდ-კენჭოვანი დაავადებები
- არტერიული ჰიპერტენზია
- თანდაყოლილი ჰიდრონეფროზი
- ნეფროზული სინდრომი`,
      en: `If your child has the following problems related to the kidneys and bladder:
- Urinary tract infection (cystitis, pyelonephritis)
- Hematuria (bloody urine)
- Proteinuria (protein in urine)
- Glomerulonephritis enuresis (urinary incontinence)
- Urolithiasis
- Arterial hypertension
- Congenital hydronephrosis
- Nephrotic syndrome`
    }
  },
  {
    id: 'elguja-beraia',
    name: { ka: 'ელგუჯა ბერაია', en: 'Elguja Beraia' },
    photo: '/doctors/elguja-beraia.png',
    specialty: { ka: 'მედიცინის დოქტორი, პროფესორი, დერმატო-ვენეროლოგი', en: 'Doctor of Medicine, Professor, Dermato-Venereologist' }
  },
  {
    id: 'ucha-dolidze',
    name: { ka: 'უჩა დოლიძე', en: 'Ucha Dolidze' },
    photo: '/doctors/ucha-dolidze1.png',
    specialty: { ka: 'ფლებოლოგი, სისხლძარღვთა ქირურგი', en: 'Phlebologist, Vascular Surgeon' },
    description: {
      ka: `უჩა დოლიძე არის ვარიკოზული ვენების მიკროქირურგიის, ენდოვაზალური ლაზერული აბლაციისა და სკლეროთერაპიის სპეციალისტი.
მისი ოცწლიანი საექიმო საქმიანობა მოიცავს ქვედა კიდურების ვენების ვარიკოზული დაავადების და მისი გართულებების, ასევე, ესთეტიკური ვარიკოზის მკურნალობას.
2008 წლიდან დღემდე მას ჩატარებული აქვს 4000-ზე მეტი ოპერაცია.

2003-2021 წლებში იყო სანკტ-პეტერბურგის ინოვაციური ვასკულარული ცენტრის ფლებოლოგი და ქირურგი, სანკტ-პეტერბურგის ი.ი. ჯანელიძის სახელობის სასწრაფო დახმარების სამეცნიერო-კვლევითი ინსტიტუტის ქირურგი.
2022 წლიდან უჩა დოლიძე კლინიკა „კონსილიუმ მედულას" ფლებოლოგი და სისხლძარღვთა ქირურგი.

ქირურგიული ოპერაციები და მანიპულაციები:
• ვარიკოზის ენდოვაზალური ლაზერული მკურნალობა;
• ვარიკოზულ ვენებზე ამბულატორიული მცირეივაზიური ჩარევები;
• ვარიკოზული ვენების მიკროქირურგია Oesch, Muller, Varady-ს მეთოდებით;
• სკლეროთერაპია; მიკროსკლეროთერაპია; Foam Form სკლეროთერაპია;
• სკლეროთერაპია Veinwiever ტექნოლოგიით;
• ტელეანგიექტაზების მოცილება ტრანდერმალური ლაზერით.

განათლება:
1994 – 2001 წწ. პეტრე შოთაძის სახელობის სამედიცინო აკადემია, სამკურნალო ფაკულტეტი.
2001-2003 წწ. ი. ჯანელიძის სახელობის სასწრაფო დახმარების კვლევით-სამეცნიერო ინსტიტუტი (სანკტ-პეტერბურგი, რუსეთის ფედერაცია). კლინიკური ორდინატურა ქირურგიის მიმართულებით.
2015 წ. რუსეთის დიპლომისშემდგომი განათლების სამედიცინო აკადემია. პროფესიული გადამზადება სისხლძარღვთა ქირურგიაში.

პროფესიული ასოციაციის წევრობა:
• ვარიკოზული ვენების მიკროქირურგიის საერთაშორისო ფორუმის წევრი (International Forum Minisurgery of Varicose Veins).
• ევროპის ვენური ფორუმის წევრი (European Venous Forum).
• ბალტიის ფლებოლოგთა საზოგადოების წევრი (The Baltic Society of Phlebology).

სამეცნიერო საქმიანობა და პუბლიკაციები:
უჩა დოლიძე არის 20-მდე სამეცნიერო პუბლიკაციის და მოხსენების ავტორი და თანაავტორი.`,
      en: `Ucha Dolidze is a specialist in varicose vein microsurgery, endovascular laser ablation and sclerotherapy.
His twenty years of medical practice covers the treatment of varicose disease of the veins of the lower extremities and its complications, as well as aesthetic varicose veins.
Since 2008, he has performed more than 4000 operations.

From 2003 to 2021, he was a phlebologist and surgeon at the St. Petersburg Innovative Vascular Center, a surgeon at the I.I. Janelidze Research Institute of Emergency Medicine in St. Petersburg.
Since 2022, Ucha Dolidze has been a phlebologist and vascular surgeon at Consilium Medulla Clinic.

Surgical operations and manipulations:
• Endovascular laser treatment of varicose veins;
• Minimally invasive outpatient interventions on varicose veins;
• Microsurgery of varicose veins using Oesch, Muller, Varady methods;
• Sclerotherapy; microsclerotherapy; Foam Form sclerotherapy;
• Sclerotherapy with Veinwiever technology;
• Removal of telangiectasia with transdermal laser.

Education:
1994 – 2001 Petre Shotadze Medical Academy, Faculty of Medicine.
2001-2003 I. Janelidze Research Institute of Emergency Medicine (St. Petersburg, Russian Federation). Clinical residency in surgery.
2015 Russian Medical Academy of Postgraduate Education. Professional retraining in vascular surgery.

Professional association membership:
• Member of the International Forum Minisurgery of Varicose Veins.
• Member of the European Venous Forum.
• Member of The Baltic Society of Phlebology.

Scientific activity and publications:
Ucha Dolidze is the author and co-author of up to 20 scientific publications and reports.`
    }
  }
];
