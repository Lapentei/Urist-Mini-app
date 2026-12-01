const tg = window.Telegram && window.Telegram.WebApp
    ? window.Telegram.WebApp
    : { expand() {}, ready() {}, initDataUnsafe: {}, sendData(payload) { console.log(payload); } };
tg.expand();
tg.ready();

const LANGS = ["ru", "tg", "uz", "ky", "az", "en"];
const LANG_SHORT = { ru: "RU", tg: "TG", uz: "UZ", ky: "KY", az: "AZ", en: "EN" };
const TOPICS = ["patent", "registration", "rvp", "entry_ban", "fine", "work", "family", "lost_docs", "other"];
const URG = ["normal", "expiring", "detention"];
const STATUSES = ["new", "in_progress", "waiting", "answered", "accompanying", "closed"];
const DOCS = ["passport", "passport_translation", "migration_card", "registration", "tax_receipt", "photo", "decision", "resolution", "employment_contract", "patent_or_permit", "certificate", "doc_translation", "application_copy", "passport_copy"];
const TOPIC_DOCS = {
    patent: ["passport", "passport_translation", "migration_card", "registration", "tax_receipt"],
    registration: ["passport", "migration_card", "registration"],
    rvp: ["passport", "passport_translation", "migration_card", "registration", "photo"],
    entry_ban: ["passport", "decision", "migration_card"],
    fine: ["passport", "resolution"],
    work: ["passport", "employment_contract", "patent_or_permit"],
    family: ["passport", "certificate", "doc_translation"],
    lost_docs: ["application_copy", "passport_copy"],
    other: ["passport"]
};
const LANG_NAMES = { ru: "Русский", tg: "Тоҷикӣ", uz: "O‘zbekcha", ky: "Кыргызча", az: "Azərbaycan", en: "English" };

const I18N = {
    ru: {
        subtitle: "Правовая помощь мигрантам", greeting: "Добрый день",
        welcome: "Добро пожаловать!", slogan: "Ваши права. Ваша уверенность.", start: "Начать",
        brand: "Мигрант ID", id_card: "Карточка абонента", not_id: "Не является удостоверением личности",
        theme: "Тема оформления", theme_system: "Как в системе", theme_light: "Светлая", theme_dark: "Тёмная",
        request_title: "Карточка",
        fio: "ФИО", birth: "Дата рождения", entry: "Дата въезда в РФ",
        fio_error: "Укажите фамилию и имя.",
        date_error: "Проверьте даты: они не могут быть в будущем, въезд не раньше рождения.",
        docs_offer: "После отправки бот предложит прикрепить документы в чат. Это необязательно, но так юрист начнёт быстрее.",
        disclaimer: "Это юридическая помощь, не сайт МВД и не Госуслуги. По вашей ситуации отвечает юрист.",
        citizenship: "Гражданство", language: "Язык общения", topic: "Тема", question: "Ваш вопрос",
        urgency: "Срочность", phone: "Телефон", phone_hint: "Нужен, чтобы юрист мог позвонить. Переписка только в Telegram.",
        phone_error: "Укажите телефон, по нему юрист сможет позвонить.",
        consent: "Согласен на обработку данных для рассмотрения заявки",
        submit: "Отправить заявку", consent_error: "Нужно согласие на обработку данных.",
        tab_home: "Главная", tab_case: "Обращение", tab_chat: "Чат", tab_docs: "Документы", tab_profile: "Кабинет",
        your_request: "Ваша заявка", need_you: "Нужно от вас", doc_needed: "Нужен документ", lawyer_request: "Запрос юриста",
        wait_chat_title: "Чат ещё закрыт", wait_chat: "Юрист напишет вам первым. После этого здесь появится кнопка, чтобы ответить.",
        chat_ready_title: "Можно ответить юристу", chat_ready: "Переписка идёт в Telegram. Имя юриста не показывается.",
        write_message: "Написать сообщение", attach: "Прикрепить документ", which_doc: "Какой документ отправить",
        other_doc: "Другой документ", doc_name: "Название документа", continue_send: "Продолжить отправку",
        upload_hint: "Приложение закроется, и бот попросит прислать файл в чат.", your_docs: "Ваши документы",
        no_docs: "Документов пока нет.", your_data: "Ваши данные", official_sites: "Официальные сайты",
        site_mvd: "МВД России", site_mfc: "МФЦ", site_migration: "Миграционная служба",
        telegram_only: "С юристом переписка только в Telegram.", not_set: "Не указано",
        faq_title: "Короткие справки", faq_note: "Это общее пояснение, не ответ по вашему делу.",
        open_case: "Смотреть статус", uploaded: "Загружен",
        topic_patent: "Патент", topic_registration: "Миграционный учёт", topic_rvp: "РВП или ВНЖ",
        topic_entry_ban: "Запрет на въезд и выдворение", topic_fine: "Штраф", topic_work: "Работа",
        topic_family: "Семья", topic_lost_docs: "Утрата документов", topic_other: "Другое",
        urg_normal: "Обычный вопрос", urg_expiring: "Истекает срок документа", urg_detention: "Суд или задержание",
        st_new: "Новое", st_in_progress: "В работе", st_waiting: "Ждём документ", st_answered: "Ответ дан",
        st_accompanying: "Сопровождаем", st_closed: "Закрыто",
        doc_passport: "Паспорт", doc_passport_translation: "Перевод паспорта", doc_migration_card: "Миграционная карта",
        doc_registration: "Регистрация", doc_tax_receipt: "Чек об оплате налога", doc_photo: "Фотография",
        doc_decision: "Решение органа", doc_resolution: "Постановление", doc_employment_contract: "Трудовой договор",
        doc_patent_or_permit: "Патент или разрешение", doc_certificate: "Свидетельство", doc_doc_translation: "Перевод документов",
        doc_application_copy: "Заявление", doc_passport_copy: "Копия паспорта",
        faq_patent_t: "Патент", faq_patent_d: "Патент нужен для работы по найму в том регионе, где он выдан. Срок и налог зависят от региона.",
        faq_reg_t: "Миграционный учёт", faq_reg_d: "Учёт по месту пребывания оформляется в срок, который зависит от гражданства. Уведомление подаёт принимающая сторона.",
        faq_fine_t: "Штраф", faq_fine_d: "У постановления есть срок обжалования. Что делать дальше, зависит от статьи и даты вручения.",
        faq_ban_t: "Запрет на въезд", faq_ban_d: "Запрет на въезд и выдворение — разные решения. Возможности зависят от основания и даты."
    },
    tg: {
        subtitle: "Ёрии ҳуқуқӣ ба муҳоҷирон", greeting: "Рӯз ба хайр",
        welcome: "Хуш омадед!", slogan: "Ҳуқуқҳои шумо. Боварии шумо.", start: "Оғоз",
        brand: "Мигрант ID", id_card: "Корти муштарӣ", not_id: "Шаҳодатномаи шахсият нест",
        theme: "Намуди экран", theme_system: "Система", theme_light: "Равшан", theme_dark: "Торик",
        request_title: "Корт",
        fio: "Ному насаб", birth: "Санаи таваллуд", entry: "Санаи вуруд ба Русия",
        fio_error: "Насаб ва номро нависед.",
        date_error: "Санаҳоро санҷед: онҳо дар оянда нестанд, вуруд пеш аз таваллуд нест.",
        docs_offer: "Баъд аз фиристодан бот пешниҳод мекунад, ки ҳуҷҷатҳоро дар чат замима кунед. Ин ҳатмӣ нест.",
        disclaimer: "Ин ёрии ҳуқуқӣ аст, на сомонаи ВКД ва на Хизматҳои давлатӣ. Ба ҳолати шумо ҳуқуқшинос ҷавоб медиҳад.",
        citizenship: "Шаҳрвандӣ", language: "Забони муошират", topic: "Мавзӯъ", question: "Саволи шумо",
        urgency: "Фаврӣ будан", phone: "Телефон", phone_hint: "Барои занги ҳуқуқшинос. Мукотиба танҳо дар Telegram.",
        phone_error: "Телефонро нависед, то ҳуқуқшинос занг занад.",
        consent: "Ба коркарди маълумот барои баррасии дархост розӣ ҳастам",
        submit: "Фиристодани дархост", consent_error: "Розигӣ ба коркарди маълумот лозим аст.",
        tab_home: "Асосӣ", tab_case: "Дархост", tab_chat: "Чат", tab_docs: "Ҳуҷҷатҳо", tab_profile: "Кабинет",
        your_request: "Дархости шумо", need_you: "Аз шумо лозим аст", doc_needed: "Ҳуҷҷат лозим", lawyer_request: "Дархости ҳуқуқшинос",
        wait_chat_title: "Чат ҳанӯз пӯшида аст", wait_chat: "Ҳуқуқшинос аввал ба шумо менависад. Баъд тугмаи ҷавоб пайдо мешавад.",
        chat_ready_title: "Ба ҳуқуқшинос ҷавоб додан мумкин аст", chat_ready: "Мукотиба дар Telegram аст. Номи ҳуқуқшинос нишон дода намешавад.",
        write_message: "Паём навистан", attach: "Замима кардани ҳуҷҷат", which_doc: "Кадом ҳуҷҷатро мефиристед",
        other_doc: "Ҳуҷҷати дигар", doc_name: "Номи ҳуҷҷат", continue_send: "Идомаи фиристодан",
        upload_hint: "Барнома мепӯшад ва бот файлро дар чат мепурсад.", your_docs: "Ҳуҷҷатҳои шумо",
        no_docs: "Ҳанӯз ҳуҷҷат нест.", your_data: "Маълумоти шумо", official_sites: "Сомонаҳои расмӣ",
        site_mvd: "ВКД Россия", site_mfc: "МФМ", site_migration: "Хадамоти муҳоҷират",
        telegram_only: "Бо ҳуқуқшинос мукотиба танҳо дар Telegram.", not_set: "Нишон дода нашудааст",
        faq_title: "Маълумоти кӯтоҳ", faq_note: "Ин шарҳи умумӣ аст, на ҷавоб ба парвандаи шумо.",
        open_case: "Дидани ҳолат", uploaded: "Бор шудааст",
        topic_patent: "Патент", topic_registration: "Бақайдгирии муҳоҷират", topic_rvp: "РВП ё ВНЖ",
        topic_entry_ban: "Манъи вуруд ва ихроҷ", topic_fine: "Ҷарима", topic_work: "Кор",
        topic_family: "Оила", topic_lost_docs: "Гум шудани ҳуҷҷатҳо", topic_other: "Дигар",
        urg_normal: "Саволи оддӣ", urg_expiring: "Муҳлати ҳуҷҷат тамом мешавад", urg_detention: "Суд ё боздошт",
        st_new: "Нав", st_in_progress: "Дар кор", st_waiting: "Ҳуҷҷатро интизорем", st_answered: "Ҷавоб дода шуд",
        st_accompanying: "Ҳамроҳӣ", st_closed: "Пӯшида",
        doc_passport: "Шиноснома", doc_passport_translation: "Тарҷумаи шиноснома", doc_migration_card: "Корти муҳоҷират",
        doc_registration: "Бақайдгирӣ", doc_tax_receipt: "Расиди андоз", doc_photo: "Акс",
        doc_decision: "Қарори мақомот", doc_resolution: "Қарори ҷарима", doc_employment_contract: "Шартномаи меҳнат",
        doc_patent_or_permit: "Патент ё иҷоза", doc_certificate: "Шаҳодатнома", doc_doc_translation: "Тарҷумаи ҳуҷҷатҳо",
        doc_application_copy: "Ариза", doc_passport_copy: "Нусхаи шиноснома",
        faq_patent_t: "Патент", faq_patent_d: "Патент барои кор дар ҳамон минтақае, ки дода шудааст, лозим аст. Муҳлат ва андоз аз минтақа вобаста аст.",
        faq_reg_t: "Бақайдгирии муҳоҷират", faq_reg_d: "Бақайдгирӣ дар ҷои иқомат дар муҳлате, ки ба шаҳрвандӣ вобаста аст, карда мешавад.",
        faq_fine_t: "Ҷарима", faq_fine_d: "Қарор муҳлати шикоят дорад. Қадамҳои баъдӣ аз модда ва санаи супурдан вобастаанд.",
        faq_ban_t: "Манъи вуруд", faq_ban_d: "Манъи вуруд ва ихроҷ қарорҳои гуногунанд. Имконият аз асос ва сана вобаста аст."
    },
    uz: {
        subtitle: "Migrantlar uchun huquqiy yordam", greeting: "Xayrli kun",
        welcome: "Xush kelibsiz!", slogan: "Huquqlaringiz. Ishonchingiz.", start: "Boshlash",
        brand: "Migrant ID", id_card: "Abonent kartasi", not_id: "Shaxsni tasdiqlovchi hujjat emas",
        theme: "Ko‘rinish", theme_system: "Tizim", theme_light: "Yorug‘", theme_dark: "Qorong‘i",
        request_title: "Karta",
        fio: "F.I.Sh.", birth: "Tug‘ilgan sana", entry: "Rossiyaga kirgan sana",
        fio_error: "Familiya va ismni yozing.",
        date_error: "Sanalarni tekshiring: kelajakda bo‘lmasin, kirish tug‘ilishdan oldin bo‘lmasin.",
        docs_offer: "Yuborgach, bot hujjatlarni chatda biriktirishni taklif qiladi. Bu shart emas, lekin yurist tezroq boshlaydi.",
        disclaimer: "Bu huquqiy yordam, IIV sayti yoki Davlat xizmatlari emas. Holatingiz bo‘yicha yurist javob beradi.",
        citizenship: "Fuqarolik", language: "Muloqot tili", topic: "Mavzu", question: "Savolingiz",
        urgency: "Shoshilinchlik", phone: "Telefon", phone_hint: "Yurist qo‘ng‘iroq qilishi uchun. Yozishma faqat Telegramda.",
        phone_error: "Telefonni yozing, yurist shu raqamga qo‘ng‘iroq qiladi.",
        consent: "Arizani ko‘rish uchun ma’lumotlarim qayta ishlanishiga roziman",
        submit: "Arizani yuborish", consent_error: "Ma’lumotlarni qayta ishlashga rozilik kerak.",
        tab_home: "Asosiy", tab_case: "Murojaat", tab_chat: "Chat", tab_docs: "Hujjatlar", tab_profile: "Kabinet",
        your_request: "Murojaatingiz", need_you: "Sizdan kerak", doc_needed: "Hujjat kerak", lawyer_request: "Yurist so‘rovi",
        wait_chat_title: "Chat hali yopiq", wait_chat: "Yurist birinchi bo‘lib yozadi. Shundan keyin javob tugmasi chiqadi.",
        chat_ready_title: "Yuristga javob yozish mumkin", chat_ready: "Yozishma Telegramda. Yuristning ismi ko‘rsatilmaydi.",
        write_message: "Xabar yozish", attach: "Hujjat biriktirish", which_doc: "Qaysi hujjatni yuborasiz",
        other_doc: "Boshqa hujjat", doc_name: "Hujjat nomi", continue_send: "Yuborishni davom ettirish",
        upload_hint: "Ilova yopiladi va bot faylni chatda so‘raydi.", your_docs: "Hujjatlaringiz",
        no_docs: "Hozircha hujjat yo‘q.", your_data: "Ma’lumotlaringiz", official_sites: "Rasmiy saytlar",
        site_mvd: "Rossiya IIV", site_mfc: "Ko‘p funksiyali markaz", site_migration: "Migratsiya xizmati",
        telegram_only: "Yurist bilan yozishma faqat Telegramda.", not_set: "Ko‘rsatilmagan",
        faq_title: "Qisqa ma’lumot", faq_note: "Bu umumiy tushuntirish, ishingiz bo‘yicha javob emas.",
        open_case: "Holatni ko‘rish", uploaded: "Yuklangan",
        topic_patent: "Patent", topic_registration: "Migratsiya hisobi", topic_rvp: "RVP yoki VNJ",
        topic_entry_ban: "Kirish taqiqi va chiqarib yuborish", topic_fine: "Jarima", topic_work: "Ish",
        topic_family: "Oila", topic_lost_docs: "Hujjat yo‘qolishi", topic_other: "Boshqa",
        urg_normal: "Oddiy savol", urg_expiring: "Hujjat muddati tugayapti", urg_detention: "Sud yoki ushlash",
        st_new: "Yangi", st_in_progress: "Ishda", st_waiting: "Hujjat kutilmoqda", st_answered: "Javob berildi",
        st_accompanying: "Kuzatuv", st_closed: "Yopilgan",
        doc_passport: "Pasport", doc_passport_translation: "Pasport tarjimasi", doc_migration_card: "Migratsiya kartasi",
        doc_registration: "Ro‘yxat", doc_tax_receipt: "Soliq cheki", doc_photo: "Fotosurat",
        doc_decision: "Organ qarori", doc_resolution: "Qaror", doc_employment_contract: "Mehnat shartnomasi",
        doc_patent_or_permit: "Patent yoki ruxsat", doc_certificate: "Guvohnoma", doc_doc_translation: "Hujjatlar tarjimasi",
        doc_application_copy: "Ariza", doc_passport_copy: "Pasport nusxasi",
        faq_patent_t: "Patent", faq_patent_d: "Patent u berilgan hududda yollanma ish uchun kerak. Muddat va soliq hududga bog‘liq.",
        faq_reg_t: "Migratsiya hisobi", faq_reg_d: "Turar joy bo‘yicha hisob fuqaroligingizga bog‘liq muddatda qilinadi. Bildirishnomani qabul qiluvchi tomon beradi.",
        faq_fine_t: "Jarima", faq_fine_d: "Qaror ustidan shikoyat muddati bor. Keyingi qadam modda va topshirilgan sanaga bog‘liq.",
        faq_ban_t: "Kirish taqiqi", faq_ban_d: "Kirish taqiqi va chiqarib yuborish turli qarorlar. Imkoniyat asos va sanaga bog‘liq."
    },
    ky: {
        subtitle: "Мигранттарга укуктук жардам", greeting: "Кутмандуу күн",
        welcome: "Кош келиңиз!", slogan: "Укуктарыңыз. Ишенимиңиз.", start: "Баштоо",
        brand: "Мигрант ID", id_card: "Абонент картасы", not_id: "Өздүк күбөлүк эмес",
        theme: "Көрүнүш", theme_system: "Система", theme_light: "Жарык", theme_dark: "Караңгы",
        request_title: "Карта",
        fio: "Аты-жөнү", birth: "Туулган күнү", entry: "Россияга кирген күнү",
        fio_error: "Фамилия менен атты жазыңыз.",
        date_error: "Күндөрдү текшериңиз: келечекте болбосун, кирүү туулган күндөн эрте болбосун.",
        docs_offer: "Жөнөткөндөн кийин бот документтерди чатка тиркөөнү сунуштайт. Бул милдеттүү эмес.",
        disclaimer: "Бул укуктук жардам, ИИМдин сайты же мамлекеттик кызмат эмес. Жагдайыңызга юрист жооп берет.",
        citizenship: "Жарандык", language: "Баарлашуу тили", topic: "Тема", question: "Сурооңуз",
        urgency: "Шашылыштык", phone: "Телефон", phone_hint: "Юрист чалышы үчүн. Жазышуу жалаң Telegramда.",
        phone_error: "Телефонду жазыңыз, юрист ушул номерге чалат.",
        consent: "Өтүнмөнү караш үчүн маалымат иштетилгенине макулмун",
        submit: "Өтүнмө жөнөтүү", consent_error: "Маалыматты иштетүүгө макулдук керек.",
        tab_home: "Башкы", tab_case: "Өтүнмө", tab_chat: "Чат", tab_docs: "Документтер", tab_profile: "Кабинет",
        your_request: "Өтүнмөңүз", need_you: "Сизден керек", doc_needed: "Документ керек", lawyer_request: "Юристтин суроосу",
        wait_chat_title: "Чат азырынча жабык", wait_chat: "Юрист биринчи жазат. Андан кийин жооп берүү баскычы чыгат.",
        chat_ready_title: "Юристке жооп жазууга болот", chat_ready: "Жазышуу Telegramда. Юристтин аты көрсөтүлбөйт.",
        write_message: "Билдирүү жазуу", attach: "Документ тиркөө", which_doc: "Кайсы документти жибересиз",
        other_doc: "Башка документ", doc_name: "Документтин аты", continue_send: "Жөнөтүүнү улантуу",
        upload_hint: "Тиркеме жабылат жана бот файлды чатта сурайт.", your_docs: "Документтериңиз",
        no_docs: "Азырынча документ жок.", your_data: "Маалыматыңыз", official_sites: "Расмий сайттар",
        site_mvd: "Россия ИИМ", site_mfc: "Көп функционалдуу борбор", site_migration: "Миграция кызматы",
        telegram_only: "Юрист менен жазышуу жалаң Telegramда.", not_set: "Көрсөтүлгөн эмес",
        faq_title: "Кыска маалымат", faq_note: "Бул жалпы түшүндүрмө, ишиңиз боюнча жооп эмес.",
        open_case: "Абалын көрүү", uploaded: "Жүктөлгөн",
        topic_patent: "Патент", topic_registration: "Миграциялык каттоо", topic_rvp: "РВП же ВНЖ",
        topic_entry_ban: "Кирүүгө тыюу жана чыгарып жиберүү", topic_fine: "Айып", topic_work: "Жумуш",
        topic_family: "Үй-бүлө", topic_lost_docs: "Документтин жоголушу", topic_other: "Башка",
        urg_normal: "Кадимки суроо", urg_expiring: "Документтин мөөнөтү бүтөт", urg_detention: "Сот же кармалуу",
        st_new: "Жаңы", st_in_progress: "Иште", st_waiting: "Документ күтүлүүдө", st_answered: "Жооп берилди",
        st_accompanying: "Коштоо", st_closed: "Жабык",
        doc_passport: "Паспорт", doc_passport_translation: "Паспорттун котормосу", doc_migration_card: "Миграциялык карта",
        doc_registration: "Каттоо", doc_tax_receipt: "Салык дүмүрчөгү", doc_photo: "Сүрөт",
        doc_decision: "Органдын чечими", doc_resolution: "Токтом", doc_employment_contract: "Эмгек келишими",
        doc_patent_or_permit: "Патент же уруксат", doc_certificate: "Күбөлүк", doc_doc_translation: "Документтердин котормосу",
        doc_application_copy: "Арыз", doc_passport_copy: "Паспорттун көчүрмөсү",
        faq_patent_t: "Патент", faq_patent_d: "Патент ал берилген аймакта жалданып иштөө үчүн керек. Мөөнөт жана салык аймакка жараша болот.",
        faq_reg_t: "Миграциялык каттоо", faq_reg_d: "Жашаган жер боюнча каттоо жарандыкка жараша мөөнөттө жасалат. Кабарлоону кабыл алган тарап берет.",
        faq_fine_t: "Айып", faq_fine_d: "Токтомду даттануунун мөөнөтү бар. Кийинки кадам беренеге жана тапшырылган күнгө жараша.",
        faq_ban_t: "Кирүүгө тыюу", faq_ban_d: "Кирүүгө тыюу жана чыгарып жиберүү ар башка чечимдер. Мүмкүнчүлүк негизге жана күнгө жараша."
    },
    az: {
        subtitle: "Miqrantlar üçün hüquqi yardım", greeting: "Salam",
        welcome: "Xoş gəlmisiniz!", slogan: "Hüquqlarınız. İnamınız.", start: "Başla",
        brand: "Miqrant ID", id_card: "Abonent kartı", not_id: "Şəxsiyyət vəsiqəsi deyil",
        theme: "Görünüş", theme_system: "Sistem", theme_light: "İşıqlı", theme_dark: "Qaranlıq",
        request_title: "Kart",
        fio: "Soyad, ad, ata adı", birth: "Doğum tarixi", entry: "Rusiyaya giriş tarixi",
        fio_error: "Soyad və adı yazın.",
        date_error: "Tarixləri yoxlayın: gələcəkdə olmasın, giriş doğumdan əvvəl olmasın.",
        docs_offer: "Göndərəndən sonra bot sənədləri çatda əlavə etməyi təklif edəcək. Bu vacib deyil.",
        disclaimer: "Bu hüquqi yardımdır, DİN saytı və ya dövlət xidmətləri deyil. Vəziyyətinizə vəkil cavab verir.",
        citizenship: "Vətəndaşlıq", language: "Ünsiyyət dili", topic: "Mövzu", question: "Sualınız",
        urgency: "Təcililik", phone: "Telefon", phone_hint: "Vəkil zəng edə bilsin deyə. Yazışma yalnız Telegramdadır.",
        phone_error: "Telefonu yazın, vəkil bu nömrəyə zəng edəcək.",
        consent: "Müraciətin baxılması üçün məlumatlarımın işlənməsinə razıyam",
        submit: "Müraciəti göndər", consent_error: "Məlumatların işlənməsinə razılıq lazımdır.",
        tab_home: "Əsas", tab_case: "Müraciət", tab_chat: "Çat", tab_docs: "Sənədlər", tab_profile: "Kabinet",
        your_request: "Müraciətiniz", need_you: "Sizdən lazımdır", doc_needed: "Sənəd lazımdır", lawyer_request: "Vəkilin sorğusu",
        wait_chat_title: "Çat hələ bağlıdır", wait_chat: "Vəkil birinci yazacaq. Bundan sonra cavab düyməsi görünəcək.",
        chat_ready_title: "Vəkilə cavab yazmaq olar", chat_ready: "Yazışma Telegramdadır. Vəkilin adı göstərilmir.",
        write_message: "Mesaj yaz", attach: "Sənəd əlavə et", which_doc: "Hansı sənədi göndərirsiniz",
        other_doc: "Başqa sənəd", doc_name: "Sənədin adı", continue_send: "Göndərməyə davam",
        upload_hint: "Tətbiq bağlanacaq və bot faylı çatda istəyəcək.", your_docs: "Sənədləriniz",
        no_docs: "Hələ sənəd yoxdur.", your_data: "Məlumatlarınız", official_sites: "Rəsmi saytlar",
        site_mvd: "Rusiya DİN", site_mfc: "Çoxfunksiyalı mərkəz", site_migration: "Miqrasiya xidməti",
        telegram_only: "Vəkillə yazışma yalnız Telegramdadır.", not_set: "Göstərilməyib",
        faq_title: "Qısa məlumat", faq_note: "Bu ümumi izahdır, işiniz üzrə cavab deyil.",
        open_case: "Statusa bax", uploaded: "Yüklənib",
        topic_patent: "Patent", topic_registration: "Miqrasiya qeydiyyatı", topic_rvp: "RVP və ya VNJ",
        topic_entry_ban: "Giriş qadağası və çıxarılma", topic_fine: "Cərimə", topic_work: "İş",
        topic_family: "Ailə", topic_lost_docs: "Sənədin itməsi", topic_other: "Digər",
        urg_normal: "Adi sual", urg_expiring: "Sənədin müddəti bitir", urg_detention: "Məhkəmə və ya saxlanma",
        st_new: "Yeni", st_in_progress: "İşdə", st_waiting: "Sənəd gözlənilir", st_answered: "Cavab verildi",
        st_accompanying: "Müşayiət", st_closed: "Bağlı",
        doc_passport: "Pasport", doc_passport_translation: "Pasport tərcüməsi", doc_migration_card: "Miqrasiya kartı",
        doc_registration: "Qeydiyyat", doc_tax_receipt: "Vergi qəbzi", doc_photo: "Foto",
        doc_decision: "Orqanın qərarı", doc_resolution: "Qərar", doc_employment_contract: "Əmək müqaviləsi",
        doc_patent_or_permit: "Patent və ya icazə", doc_certificate: "Şəhadətnamə", doc_doc_translation: "Sənədlərin tərcüməsi",
        doc_application_copy: "Ərizə", doc_passport_copy: "Pasportun surəti",
        faq_patent_t: "Patent", faq_patent_d: "Patent verildiyi bölgədə muzdlu iş üçün lazımdır. Müddət və vergi bölgədən asılıdır.",
        faq_reg_t: "Miqrasiya qeydiyyatı", faq_reg_d: "Olduğunuz yer üzrə qeydiyyat vətəndaşlıqdan asılı müddətdə edilir. Bildirişi qəbul edən tərəf verir.",
        faq_fine_t: "Cərimə", faq_fine_d: "Qərardan şikayət müddəti var. Növbəti addım maddədən və təqdim tarixindən asılıdır.",
        faq_ban_t: "Giriş qadağası", faq_ban_d: "Giriş qadağası və çıxarılma fərqli qərarlardır. İmkan əsasdan və tarixdən asılıdır."
    },
    en: {
        subtitle: "Legal help for migrants", greeting: "Good day",
        welcome: "Welcome!", slogan: "Your rights. Your confidence.", start: "Start",
        brand: "Migrant ID", id_card: "Subscriber card", not_id: "This is not an identity document",
        theme: "Appearance", theme_system: "System", theme_light: "Light", theme_dark: "Dark",
        request_title: "Your card",
        fio: "Full name", birth: "Date of birth", entry: "Date of entry into Russia",
        fio_error: "Enter your surname and given name.",
        date_error: "Check the dates: they cannot be in the future, and entry cannot be before birth.",
        docs_offer: "After you send the card, the bot will offer to attach documents in the chat. This is optional and helps the lawyer start sooner.",
        disclaimer: "This is legal help, not a police website and not a government portal. A lawyer answers your situation.",
        citizenship: "Citizenship", language: "Language", topic: "Topic", question: "Your question",
        urgency: "Urgency", phone: "Phone", phone_hint: "So the lawyer can call. Messages stay in Telegram only.",
        phone_error: "Enter a phone number so the lawyer can call you.",
        consent: "I agree to the processing of my data to review this request",
        submit: "Send request", consent_error: "Consent to data processing is required.",
        tab_home: "Home", tab_case: "Request", tab_chat: "Chat", tab_docs: "Documents", tab_profile: "Cabinet",
        your_request: "Your request", need_you: "Needed from you", doc_needed: "Document needed", lawyer_request: "Lawyer's request",
        wait_chat_title: "Chat is still closed", wait_chat: "A lawyer will message you first. The reply button appears after that.",
        chat_ready_title: "You can reply to the lawyer", chat_ready: "The conversation stays in Telegram. The lawyer's name is hidden.",
        write_message: "Write a message", attach: "Attach a document", which_doc: "Which document to send",
        other_doc: "Another document", doc_name: "Document name", continue_send: "Continue",
        upload_hint: "The app will close and the bot will ask for the file in the chat.", your_docs: "Your documents",
        no_docs: "No documents yet.", your_data: "Your details", official_sites: "Official websites",
        site_mvd: "Ministry of Internal Affairs", site_mfc: "Public service center", site_migration: "Migration service",
        telegram_only: "Messages with the lawyer stay in Telegram only.", not_set: "Not specified",
        faq_title: "Short notes", faq_note: "This is general information, not an answer on your case.",
        open_case: "View status", uploaded: "Uploaded",
        topic_patent: "Work patent", topic_registration: "Migration registration", topic_rvp: "Temporary or permanent residence",
        topic_entry_ban: "Entry ban and removal", topic_fine: "Fine", topic_work: "Work",
        topic_family: "Family", topic_lost_docs: "Lost documents", topic_other: "Other",
        urg_normal: "Ordinary question", urg_expiring: "A document is about to expire", urg_detention: "Court or detention",
        st_new: "New", st_in_progress: "In progress", st_waiting: "Waiting for a document", st_answered: "Answered",
        st_accompanying: "Ongoing case", st_closed: "Closed",
        doc_passport: "Passport", doc_passport_translation: "Passport translation", doc_migration_card: "Migration card",
        doc_registration: "Registration", doc_tax_receipt: "Tax receipt", doc_photo: "Photo",
        doc_decision: "Authority decision", doc_resolution: "Order", doc_employment_contract: "Employment contract",
        doc_patent_or_permit: "Patent or permit", doc_certificate: "Certificate", doc_doc_translation: "Document translation",
        doc_application_copy: "Application", doc_passport_copy: "Passport copy",
        faq_patent_t: "Work patent", faq_patent_d: "A patent is needed for hired work in the region where it was issued. The term and tax depend on the region.",
        faq_reg_t: "Migration registration", faq_reg_d: "Registration at the place of stay has a deadline that depends on citizenship. The host files the notice.",
        faq_fine_t: "Fine", faq_fine_d: "An order has a deadline for appeal. The next step depends on the article and the date you received it.",
        faq_ban_t: "Entry ban", faq_ban_d: "An entry ban and removal are different decisions. Options depend on the grounds and the date."
    }
};

let uiLang = "ru";
let db = { ok: 0, lang: "ru", cz: "", ph: "", tp: "", ug: "", st: "", q: "", chat: 0, d: [], req: [], creq: [] };

function decodeBase64(str) {
    try {
        const b64 = str.replace(/-/g, "+").replace(/_/g, "/");
        const bin = atob(b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return new TextDecoder("utf-8").decode(bytes);
    } catch (e) {
        return null;
    }
}

function tr(key) {
    const pack = I18N[uiLang] || I18N.ru;
    return pack[key] || I18N.ru[key] || key;
}

function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[ch]));
}

function docTitle(key) {
    return tr("doc_" + key) === "doc_" + key ? key : tr("doc_" + key);
}

function topicTitle(key) {
    return key ? tr("topic_" + key) : tr("not_set");
}

function fillSelect(select, values, labelFn, selected) {
    select.innerHTML = values.map((value) => (
        `<option value="${esc(value)}"${value === selected ? " selected" : ""}>${esc(labelFn(value))}</option>`
    )).join("");
}

function buildSwitches() {
    document.querySelectorAll("[data-switch]").forEach((bar) => {
        bar.innerHTML = LANGS.map((code) => (
            `<button type="button" data-lang="${code}">${LANG_SHORT[code]}</button>`
        )).join("");
    });
}

function applyTexts() {
    document.querySelectorAll("[data-i]").forEach((el) => {
        el.textContent = tr(el.dataset.i);
    });
    document.querySelectorAll(".lang-switch button").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.lang === uiLang);
    });
    const topicNow = document.getElementById("appTopic")?.value;
    const urgNow = document.getElementById("appUrgency")?.value;
    document.documentElement.lang = uiLang;
    const firstName = tg.initDataUnsafe?.user?.first_name || "";
    const greeting = document.getElementById("greeting");
    if (greeting) greeting.textContent = tr("welcome");
    const hello = document.getElementById("home-hello");
    if (hello) hello.textContent = firstName ? `${tr("greeting")}, ${firstName}` : tr("greeting");
    fillSelect(document.getElementById("appLang"), LANGS, (code) => LANG_NAMES[code], uiLang);
    fillSelect(document.getElementById("appTopic"), TOPICS, (code) => tr("topic_" + code), topicNow || db.tp || "patent");
    fillSelect(document.getElementById("appUrgency"), URG, (code) => tr("urg_" + code), urgNow || db.ug || "normal");
    renderDynamic();
}

function setLang(code) {
    if (!LANGS.includes(code)) return;
    uiLang = code;
    localStorage.setItem("ui_lang", code);
    const langSelect = document.getElementById("appLang");
    if (langSelect) langSelect.value = code;
    applyTexts();
}

function renderDynamic() {
    const status = STATUSES.includes(db.st) ? db.st : "new";
    const statusIndex = Math.max(STATUSES.indexOf(status), 0);

    const homeTitle = document.getElementById("home-title");
    const homeBadge = document.getElementById("home-badge");
    const homeQuestion = document.getElementById("home-question");
    if (homeTitle) homeTitle.textContent = topicTitle(db.tp);
    if (homeBadge) homeBadge.textContent = tr("st_" + status);
    if (homeQuestion) homeQuestion.textContent = db.q || "";
    const openCase = document.getElementById("open-case");
    if (openCase) openCase.textContent = tr("open_case");

    const attention = document.getElementById("attention-list");
    const attentionBox = document.getElementById("attention-container");
    if (attention && attentionBox) {
        const rows = [];
        (db.req || []).forEach((key) => rows.push({ kind: "doc", label: docTitle(key), value: key }));
        (db.creq || []).forEach((title) => rows.push({ kind: "custom", label: title, value: title }));
        if (rows.length) {
            attentionBox.style.display = "block";
            attention.innerHTML = rows.map((row) => (
                `<button type="button" class="task-item" data-upload="${esc(row.value)}" data-kind="${row.kind}">
                    <span class="task-icon" aria-hidden="true"></span>
                    <span class="task-info"><h4>${esc(row.kind === "doc" ? tr("doc_needed") : tr("lawyer_request"))}</h4><p>${esc(row.label)}</p></span>
                </button>`
            )).join("");
        } else {
            attentionBox.style.display = "none";
            attention.innerHTML = "";
        }
    }

    const faq = document.getElementById("faq-list");
    if (faq) {
        faq.innerHTML = ["patent", "reg", "fine", "ban"].map((id) => (
            `<details class="faq-item"><summary>${esc(tr("faq_" + id + "_t"))}</summary><p>${esc(tr("faq_" + id + "_d"))}</p></details>`
        )).join("");
    }

    const caseTopic = document.getElementById("case-topic");
    const caseStatus = document.getElementById("case-status");
    const caseUrgency = document.getElementById("case-urgency");
    const caseQuestion = document.getElementById("case-question");
    if (caseTopic) caseTopic.textContent = topicTitle(db.tp);
    if (caseStatus) caseStatus.textContent = tr("st_" + status);
    if (caseUrgency) caseUrgency.textContent = db.ug ? tr("urg_" + db.ug) : "";
    if (caseQuestion) caseQuestion.textContent = db.q || "";
    const timeline = document.getElementById("status-timeline");
    if (timeline) {
        timeline.innerHTML = STATUSES.map((code, index) => {
            const state = index < statusIndex ? "completed" : (index === statusIndex ? "current" : "future");
            return `<div class="timeline-item ${state}"><div class="timeline-marker"><div class="timeline-dot"></div><div class="timeline-line"></div></div><div class="timeline-content"><div class="timeline-title">${esc(tr("st_" + code))}</div></div></div>`;
        }).join("");
    }

    const chatOpen = db.chat === 1;
    const chatTitle = document.getElementById("chat-title");
    const chatText = document.getElementById("chat-text");
    const chatBtn = document.getElementById("chat-btn");
    if (chatTitle) chatTitle.textContent = chatOpen ? tr("chat_ready_title") : tr("wait_chat_title");
    if (chatText) chatText.textContent = chatOpen ? tr("chat_ready") : tr("wait_chat");
    if (chatBtn) {
        chatBtn.style.display = chatOpen ? "block" : "none";
        chatBtn.textContent = tr("write_message");
    }

    const docSelect = document.getElementById("docSelect");
    if (docSelect) {
        const options = [...(TOPIC_DOCS[db.tp] || DOCS)];
        (db.req || []).forEach((key) => { if (!options.includes(key)) options.push(key); });
        (db.creq || []).forEach((title) => { if (!options.includes(title)) options.push(title); });
        options.push("__other__");
        const current = docSelect.value;
        docSelect.innerHTML = options.map((value) => {
            const label = value === "__other__" ? tr("other_doc") : (DOCS.includes(value) ? docTitle(value) : value);
            return `<option value="${esc(value)}">${esc(label)}</option>`;
        }).join("");
        if (current) docSelect.value = current;
    }

    const docsList = document.getElementById("uploaded-docs-list");
    if (docsList) {
        if (db.d && db.d.length) {
            docsList.innerHTML = db.d.map((doc) => {
                const title = DOCS.includes(doc.k) ? docTitle(doc.k) : (doc.k || tr("other_doc"));
                return `<div class="task-item"><span class="task-icon" aria-hidden="true"></span><div class="task-info"><h4>${esc(title)}</h4><p>${esc(tr("uploaded"))}: ${esc(doc.dt || "")}</p></div></div>`;
            }).join("");
        } else {
            docsList.innerHTML = `<div class="card dark-card" style="text-align:center;">${esc(tr("no_docs"))}</div>`;
        }
    }

    const setText = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.textContent = value || tr("not_set");
    };
    setText("profile-fio", db.fio);
    setText("profile-birth", showDate(db.bd));
    setText("profile-citizenship", db.cz);
    setText("profile-entry", showDate(db.ed));
    setText("profile-phone", db.ph);
    setText("profile-lang", db.lang ? (LANG_NAMES[db.lang] || db.lang) : "");
    const cardName = db.fio || tr("not_set");
    setText("home-card-name", db.fio);
    setText("profile-card-name", db.fio);
    if (!db.fio) {
        const homeName = document.getElementById("home-card-name");
        const profileName = document.getElementById("profile-card-name");
        if (homeName) homeName.textContent = cardName;
        if (profileName) profileName.textContent = cardName;
    }
}

function showDate(iso) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || "")) return "";
    const [year, month, day] = iso.split("-");
    return `${day}.${month}.${year}`;
}

function validLifeDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value || "")) return false;
    const parsed = new Date(`${value}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const oldest = new Date(today.getFullYear() - 120, today.getMonth(), today.getDate());
    return parsed >= oldest && parsed <= today;
}

function switchTab(tabId, navElement) {
    document.querySelectorAll(".tab-content").forEach((tab) => tab.classList.remove("active"));
    document.getElementById(tabId).classList.add("active");
    document.querySelectorAll(".nav-item").forEach((item) => {
        item.classList.remove("active");
        item.removeAttribute("aria-current");
    });
    if (navElement) {
        navElement.classList.add("active");
        navElement.setAttribute("aria-current", "page");
    }
    window.scrollTo(0, 0);
}

function resolvedTheme(choice) {
    if (choice === "light" || choice === "dark") return choice;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(choice) {
    const mode = choice || localStorage.getItem("ui_theme") || "system";
    document.documentElement.dataset.theme = resolvedTheme(mode);
    document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.themeChoice === mode);
    });
}

function leaveSplash() {
    const splash = document.getElementById("splash-screen");
    const main = document.getElementById("main-app");
    const next = db.ok === 1 && db.tp ? main : document.getElementById("request-block");
    if (splash) {
        splash.classList.remove("active");
        splash.style.display = "none";
    }
    if (next === main) {
        next.style.display = "flex";
        next.classList.add("active");
        next.style.opacity = "1";
    } else if (next) {
        next.style.display = "block";
        next.style.opacity = "1";
    }
}

function goToUpload(value) {
    switchTab("tab-docs", document.querySelector('[data-tab="tab-docs"]'));
    const select = document.getElementById("docSelect");
    const customGroup = document.getElementById("customDocGroup");
    const customInput = document.getElementById("documentDescription");
    const known = Array.from(select.options).some((option) => option.value === value);
    if (known && value !== "__other__") {
        select.value = value;
        customGroup.style.display = DOCS.includes(value) || (db.creq || []).includes(value) ? "none" : "flex";
        if ((db.creq || []).includes(value) && !DOCS.includes(value)) {
            select.value = value;
            customGroup.style.display = "none";
            customInput.value = "";
        }
        customInput.required = false;
    } else {
        select.value = "__other__";
        customGroup.style.display = "flex";
        customInput.value = value;
        customInput.required = true;
    }
    if (select.value === "__other__") {
        customGroup.style.display = "flex";
        customInput.required = true;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("data");
    if (raw) {
        const json = decodeBase64(raw);
        if (json) {
            try { db = Object.assign(db, JSON.parse(json)); } catch (e) { /* оставляем пустую заявку */ }
        }
    }
    const saved = localStorage.getItem("ui_lang");
    const tgCode = (tg.initDataUnsafe?.user?.language_code || "").slice(0, 2);
    uiLang = LANGS.includes(saved) ? saved : (LANGS.includes(db.lang) ? db.lang : (LANGS.includes(tgCode) ? tgCode : "ru"));

    const todayIso = new Date().toISOString().slice(0, 10);
    document.getElementById("appBirth").max = todayIso;
    document.getElementById("appEntry").max = todayIso;
    buildSwitches();
    applyTheme();
    applyTexts();
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
        if ((localStorage.getItem("ui_theme") || "system") === "system") applyTheme("system");
    });

    document.body.addEventListener("click", (event) => {
        const themeBtn = event.target.closest("[data-theme-choice]");
        if (themeBtn) {
            localStorage.setItem("ui_theme", themeBtn.dataset.themeChoice);
            applyTheme(themeBtn.dataset.themeChoice);
            return;
        }
        const langBtn = event.target.closest("[data-lang]");
        if (langBtn) {
            setLang(langBtn.dataset.lang);
            return;
        }
        const tab = event.target.closest("[data-tab]");
        if (tab) {
            switchTab(tab.dataset.tab, tab);
            return;
        }
        const upload = event.target.closest("[data-upload]");
        if (upload) goToUpload(upload.dataset.upload);
        if (event.target.closest("#open-case")) switchTab("tab-case", document.querySelector('[data-tab="tab-case"]'));
    });

    document.getElementById("appLang").addEventListener("change", (event) => setLang(event.target.value));
    document.getElementById("docSelect").addEventListener("change", (event) => {
        const custom = event.target.value === "__other__";
        document.getElementById("customDocGroup").style.display = custom ? "flex" : "none";
        document.getElementById("documentDescription").required = custom;
    });
    document.getElementById("start-btn").addEventListener("click", leaveSplash);
    document.getElementById("chat-btn").addEventListener("click", () => {
        if (db.chat === 1) tg.sendData(JSON.stringify({ action: "enter_chat" }));
    });
    document.getElementById("requestForm").addEventListener("submit", (event) => {
        event.preventDefault();
        const error = document.getElementById("formError");
        const fio = document.getElementById("appFio").value.trim();
        const birth = document.getElementById("appBirth").value;
        const entry = document.getElementById("appEntry").value;
        const phoneDigits = document.getElementById("appPhone").value.replace(/\D/g, "");
        if (fio.length < 5 || !fio.includes(" ")) {
            error.textContent = tr("fio_error");
            return;
        }
        if (!validLifeDate(birth) || !validLifeDate(entry) || entry < birth) {
            error.textContent = tr("date_error");
            return;
        }
        if (phoneDigits.length < 10 || phoneDigits.length > 15) {
            error.textContent = tr("phone_error");
            return;
        }
        if (!document.getElementById("appConsent").checked) {
            error.textContent = tr("consent_error");
            return;
        }
        error.textContent = "";
        event.target.querySelector(".submit-btn").disabled = true;
        tg.sendData(JSON.stringify({
            action: "submit_request",
            fio,
            birth,
            entry,
            citizenship: document.getElementById("appCitizenship").value.trim(),
            lang: document.getElementById("appLang").value,
            topic: document.getElementById("appTopic").value,
            question: document.getElementById("appQuestion").value.trim(),
            urgency: document.getElementById("appUrgency").value,
            phone: document.getElementById("appPhone").value.trim(),
            consent: true
        }));
    });
    document.getElementById("uploadForm").addEventListener("submit", (event) => {
        event.preventDefault();
        const selected = document.getElementById("docSelect").value;
        const custom = document.getElementById("documentDescription").value.trim();
        const description = selected === "__other__" ? custom : selected;
        if (!description) return;
        tg.sendData(JSON.stringify({ action: "upload_document", description }));
    });

    if (localStorage.getItem("ui_lang") && db.ok === 1 && db.tp) leaveSplash();
});
