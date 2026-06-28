import { Puzzle } from './types';

export const INITIAL_PUZZLES: Puzzle[] = [
  {
    id: '1',
    title: 'Sehrli nilufar koʻli',
    description: 'Bir sehrli koʻlda nilufar guli oʻsadi. Har kuni ularning egallagan maydoni roppa-rosa 2 barobar koʻpayadi. Agar nilufarlar koʻlni 48 kunda butunlay qoplab boʻlsa, koʻlning yarmini qoplash uchun necha kun kerak boʻlgan?',
    category: 'Riyoziyot',
    difficulty: 'Oson',
    hint: 'Agar bugun koʻl yarmi qoplangan boʻlsa, ertaga u necha barobar koʻpayadi?',
    answer: '47',
    acceptedAnswers: ['47', 'qirq yetti', '47 kun', '47-kun'],
    explanation: 'Har kuni maydon 2 barobarga ortgani sababli, 47-kuni koʻlning yarmi qoplangan boʻlsa, 48-kuni (keyingi kun) u ikki barobar koʻpayib, butunlay qoplanadi.',
    points: 10,
    interactiveType: 'text'
  },
  {
    id: '2',
    title: 'Rimlik Sezar siri',
    description: 'Qadimgi Rimda xabarlarni yashirish uchun harflarni alifboda maʼlum pozitsiyaga surishgan (Sezar shifri). Agar biz har bir harfni alifboda 3 ta oʻrin orqaga sursak (masalan: D -> A, E -> B), "MDNIL" shifrlangan soʻzi qaysi soʻzni anglatadi? (Eslatma: Oʻzbek lotin alifbosi tartibida: A, B, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, X, Y, Z)',
    category: 'Kriptogramma',
    difficulty: 'Qiyin',
    hint: 'M harfidan 3 ta orqadagi harfni toping: L, K, J... Demak birinchisi J. Qolganlarini ham shunday hisoblang.',
    answer: 'javob',
    acceptedAnswers: ['javob', 'JAVOB', 'javoblar'],
    explanation: 'Har bir harfni alifbo boʻyicha 3 qadam orqaga qaytarsak:\nM -> J\nD -> A\nN -> V\nI -> O\nL -> B\nHosil boʻlgan soʻz: "JAVOB".',
    points: 30,
    interactiveType: 'text'
  },
  {
    id: '3',
    title: 'Tungi qorovul voqeasi',
    description: 'Bir kuni yirik kompaniya boshligʻi ertalab juda muhim safarga (samolyotda) uchishi kerak edi. Tungi qorovul uning oldiga yugurib kelib: "Boshliq, bugun uchmang! Tushimda koʻrdim, samolyotingiz halokatga uchrar ekan", dedi. Boshliq safarni qoldirdi va haqiqatan ham u uchishi kerak boʻlgan samolyot halokatga uchradi. Boshliq qorovulga minnatdorchilik bildirdi, katta mukofot puli berdi va uni darhol ishdan boʻshatdi. Nima uchun?',
    category: 'Detektiv',
    difficulty: 'Oʻrtacha',
    hint: 'Qorovul oʻz vazifasini qachon va qayerda bajarishi kerak edi? U tushni qachon koʻrgan?',
    answer: 'u uxlab qolgan',
    acceptedAnswers: [
      'u uxlardi',
      'uxlab qolgan',
      'tunda uxlash taqiqlangan',
      'tungi qorovul tunda uxlashi mumkin emas',
      'tunda uxlab qolgan',
      'u tungi navbatchilikda uxladi',
      'uxlagani uchun',
      'uxlagan',
      'qorovul uxlashi mumkin emas'
    ],
    explanation: 'Tungi qorovul oʻzining navbatchilik vaqtida uxlamasligi shart edi. Tush koʻrgani esa uning navbatchilikda uxlab qolganidan dalolat beradi.',
    points: 20,
    interactiveType: 'text'
  },
  {
    id: '4',
    title: 'Uch rangli uylar jumbogʻi',
    description: 'Uchta yonma-yon joylashgan uy bor: Qizil, Koʻk va Yashil. Har bir uyda turli millat vakillari yashaydi: Nemis, Shved va Ingliz. Har birining faqat bitta sevimli ichimligi bor: Choy, Qahva va Sut.\n\nSizga maʼlumotlar:\n1. Ingliz Qizil uyda yashaydi.\n2. Shved Choy ichishni yaxshi koʻradi.\n3. Oʻrtadagi uyda yashovchi odam Sut ichadi.\n4. Koʻk uy birinchi oʻrinda turadi (Yashil va Qizil uylar uning oʻngida).\n5. Yashil uyda yashovchi Nemis Qahva ichadi.\n\nSavol: Kim sut ichadi?',
    category: 'Mantiq',
    difficulty: 'Qiyin',
    hint: 'Maʼlumotlarni joylashtiring. Koʻk uy 1-oʻrinda boʻlsa, oʻrtadagi uy (2-uy) qaysi rangda? Unda kim yashaydi va nima ichadi?',
    answer: 'ingliz',
    acceptedAnswers: ['ingliz', 'Ingliz odam', 'ingliz millati'],
    explanation: 'Uylarni tartiblasak:\n- 1-uy (Koʻk): Shved yashaydi va Choy ichadi.\n- 2-uy (Qizil): Ingliz yashaydi va Sut ichadi (chunki oʻrtadagi uy sut ichadi va u qizil uy).\n- 3-uy (Yashil): Nemis yashaydi va Qahva ichadi.\nDemak, Sut ichadigan odam — INGLIZ.',
    points: 30,
    interactiveType: 'grid',
    gridOptions: {
      rows: ['Shved', 'Ingliz', 'Nemis'],
      cols: ['Choy', 'Sut', 'Qahva']
    }
  },
  {
    id: '5',
    title: 'Hayotiy Oziq',
    description: 'Men tinimsiz harakat qilaman, meni boqsangiz ulgʻayib kuchayaman, lekin bir qultumgina suv bersangiz darhol oʻlaman. Men nimaniman?',
    category: 'Topishmoq',
    difficulty: 'Oson',
    hint: 'Oʻrmondagi gulxan yoki oshpazning qozoni ostida boʻlishi mumkin.',
    answer: 'olov',
    acceptedAnswers: ['olov', 'yongʻin', 'oʻt', 'olovlar'],
    explanation: 'Olov havo (kislorod) va yoqilgʻi bilan "boqilsa" kuchayadi, ammo suv sepilsa oʻchadi (oʻladi).',
    points: 10,
    interactiveType: 'text'
  },
  {
    id: '6',
    title: 'Uchta chalkash quti',
    description: 'Sizning oldingizda uchta yopiq quti turibdi. Birida "Olma", ikkinchisida "Nok", uchinchisida esa "Olma va Nok" aralashmasi bor. Har bir quti ustida yorliq bor, ammo sizga barcha yorliqlar MUTLAQO XATO yopishtirilgani maʼlum.\n\nSiz faqat bitta qutini tanlab, ichiga qaramasdan faqat 1 dona meva chiqarib olishingiz mumkin. Barcha qutilarda nima borligini 100% aniqlash uchun qaysi yorliqli qutidan meva olishingiz kerak?',
    category: 'Mantiq',
    difficulty: 'Oʻrtacha',
    hint: 'Yorliqlar mutlaqo xato! Agar siz "Aralash" deb yozilgan qutidan meva olsangiz, uning ichida nima borligini aniq bilib olasiz.',
    answer: 'aralash',
    acceptedAnswers: ['aralash', 'olma va nok', 'olma va nok aralashmasi', 'aralash quti', 'aralashma'],
    explanation: 'Yorliqlar butunlay xatoligi maʼlum. "Aralash" qutisidan meva olamiz. Agar olma chiqsa, demak bu quti faqat Olma qutisi. Shunda "Nok" deb yozilgan qutida aralash boʻlishi shart (chunki u nok boʻlolmaydi, olma ham boshqasida). "Olma" deb yozilganida esa nok qoladi.',
    points: 20,
    interactiveType: 'choice',
    choices: ['Olma', 'Nok', 'Aralash']
  }
];
