'use strict';
// Har bir savol: [matn, TO‘G‘RI javob, xato, xato, xato, izoh]
const DATA = {
  'Arifmetika va kasrlar': [
    ['1/2 + 1/3 = ?', '5/6', '2/5', '1/6', '2/3', '3/6 + 2/6 = 5/6.'],
    ['2 + 3 × 4 = ?', '14', '20', '24', '9', 'Avval ko‘paytirish bajariladi.'],
    ['3/4 : 3/8 = ?', '2', '9/32', '1/2', '3', '3/4 × 8/3 = 2.'],
    ['EKUK(12, 18) = ?', '36', '6', '72', '216', '12 = 2²·3, 18 = 2·3².'],
  ],
  'Foiz va proporsiya': [
    ['240 ning 15 foizi?', '36', '24', '32', '40', '240 × 0,15 = 36.'],
    ['Narx 200 dan 250 ga oshdi. Necha foizga?', '25%', '20%', '50%', '30%', '50/200 = 25%.'],
    ['x : 4 = 9 : 6 bo‘lsa, x = ?', '6', '8', '13,5', '3', '6x = 36.'],
    ['Sonning 40 foizi 32. Son nechaga teng?', '80', '72', '128', '60', '32 : 0,4 = 80.'],
  ],
  'Daraja va ildiz': [
    ['2³ × 2⁴ = ?', '128', '64', '4096', '14', '2⁷ = 128.'],
    ['√144 + √25 = ?', '17', '13', '15', '169', '12 + 5 = 17.'],
    ['5⁰ + 5⁻¹ = ?', '1,2', '0,2', '5,2', '0', '1 + 1/5.'],
    ['√50 − √18 = ?', '2√2', '√32', '8√2', '2', '5√2 − 3√2.'],
  ],
  'Tenglama va tengsizlik': [
    ['3x − 7 = 11, x = ?', '6', '4', '5', '18', '3x = 18.'],
    ['x² − 5x + 6 = 0 ildizlari yig‘indisi?', '5', '6', '−5', '1', 'Viyet teoremasi: −b/a = 5.'],
    ['−2x > 6 yechimi?', 'x < −3', 'x > −3', 'x < 3', 'x > 3', 'Manfiyga bo‘lganda belgi almashadi.'],
    ['x + y = 10, x − y = 4. x = ?', '7', '3', '6', '14', '2x = 14.'],
  ],
  'Funksiya va progressiya': [
    ['f(x) = 2x + 3, f(4) = ?', '11', '9', '14', '10', '2·4 + 3.'],
    ['Arifmetik progressiya: a₁ = 2, d = 3. a₁₀ = ?', '29', '32', '30', '26', '2 + 9·3.'],
    ['Geometrik progressiya: b₁ = 3, q = 2. b₅ = ?', '48', '96', '24', '30', '3·2⁴.'],
    ['1 + 2 + … + 100 = ?', '5050', '5000', '5100', '10100', '100·101/2.'],
  ],
  'Logarifm': [
    ['log₂32 = ?', '5', '4', '6', '16', '2⁵ = 32.'],
    ['lg 1000 = ?', '3', '100', '10', '4', '10³ = 1000.'],
    ['log₆4 + log₆9 = ?', '2', '13', '36', '6', 'log₆36 = 2.'],
    ['log₃x = 4, x = ?', '81', '12', '64', '7', 'x = 3⁴.'],
  ],
  'Trigonometriya': [
    ['sin 30° = ?', '1/2', '√3/2', '√2/2', '1', 'Jadval qiymati.'],
    ['cos 180° = ?', '−1', '0', '1', '1/2', 'Birlik aylanada (−1; 0).'],
    ['tg 45° = ?', '1', '0', '√3', '1/2', 'sin 45° = cos 45°.'],
    ['sin α = 0,6, α o‘tkir. cos α = ?', '0,8', '0,4', '0,64', '1', '√(1 − 0,36).'],
  ],
  'Geometriya': [
    ['Katetlari 6 va 8. Gipotenuza?', '10', '12', '14', '9', '√(36 + 64).'],
    ['Radiusi 3 bo‘lgan doira yuzi?', '9π', '6π', '3π', '12π', 'πr².'],
    ['Uchburchak burchaklari 50° va 60°. Uchinchisi?', '70°', '80°', '60°', '110°', 'Yig‘indi 180°.'],
    ['Qirrasi 4 bo‘lgan kub hajmi?', '64', '16', '48', '96', '4³.'],
  ],
  'Hosila va integral': [
    ['(x³)′ = ?', '3x²', 'x²', '3x', 'x⁴/4', 'Daraja hosilasi.'],
    ['f(x) = x² − 4x. f′(3) = ?', '2', '−3', '6', '10', '2·3 − 4.'],
    ['∫2x dx = ?', 'x² + C', '2 + C', '2x² + C', 'x + C', '(x²)′ = 2x.'],
    ['0 dan 2 gacha ∫x dx = ?', '2', '4', '1', '0', 'x²/2 = 2.'],
  ],
  'Kombinatorika va ehtimollik': [
    ['4! = ?', '24', '10', '16', '12', '1·2·3·4.'],
    ['5 kishidan 2 kishini necha usulda tanlash mumkin?', '10', '20', '7', '25', 'C(5,2) = 10.'],
    ['Kubik tashlanganda juft son tushish ehtimoli?', '1/2', '1/3', '1/6', '2/3', '6 tadan 3 tasi juft.'],
    ['3 ta kitobni javonga necha usulda terish mumkin?', '6', '3', '9', '27', '3! = 6.'],
  ],
};
const FORMULA = {
  'Arifmetika va kasrlar': 'a/b + c/d = (ad + bc)/bd',
  'Foiz va proporsiya': 'a ning p foizi = a·p/100',
  'Daraja va ildiz': 'aᵐ·aⁿ = aᵐ⁺ⁿ;  (aᵐ)ⁿ = aᵐⁿ',
  'Tenglama va tengsizlik': 'x = (−b ± √(b² − 4ac)) / 2a',
  'Funksiya va progressiya': 'aₙ = a₁ + (n−1)d;  bₙ = b₁·qⁿ⁻¹',
  'Logarifm': 'log(xy) = log x + log y',
  'Trigonometriya': 'sin²α + cos²α = 1;  sin 2α = 2 sin α cos α',
  'Geometriya': 'S = ah/2;  S = πr²;  c² = a² + b²',
  'Hosila va integral': '(xⁿ)′ = nxⁿ⁻¹;  ∫xⁿdx = xⁿ⁺¹/(n+1) + C',
  'Kombinatorika va ehtimollik': 'C(n,k) = n!/(k!(n−k)!);  P = m/n',
};

Object.keys(DATA).forEach((k, i) => DATA[k].push(...[
  [['7/8 − 1/4 = ?', '5/8', '6/4', '3/4', '1/2', '1/4 = 2/8.'], ['EKUB(24, 36) = ?', '12', '6', '72', '4', '24 = 2³·3, 36 = 2²·3².'], ['0,5 × 0,4 = ?', '0,2', '2', '0,02', '0,9', '5 × 4 = 20, ikki xona.']],
  [['500 ning 8 foizi?', '40', '45', '80', '4', '500 × 0,08.'], ['300 ga 20% chegirma. Yangi narx?', '240', '280', '260', '60', '300 × 0,8.'], ['Son 10% oshib, keyin 10% kamaydi. Natija?', '1% kamaydi', 'o‘zgarmadi', '1% oshdi', '10% kamaydi', '1,1 × 0,9 = 0,99.']],
  [['3⁴ : 3² = ?', '9', '3', '27', '81', '3².'], ['8^(2/3) = ?', '4', '2', '16', '6', 'Kub ildiz 2, kvadrati 4.'], ['√(0,09) = ?', '0,3', '0,03', '0,81', '3', '0,3² = 0,09.']],
  [['5(x − 2) = 15, x = ?', '5', '1', '3', '17', 'x − 2 = 3.'], ['x² = 49 ildizlari ko‘paytmasi?', '−49', '49', '0', '14', 'Ildizlar 7 va −7.'], ['|x − 3| = 5 ildizlari yig‘indisi?', '6', '8', '−2', '10', 'Ildizlar 8 va −2.']],
  [['y = 3x − 6 funksiyaning noli?', '2', '−6', '6', '3', '3x = 6.'], ['2, 6, 18, … keyingi had?', '54', '36', '24', '72', 'q = 3.'], ['y = x² − 4x + 7 ning eng kichik qiymati?', '3', '7', '2', '−4', 'x = 2 da y = 3.']],
  [['log₅125 = ?', '3', '5', '25', '2', '5³ = 125.'], ['log₇1 = ?', '0', '1', '7', '−1', '7⁰ = 1.'], ['log₂48 − log₂3 = ?', '4', '16', '45', '3', 'log₂16.']],
  [['cos 60° = ?', '1/2', '√3/2', '1', '0', 'Jadval qiymati.'], ['180° necha radian?', 'π', '2π', 'π/2', 'π/3', '180° = π.'], ['sin 150° = ?', '1/2', '−1/2', '√3/2', '−√3/2', 'sin(180° − 30°) = sin 30°.']],
  [['Kvadrat perimetri 20. Yuzi?', '25', '20', '16', '100', 'Tomoni 5.'], ['Radiusi 5 bo‘lgan aylana uzunligi?', '10π', '25π', '5π', '20π', '2πr.'], ['Asosi 10, balandligi 6 uchburchak yuzi?', '30', '60', '16', '32', '10·6/2.']],
  [['(sin x)′ = ?', 'cos x', '−cos x', '−sin x', 'tg x', 'Asosiy hosila.'], ['(5x + 7)′ = ?', '5', '7', '12', '5x', 'Chiziqli funksiya.'], ['∫3x² dx = ?', 'x³ + C', '6x + C', '3x³ + C', 'x² + C', '(x³)′ = 3x².']],
  [['C(6,1) = ?', '6', '1', '36', '720', 'Bittani 6 usulda.'], ['Tanga 2 marta tashlandi. Ikkalasi gerb ehtimoli?', '1/4', '1/2', '1/3', '3/4', '1/2 × 1/2.'], ['1, 2, 3 raqamlaridan takrorsiz nechta ikki xonali son?', '6', '9', '3', '5', '3 × 2.']],
][i]));
const LESSON = [
  ['Amallar tartibi: qavs, daraja, ko‘paytirish va bo‘lish, qo‘shish va ayirish.', '2/3 + 1/6 = 4/6 + 1/6 = 5/6'],
  ['Foiz sonning yuzdan bir qismi. Proporsiyada chetki hadlar ko‘paytmasi o‘rtadagilarnikiga teng.', '80 ning 25% i: 80 × 0,25 = 20'],
  ['Bir xil asosli darajalar ko‘paytirilsa, ko‘rsatkichlar qo‘shiladi.', '√72 = √(36·2) = 6√2'],
  ['Tengsizlik manfiy songa ko‘paytirilsa yoki bo‘linsa, belgisi almashadi.', '2x + 5 = 17 → 2x = 12 → x = 6'],
  ['Arifmetik progressiyada ayirma, geometrikda nisbat o‘zgarmas.', 'a₁ = 5, d = 2: a₄ = 5 + 3·2 = 11'],
  ['logₐb = c degani aᶜ = b.', 'log₂8 + log₂4 = 3 + 2 = 5'],
  ['To‘g‘ri burchakli uchburchakda sinus qarshi katetning gipotenuzaga nisbati.', 'sin 60° = √3/2, cos 60° = 1/2'],
  ['Uchburchak burchaklari yig‘indisi 180°.', 'Tomonlari 3 va 4 bo‘lgan to‘g‘ri to‘rtburchak diagonali 5'],
  ['Hosila o‘zgarish tezligi, integral esa hosilaga teskari amal.', '(3x² + 2x)′ = 6x + 2'],
  ['Tartib muhim bo‘lmasa, kombinatsiya ishlatiladi.', 'C(4,2) = 24/(2·2) = 6'],
];
const TOPICS = [["Sonlar va amallar", ["Natural sonlar", "Butun sonlar", "Ratsional sonlar", "Irratsional va haqiqiy sonlar", "Sonlarni taqqoslash", "Kasrlar", "O‘nli kasrlar", "Sonning moduli", "Darajalar va xossalari", "Arifmetik kvadrat ildiz"]], ["Algebra", ["Birhad va ko‘phadlar", "Qisqa ko‘paytirish formulalari", "Ko‘paytuvchilarga ajratish", "Algebraik kasrlar", "Ifodalarni soddalashtirish", "Chiziqli tenglamalar", "Kvadrat tenglamalar", "Tenglamalar sistemasi", "Chiziqli tengsizliklar", "Tengsizliklar sistemasi"]], ["Foiz, nisbat va masalalar", ["Nisbat va proporsiya", "Foizni hisoblash", "Sonning foizini topish", "Foiziga qarab sonni topish", "Foizli matnli masalalar", "Harakatga doir masalalar", "Ish va unumdorlik", "Aralashma va konsentratsiya"]], ["Funksiyalar va grafiklar", ["Funksiya tushunchasi", "Chiziqli funksiya", "Kvadrat funksiya va parabola", "Funksiya qiymatini hisoblash", "Grafiklarni tahlil qilish", "Jadval ma’lumotlarini tahlil qilish"]], ["Geometriya", ["Burchaklar", "Uchburchaklar va xossalari", "Uchburchak perimetri va yuzi", "To‘g‘ri to‘rtburchak va kvadrat", "Aylana va doira", "Aylana uzunligi va doira yuzi", "Ko‘pburchaklar", "Yuz o‘lchov birliklari", "Kub va parallelepiped", "Hajm o‘lchov birliklari"]], ["Mantiq va ehtimollar", ["To‘plamlar", "Mantiqiy mulohazalar", "Ketma-ketliklar va qonuniyatlar", "Kombinatorika asoslari", "Ehtimollar nazariyasi", "Algoritmlar va modellashtirish"]]];
const BODY = [["Natural sonlar sanashda ishlatiladi: 1, 2, 3, … Tub sonning ikkita bo‘luvchisi bor, murakkab sonniki ko‘proq. 1 tub ham, murakkab ham emas. 3 ga bo‘linish belgisi: raqamlar yig‘indisi 3 ga bo‘linadi.", "48 − 6 × 5 = 48 − 30 = 18", "126 raqamlari yig‘indisi 9, demak u 3 ga va 9 ga bo‘linadi."], ["Butun sonlar: natural sonlar, ularga qarama-qarshi sonlar va 0. Bir xil ishorali sonlar ko‘paytmasi musbat, har xil ishoralilarniki manfiy.", "−8 + 3 = −5 (modullar ayriladi, kattasining ishorasi qoladi).", "5 − (−7) = 5 + 7 = 12"], ["Ratsional sonni p/q ko‘rinishida yozish mumkin (p butun, q natural). U chekli yoki davriy o‘nli kasr bo‘ladi.", "0,75 = 75/100 = 3/4", "x = 0,(3): 10x − x = 3, x = 1/3"], ["Irratsional son cheksiz davriy bo‘lmagan o‘nli kasr: √2, π. Ratsional va irratsional sonlar birgalikda haqiqiy sonlarni tashkil qiladi.", "√16 = 4 ratsional, √5 irratsional.", "4 < 7 < 9, demak 2 < √7 < 3."], ["Son o‘qida o‘ngdagi son katta. Manfiy sonlardan moduli kichigi katta. Kasrlarni umumiy maxrajga keltirib taqqoslang.", "3/4 = 9/12, 2/3 = 8/12, demak 3/4 > 2/3.", "−2 > −5"], ["Qo‘shish va ayirishda umumiy maxraj kerak. Ko‘paytirishda surat suratga, maxraj maxrajga. Bo‘lishda ikkinchi kasr ag‘dariladi.", "1/4 + 1/6 = 3/12 + 2/12 = 5/12", "2/5 : 4/15 = 2/5 × 15/4 = 3/2"], ["Qo‘shishda vergul ostiga vergul yoziladi. Ko‘paytmada verguldan keyingi xonalar soni qo‘shiladi.", "2,35 + 1,4 = 3,75", "1,2 × 0,3 = 0,36"], ["Modul sonning noldan uzoqligi, u manfiy bo‘lmaydi: |a| = a (a ≥ 0), |a| = −a (a < 0).", "|−7| + |2| = 9", "|x| = 4 bo‘lsa, x = 4 yoki x = −4."], ["aⁿ — a ni n marta ko‘paytirish. aᵐ·aⁿ = aᵐ⁺ⁿ, aᵐ:aⁿ = aᵐ⁻ⁿ, (aᵐ)ⁿ = aᵐⁿ, a⁰ = 1 (a ≠ 0), a⁻ⁿ = 1/aⁿ.", "5⁷ : 5⁵ = 5² = 25", "2⁻³ = 1/8"], ["√a — kvadrati a ga teng manfiy bo‘lmagan son (a ≥ 0). √(ab) = √a·√b (a, b ≥ 0), √(a²) = |a|.", "√48 = √(16·3) = 4√3", "√(49/64) = 7/8"]];
Object.assign(DATA, {"Natural sonlar": [["Eng kichik tub son?", "2", "1", "3", "0", "2 yagona juft tub son."], ["37 ni 5 ga bo‘lgandagi qoldiq?", "2", "7", "3", "1", "37 = 5·7 + 2."], ["Qaysi son 9 ga bo‘linadi?", "234", "124", "350", "412", "2 + 3 + 4 = 9."]], "Butun sonlar": [["−4 × (−6) = ?", "24", "−24", "−10", "10", "Ishoralar bir xil."], ["−15 : 3 = ?", "−5", "5", "−12", "−45", "Ishoralar har xil."], ["−9 − 4 = ?", "−13", "−5", "13", "5", "9 + 4, ishora manfiy."]], "Ratsional sonlar": [["0,4 oddiy kasrda?", "2/5", "1/4", "4/5", "1/25", "4/10 = 2/5."], ["0,(6) = ?", "2/3", "3/5", "6/10", "1/6", "6/9 = 2/3."], ["−1/2 + 3/4 = ?", "1/4", "−1/4", "5/4", "1/2", "−2/4 + 3/4."]], "Irratsional va haqiqiy sonlar": [["Qaysi biri irratsional?", "√3", "√9", "0,5", "2/7", "3 to‘liq kvadrat emas."], ["√20 qaysi sonlar orasida?", "4 va 5", "3 va 4", "5 va 6", "9 va 11", "16 < 20 < 25."], ["√2 × √8 = ?", "4", "√10", "16", "2", "√16 = 4."]], "Sonlarni taqqoslash": [["Eng kattasi qaysi?", "−1", "−3", "−10", "−7", "Nolga eng yaqini."], ["Qaysi biri to‘g‘ri?", "0,5 > 0,45", "0,3 > 0,31", "−4 > −2", "1/3 > 1/2", "0,50 > 0,45."], ["Eng kichigi qaysi?", "1/5", "1/2", "1/3", "1/4", "Surat bir xil, maxraj katta."]], "Kasrlar": [["2/3 × 9/4 = ?", "3/2", "11/7", "8/27", "2", "18/12 = 3/2."], ["5/6 − 1/3 = ?", "1/2", "4/3", "2/3", "1/6", "5/6 − 2/6."], ["24 ning 3/8 qismi?", "9", "64", "8", "12", "24 : 8 × 3."]], "O‘nli kasrlar": [["4,5 − 1,75 = ?", "2,75", "3,25", "2,25", "3,75", "4,50 − 1,75."], ["2,5 × 4 = ?", "10", "8,5", "1", "100", "25 × 4 = 100, bir xona."], ["3,6 : 0,4 = ?", "9", "0,9", "90", "1,44", "36 : 4."]], "Sonning moduli": [["|3 − 10| = ?", "7", "−7", "13", "−13", "|−7| = 7."], ["−|−5| = ?", "−5", "5", "0", "10", "Tashqi minus saqlanadi."], ["|x| = −2 nechta yechimga ega?", "0", "1", "2", "cheksiz", "Modul manfiy bo‘lmaydi."]], "Darajalar va xossalari": [["(2²)³ = ?", "64", "32", "12", "128", "2⁶."], ["(−3)² = ?", "9", "−9", "6", "−6", "Juft daraja musbat."], ["10⁻² = ?", "0,01", "−100", "0,1", "−20", "1/100."]], "Arifmetik kvadrat ildiz": [["√81 = ?", "9", "±9", "40,5", "8", "Arifmetik ildiz manfiy emas."], ["√((−6)²) = ?", "6", "−6", "36", "±6", "√36 = 6."], ["√12 + √27 = ?", "5√3", "√39", "6√3", "13", "2√3 + 3√3."]]});
BODY.push(...[["Birhad — son va harflar ko‘paytmasi, ko‘phad — birhadlar yig‘indisi. Faqat o‘xshash hadlar qo‘shiladi.", "3x² + 5x² = 8x²", "2a(a − 3) = 2a² − 6a"], ["(a ± b)² = a² ± 2ab + b², a² − b² = (a − b)(a + b).", "(x + 3)² = x² + 6x + 9", "51 × 49 = 50² − 1 = 2499"], ["Avval umumiy ko‘paytuvchini qavsdan chiqaring, so‘ng formula yoki guruhlashni qo‘llang.", "6x² − 9x = 3x(2x − 3)", "ab + a + b + 1 = (a + 1)(b + 1)"], ["Maxraj nolga teng bo‘lmasligi kerak. Faqat umumiy ko‘paytuvchi qisqaradi, qo‘shiluvchi emas.", "(x² − 4)/(x − 2) = x + 2, x ≠ 2", "1/x + 2/x = 3/x, x ≠ 0"], ["Tartib: qavslarni oching, ko‘paytuvchilarga ajrating, qisqartiring, o‘xshash hadlarni yig‘ing.", "3(x + 2) − 2x = x + 6", "(a² − b²)/(a + b) = a − b, a ≠ −b"], ["Noma’lumli hadlar bir tomonga, sonlar ikkinchi tomonga ishorasi almashib o‘tadi.", "4x − 3 = 2x + 7, x = 5", "x/3 = 4, x = 12"], ["ax² + bx + c = 0 (a ≠ 0), D = b² − 4ac. D < 0 bo‘lsa haqiqiy ildiz yo‘q. x = (−b ± √D)/2a.", "x² − 5x + 6 = 0: D = 1, x = 2 yoki 3", "x² − 9 = 0: x = ±3"], ["O‘rniga qo‘yish yoki qo‘shish usuli bilan bitta noma’lumni yo‘qoting.", "x + y = 7 va x − y = 1: x = 4, y = 3", "y = 2x va x + y = 9: x = 3, y = 6"], ["Tenglama kabi yechiladi, lekin manfiy songa ko‘paytirganda yoki bo‘lganda belgi almashadi.", "3x − 1 > 8, x > 3", "−x ≤ 4, x ≥ −4"], ["Har birini alohida yeching va umumiy qismini oling.", "x > 1 va x ≤ 5: (1, 5]", "x > 3 va x < 2: yechim yo‘q"], ["Nisbat a : b — bo‘linma. a : b = c : d proporsiyada ad = bc.", "x : 5 = 6 : 10, x = 3", "30 ni 2 : 3 nisbatda bo‘lsak: 12 va 18"], ["Foiz — sonning yuzdan bir qismi: 1% = 0,01. Kasrni foizga aylantirish uchun 100 ga ko‘paytiring.", "0,35 = 35%", "3/4 = 75%"], ["Sonning p foizi: a × p / 100.", "60 ning 20% i = 12", "250 ning 4% i = 10"], ["p foizi b ga teng son: b × 100 / p.", "15% i 45 bo‘lgan son: 300", "40% i 18 bo‘lgan son: 45"], ["p% oshirish: (1 + p/100) ga, kamaytirish: (1 − p/100) ga ko‘paytirish.", "400 so‘m 15% oshsa: 460", "20% chegirmadan keyin 160 bo‘lsa, avvalgi narx 200"], ["S = v × t. Qarama-qarshi harakatda tezliklar qo‘shiladi, quvib yetishda ayiriladi.", "60 km/soat bilan 3 soatda 180 km", "Orasi 200 km, tezliklar 40 va 60: 2 soatda uchrashadi"], ["Unumdorlik — vaqt birligidagi ish. Butun ishni 1 deb oling va unumdorliklarni qo‘shing.", "6 va 3 soat: 1/6 + 1/3 = 1/2, birga 2 soat", "Soatiga 12 detal, 5 soatda 60 ta"], ["Sof modda = massa × konsentratsiya. Aralashtirganda sof moddalar qo‘shiladi.", "200 g 10% li eritmada 20 g tuz", "100 g 20% va 100 g 40% aralashsa: 30%"], ["Funksiya har bir x ga bitta y ni mos qo‘yadi. x ning mumkin qiymatlari aniqlanish sohasi.", "y = 1/(x − 2): x ≠ 2", "y = √x: x ≥ 0"], ["y = kx + b — to‘g‘ri chiziq. k qiyalik, b esa Oy o‘qini kesish nuqtasi.", "y = 2x − 4 noli: x = 2", "(0, 1) va (2, 5) uchun k = 2"], ["y = ax² + bx + c. a > 0 da shoxlari yuqoriga. Uchi: x₀ = −b/2a.", "y = x² − 6x + 5 uchi (3, −4)", "y = −x² + 4 eng katta qiymati 4"], ["x o‘rniga berilgan sonni qavs bilan qo‘ying.", "f(x) = x² − 1, f(−3) = 8", "f(x) = 5 − 2x, f(4) = −3"], ["Grafikdan nollar, o‘sish va kamayish oraliqlari, eng katta va kichik qiymat o‘qiladi.", "Ox ni kesgan nuqta: y = 0", "Chapdan o‘ngga ko‘tarilsa, funksiya o‘suvchi"], ["Sarlavha va birliklarni o‘qing. O‘rtacha qiymat = yig‘indi / son.", "4, 5, 3, 4 o‘rtachasi 4", "2, 9, 5 medianasi 5"], ["O‘tkir < 90°, to‘g‘ri = 90°, o‘tmas 90° va 180° orasida. Qo‘shni burchaklar yig‘indisi 180°, vertikal burchaklar teng.", "110° ga qo‘shni burchak 70°", "40° ga vertikal burchak 40°"], ["Burchaklar yig‘indisi 180°. Har tomon qolgan ikkitasining yig‘indisidan kichik. Teng yonli uchburchakda asos burchaklari teng.", "Burchaklar 30° va 70°, uchinchisi 80°", "2, 3, 6 dan uchburchak yasab bo‘lmaydi"], ["P = a + b + c, S = ah/2.", "3, 4, 5: P = 12, S = 6", "a = 8, h = 5: S = 20"], ["To‘rtburchak: P = 2(a + b), S = ab. Kvadrat: P = 4a, S = a².", "5 va 7: S = 35, P = 24", "Kvadrat S = 81: P = 36"], ["Aylana chiziq, doira uning ichki qismi bilan birga. Diametr d = 2r.", "r = 6, d = 12", "Eng uzun vatar diametrdir"], ["C = 2πr, S = πr².", "r = 4: C = 8π, S = 16π", "C = 10π: r = 5, S = 25π"], ["Qavariq n-burchakning ichki burchaklari yig‘indisi (n − 2) × 180°.", "Oltiburchak: 720°", "Muntazam beshburchak burchagi 108°"], ["1 m² = 10 000 cm², 1 ga = 10 000 m², 1 km² = 100 ga.", "3 m² = 30 000 cm²", "5 ga = 50 000 m²"], ["Kub: V = a³, S = 6a². Parallelepiped: V = abc, S = 2(ab + bc + ac).", "a = 3: V = 27, S = 54", "2, 3, 4: V = 24, S = 52"], ["1 m³ = 1000 litr, 1 litr = 1 dm³ = 1000 cm³.", "2,5 m³ = 2500 l", "3000 cm³ = 3 l"], ["A ∪ B — birlashma, A ∩ B — kesishma. |A ∪ B| = |A| + |B| − |A ∩ B|.", "{1,2} ∩ {2,3} = {2}", "20 + 15 − 5 = 30 kishi"], ["Mulohaza rost yoki yolg‘on bo‘ladi. “Va” ikkalasi rost bo‘lsa rost, “yoki” kamida bittasi rost bo‘lsa rost.", "“2 > 1 va 3 < 2” yolg‘on", "“Hamma” ning inkori “kamida bittasi emas”"], ["Qo‘shni hadlarning ayirmasi yoki nisbatini tekshiring.", "3, 7, 11, 15: keyingisi 19", "1, 4, 9, 16: keyingisi 25"], ["Ko‘paytirish qoidasi: m × n. Tartib muhim bo‘lmasa C(n,k) = n!/(k!(n − k)!).", "3 ko‘ylak va 4 shim: 12 xil", "C(5,2) = 10"], ["P = qulay natijalar / barcha teng imkoniyatli natijalar, 0 ≤ P ≤ 1.", "Kubikda 6 tushishi: 1/6", "3 qizil va 7 oq shardan qizil: 0,3"], ["Algoritm — aniq qadamlar ketma-ketligi. Modellashtirishda noma’lumni belgilab, shartni tenglamaga aylantiring.", "Son va uning ikki barobari 36: x + 2x = 36, x = 12", "x = 5, 2 ga ko‘paytir, 3 qo‘sh: 13"]]);
const ALL = Object.values(DATA).flat();
const OTHER = ['Aralash', 'Xatolar', 'Majburiy blok', 'Cheksiz mashq'];
// Har bir generator: [savol, javob (son), izoh]. r(a,b) — tasodifiy butun son
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const q2 = (f, a = [2, 60], b = [2, 60]) => () => f(rnd(...a), rnd(...b));
const T = {
  'Natural sonlar': q2((a, b) => [`${a} × ${b} = ?`, a * b, 'Ko‘paytiring.'], [11, 99], [11, 99]),
  'Butun sonlar': q2((a, b) => [`−${a} + ${b} = ?`, b - a, 'Modullar ayirmasi, kattasining ishorasi.'], [10, 99], [10, 99]),
  'Sonning moduli': q2((a, b) => [`|${a} − ${b}| = ?`, Math.abs(a - b), 'Modul manfiy bo‘lmaydi.']),
  'Darajalar va xossalari': q2((a, b) => [`${a}² − ${b}² = ?`, a * a - b * b, `(${a} − ${b})(${a} + ${b}).`]),
  'Arifmetik kvadrat ildiz': q2((a, b) => [`√${a * a} + √${b * b} = ?`, a + b, `${a} + ${b}.`]),
  'Birhad va ko‘phadlar': q2((a, b) => [`${a}x + ${b}x ifodada x oldidagi koeffitsiyent?`, a + b, 'O‘xshash hadlar qo‘shiladi.']),
  'Chiziqli tenglamalar': q2((a, x) => [`${a}x + ${a + x} = ${a * x + a + x}, x = ?`, x, `${a}x = ${a * x}.`]),
  'Kvadrat tenglamalar': q2((a, b) => [`x² − ${a + b}x + ${a * b} = 0 ning katta ildizi?`, Math.max(a, b), `Ildizlar ${a} va ${b}.`]),
  'Tenglamalar sistemasi': q2((x, y) => [`x + y = ${x + y}, x − y = ${x - y}. x = ?`, x, 'Tenglamalarni qo‘shing.']),
  'Nisbat va proporsiya': q2((a, k) => [`x : ${a} = ${k * 3} : 3, x = ?`, a * k, 'Chetki va o‘rta hadlar ko‘paytmasi teng.']),
  'Sonning foizini topish': q2((p, n) => [`${n * 100} ning ${p}% i?`, n * p, `${n * 100} × ${p} / 100.`], [1, 99]),
  'Foiziga qarab sonni topish': q2((p, n) => [`${p}% i ${n * p} bo‘lgan son?`, n * 100, `${n * p} × 100 / ${p}.`], [2, 90]),
  'Harakatga doir masalalar': q2((v, t) => [`Tezlik ${v} km/soat, vaqt ${t} soat. Yo‘l necha km?`, v * t, 'S = v × t.'], [30, 120], [2, 12]),
  'Ish va unumdorlik': q2((a, t) => [`Ishchi soatiga ${a} ta detal yasaydi. ${t} soatda nechta?`, a * t, 'Unumdorlik × vaqt.'], [5, 60], [2, 12]),
  'Funksiya qiymatini hisoblash': q2((a, x) => [`f(x) = ${a}x − 7, f(${x}) = ?`, a * x - 7, `${a} × ${x} − 7.`]),
  'Burchaklar': () => { const a = rnd(1, 179); return [`${a}° ga qo‘shni burchak necha gradus?`, 180 - a, `180 − ${a}.`]; },
  'Uchburchaklar va xossalari': q2((a, b) => [`Uchburchak burchaklari ${a}° va ${b}°. Uchinchisi?`, 180 - a - b, 'Yig‘indi 180°.'], [20, 85], [20, 85]),
  'To‘g‘ri to‘rtburchak va kvadrat': q2((a, b) => [`Tomonlari ${a} va ${b} bo‘lgan to‘rtburchak perimetri?`, 2 * (a + b), 'P = 2(a + b).']),
  'Uchburchak perimetri va yuzi': q2((a, h) => [`Asosi ${2 * a}, balandligi ${h} uchburchak yuzi?`, a * h, 'S = ah/2.']),
  'Kub va parallelepiped': q2((a, b) => [`O‘lchamlari ${a}, ${b}, 5 bo‘lgan parallelepiped hajmi?`, 5 * a * b, 'V = abc.']),
  'Ketma-ketliklar va qonuniyatlar': q2((a, d) => [`${a}, ${a + d}, ${a + 2 * d}, … 10-hadi?`, a + 9 * d, `a₁ + 9 × ${d}.`])
};
const make = (list, count) => Array.from({ length: count }, () => {
  const [text, x, why] = list[rnd(0, list.length - 1)]();
  return [text, String(x), ...shuffle([-10, -3, -2, -1, 1, 2, 3, 10]).slice(0, 3).map(d => String(x + d)), why];
});
const generate = () => make(Object.values(T), 20);
const app = document.getElementById('app');
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* xotira yopiq */ } };
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const btn = (label, act, arg = '', cls = '') => `<button class="${cls}" data-act="${act}" data-arg="${arg}">${label}</button>`;
const stored = load('history', []);
let history_ = Array.isArray(stored) ? stored.filter(h => h && Number.isFinite(h.p) && (OTHER.includes(h.s) || DATA[h.s] || h.s in T)) : [];
let test = load('test', null);
if (!test || !Array.isArray(test.q) || !test.q.length || (!OTHER.includes(test.s) && !DATA[test.s] && !(test.s in T))) test = null;

let mistakes = load('mistakes', []);
if (!Array.isArray(mistakes)) mistakes = [];
const tiles = list => `<div class="grid">${list.map(([n, v]) => `<div class="card"><p>${n}</p><div class="big">${v}</div></div>`).join('')}</div>`;
const FAQ = [['Bu rasmiy DTM testimi?', 'Yo‘q, savollar mashq uchun tuzilgan namunalar.'], ['Natijalarim qayerda saqlanadi?', 'Faqat shu qurilmadagi brauzerda.'], ['Test uchun qancha vaqt beriladi?', 'Har bir savolga 1 daqiqa.'], ['Klaviatura bilan yechsa bo‘ladimi?', 'Ha: A, B, C, D va chap-o‘ng strelkalar.']];
const cards = () => `<div class="grid">${Object.entries(DATA).map(([s, q]) => {
  const best = Math.max(0, ...history_.filter(h => h.s === s).map(h => h.p));
  return `<div class="card"><h3>${s}</h3><p>${q.length} ta savol, eng yaxshi natija ${best}%</p><progress max="100" value="${best}" aria-label="${s}"></progress>${btn('Testni boshlash', 'start', s)}</div>`;
}).join('')}</div>`;

const views = {
  home: () => `<section class="hero"><h1>DTM matematikasiga tayyorlaning</h1><p>Vaqt bilan test yeching, xatolaringiz izohini o‘qing va natijangiz o‘sishini kuzating.</p>
    <div class="row">${btn('Majburiy blok (10 savol)', 'start', 'Majburiy blok', 'primary')}${btn('Cheksiz mashq', 'start', 'Cheksiz mashq')}${btn('Aralash test (20 savol)', 'start', 'Aralash')}${test ? btn('Testni davom ettirish', 'resume') : ''}${btn('Fanlarni ko‘rish', 'go', 'subjects')}</div></section><h2>Sizning holatingiz</h2>${tiles([['Mavzular', Object.keys(DATA).length], ['Savollar', ALL.length], ['Yechilgan testlar', history_.length], ['Xatolar daftari', mistakes.length]])}
    <h2>Mavzular</h2>${cards()}<h2>Ko‘p so‘raladigan savollar</h2>${FAQ.map(([q, a]) => `<details class="card review"><summary>${q}</summary><p>${a}</p></details>`).join('')}`,
  lessons: () => { let n = 0; return `<h1>50 ta mavzu</h1>` + TOPICS.map(([g, list]) => `<h2>${g}</h2>` + list.map(k => { const b = BODY[n++]; return b ? `<details class="card review"><summary>${n}. ${k}</summary><p>${b[0]}</p><p><b>1-misol:</b> ${b[1]}</p><p><b>2-misol:</b> ${b[2]}</p>${DATA[k] || T[k] ? `<div class="row">${btn('Mavzu testini yechish', 'start', k)}</div>` : ''}</details>` : `<div class="card review">${n}. ${k} <small>(tushuntirish tayyorlanmoqda)</small></div>`; }).join('')).join(''); },
  mistakes: () => `<h1>Xatolar daftari</h1>${mistakes.length ? `<div class="row">${btn('Xatolarni qayta yechish', 'start', 'Xatolar', 'primary')}</div>${ALL.filter(q => mistakes.includes(q[0])).map(q => `<div class="card review"><b>${q[0]}</b><div class="ok">${q[1]}</div><p>${q[5]}</p></div>`).join('')}` : '<p>Hozircha xato yo‘q. Test yeching, xato javoblar shu yerga tushadi.</p>'}`,
  subjects: () => `<h1>Mavzular</h1><br>${cards()}`,
  formulas: () => `<h1>Formulalar</h1>${Object.entries(FORMULA).map(([k, f]) => `<div class="card review"><h3>${k}</h3><p>${f}</p>${btn('Mashq qilish', 'start', k)}</div>`).join('')}`,
  stats: () => {
    if (!history_.length) return `<h1>Natijalar</h1><p>Hali test yechilmagan.</p><div class="row">${btn('Birinchi testni boshlash', 'start', 'Aralash', 'primary')}</div>`;
    const p = history_.map(h => h.p);
    const tiles = [['Testlar', p.length], ['O‘rtacha', Math.round(p.reduce((a, b) => a + b) / p.length) + '%'], ['Eng yaxshi', Math.max(...p) + '%']];
    return `<h1>Natijalar</h1><br><div class="grid">${tiles.map(([n, v]) => `<div class="card"><p>${n}</p><div class="big">${v}</div></div>`).join('')}</div><h2>Tarix</h2>${[...history_].reverse().map(h => `<div class="card review">${h.s}: <b>${h.p}%</b><progress max="100" value="${h.p}" aria-label="${h.s}"></progress></div>`).join('')}<div class="row">${btn('Tarixni tozalash', 'clear')}</div>`;
  },
  test: () => {
    const q = test.q[test.i];
    return `<div class="row spread"><h2>${test.s}: ${test.i + 1}/${test.q.length}-savol</h2><div class="big" id="time" role="timer">${clock()}</div></div>
    <div class="card"><h3>${q.text}</h3>${q.opts.map((o, n) => btn(`<b>${'ABCD'[n]}</b>${o}`, 'pick', n, 'opt' + (q.pick === n ? ' on' : ''))).join('')}</div>
    <div class="row">${btn('Oldingi', 'jump', test.i - 1)}${btn('Keyingi', 'jump', test.i + 1)}${btn(q.flag ? 'Belgini olish' : 'Belgilash', 'flag')}${btn('Testni yakunlash', 'finish', '', 'primary')}</div>
    <div class="row">${test.q.map((x, n) => btn(n + 1, 'jump', n, `dot${x.pick != null ? ' on' : ''}${x.flag ? ' flag' : ''}${n === test.i ? ' cur' : ''}`)).join('')}</div>`;
  }
};

let page = 'home';
function show(name) {
  page = views[name] && (name !== 'test' || test) ? name : 'home';
  app.innerHTML = views[page](); // faqat ichki ma’lumot chiqariladi
}
const left = () => Math.max(0, Math.ceil((test.end - Date.now()) / 1000));
const clock = () => `${Math.floor(left() / 60)}:${String(left() % 60).padStart(2, '0')}`;

function start(s) {
  if (test && !confirm('Tugallanmagan test o‘chiriladi. Davom etasizmi?')) return;
  const pool = s in T ? shuffle([...(DATA[s] || []), ...make([T[s]], 10 - (DATA[s] || []).length)]) : s === 'Cheksiz mashq' ? generate() : s === 'Majburiy blok' ? shuffle(ALL).slice(0, 10) : s === 'Aralash' ? shuffle(ALL).slice(0, 20) : shuffle(s === 'Xatolar' ? ALL.filter(q => mistakes.includes(q[0])) : DATA[s]);
  if (!pool.length) { test = null; save('test', null); return show('mistakes'); }
  test = { s, i: 0, end: Date.now() + pool.length * 60000, q: pool.map(([text, right, a, b, c, why]) => ({ text, right, why, opts: shuffle([right, a, b, c]), pick: null })) };
  save('test', test);
  show('test');
}

function finish() {
  const t = test;
  const ok = t.q.filter(q => q.opts[q.pick] === q.right).length;
  const empty = t.q.filter(q => q.pick == null).length;
  const p = Math.round(ok / t.q.length * 100);
  history_.push({ s: t.s, p });
  save('history', history_);
  const done = t.q.map(q => q.text);
  mistakes = mistakes.filter(m => !done.includes(m)).concat(t.q.filter(q => q.opts[q.pick] !== q.right).map(q => q.text).filter(m => ALL.some(a => a[0] === m)));
  save('mistakes', mistakes);
  test = null;
  save('test', null);
  page = 'result';
  app.innerHTML = `<h1>Natija: ${p}%</h1><p>To‘g‘ri: ${ok}, xato: ${t.q.length - ok - empty}, javobsiz: ${empty}</p>${t.s === 'Majburiy blok' ? `<p class="big">${(ok * 1.1).toFixed(1)} / 11 ball</p>` : ''}
  <div class="row">${btn('Qayta yechish', 'start', t.s, 'primary')}${btn('Natijalar', 'go', 'stats')}${btn('Chop etish', 'print')}</div>
  ${t.q.map((q, n) => { const good = q.opts[q.pick] === q.right; return `<div class="card review"><b>${n + 1}. ${q.text}</b><div class="${good ? 'ok' : 'bad'}">Sizning javobingiz: ${q.pick == null ? 'berilmagan' : q.opts[q.pick]}</div><div>To‘g‘ri javob: ${q.right}</div><p>${q.why}</p></div>`; }).join('')}`;
  scrollTo(0, 0);
}

const actions = {
  start, resume: () => show('test'), print: () => print(),
  go: v => { location.hash = v; show(v); },
  pick: n => { test.q[test.i].pick = +n; },
  flag: () => { test.q[test.i].flag = !test.q[test.i].flag; },
  jump: n => { test.i = Math.min(test.q.length - 1, Math.max(0, +n)); },
  finish: () => {
    const empty = test.q.filter(q => q.pick == null).length;
    if (confirm(empty ? `${empty} ta savol javobsiz. Yakunlaysizmi?` : 'Testni yakunlaysizmi?')) finish();
  },
  clear: () => { if (confirm('Barcha natijalar o‘chirilsinmi?')) { history_ = []; save('history', []); show('stats'); } }
};

function run(act, arg) {
  if (['pick', 'flag', 'jump', 'finish'].includes(act) && !test) return;
  if (test && page === 'test' && !left()) return finish();
  actions[act](arg);
  if (test && ['pick', 'flag', 'jump'].includes(act)) { save('test', test); show('test'); }
}
app.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) run(b.dataset.act, b.dataset.arg); });
document.addEventListener('keydown', e => {
  if (page !== 'test' || e.ctrlKey || e.metaKey || e.altKey) return;
  const n = 'abcd'.indexOf(e.key.toLowerCase());
  if (n >= 0) run('pick', n);
  if (e.key === 'ArrowRight') run('jump', test.i + 1);
  if (e.key === 'ArrowLeft') run('jump', test.i - 1);
});
setInterval(() => {
  if (!test) return;
  if (!left()) finish();
  else if (page === 'test') document.getElementById('time').textContent = clock();
}, 500);

addEventListener('hashchange', () => show(location.hash.slice(1)));
document.querySelector('header').addEventListener('click', e => {
  const a = e.target.closest('a');
  if (a && a.hash === location.hash) show(a.hash.slice(1));
});
const setTheme = t => { document.documentElement.dataset.theme = t; save('theme', t); };
document.getElementById('theme').addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
setTheme(load('theme', 'light'));
show(location.hash.slice(1));
