import { Language } from './types';

export const translations: Record<string, Record<Language, string>> = {
  // Navigation
  navHome: { ru: 'Главная', uz: 'Bosh sahifa', en: 'Home' },
  navCatalogue: { ru: 'Каталог услуг', uz: 'Xizmatlar katalogi', en: 'Catalogue' },
  navPricing: { ru: 'Цены', uz: 'Narxlar', en: 'Pricing' },
  navAbout: { ru: 'О нас', uz: 'Biz haqimizda', en: 'About' },
  navBlog: { ru: 'Блог', uz: 'Blog', en: 'Blog' },
  navContacts: { ru: 'Контакты', uz: 'Kontaktlar', en: 'Contacts' },
  navLogin: { ru: 'Войти', uz: 'Kirish', en: 'Login' },
  navRegister: { ru: 'Регистрация', uz: 'Ro\'yxatdan o\'tish', en: 'Register' },
  navProfile: { ru: 'Профиль', uz: 'Profil', en: 'Profile' },
  navLogout: { ru: 'Выйти', uz: 'Chiqish', en: 'Logout' },

  // General Text
  searchPlaceholder: { ru: 'Поиск по каталогу и блогу...', uz: 'Katalog va blog bo\'yicha qidiruv...', en: 'Search catalogue & blog...' },
  searchResultsFor: { ru: 'Результаты поиска для:', uz: 'Qidiruv natijalari uchun:', en: 'Search results for:' },
  noResults: { ru: 'Ничего не найдено', uz: 'Hech narsa topilmadi', en: 'No results found' },
  learnMore: { ru: 'Подробнее', uz: 'Batafsil', en: 'Learn More' },
  back: { ru: 'Назад', uz: 'Orqaga', en: 'Back' },
  save: { ru: 'Сохранить', uz: 'Saqlash', en: 'Save' },
  loading: { ru: 'Загрузка...', uz: 'Yuklanmoqda...', en: 'Loading...' },

  // Hero Section
  heroTitle: { ru: 'Разрабатываем Интеллектуальное ПО для Вашего Бизнеса', uz: 'Sizning Biznesingiz Uchun Intellektual Dasturlar', en: 'We Develop Intelligent Software for Your Business' },
  heroSubtitle: { ru: 'Operonix создает передовые ERP, CRM, HR-системы, веб-сайты, Telegram-ботов и мобильные приложения под ключ. Оптимизируйте ваши процессы вместе с нами.', uz: 'Operonix kalit ostida ilg\'or ERP, CRM, HR-tizimlar, veb-saytlar, Telegram-botlar va mobil ilovalarni yaratadi. Jarayonlaringizni biz bilan optimallashtiring.', en: 'Operonix creates cutting-edge ERP, CRM, HR systems, websites, Telegram bots, and mobile apps. Optimize your business processes with us.' },
  heroCTA: { ru: 'Получить Консультацию', uz: 'Konsultatsiya Olish', en: 'Request Consultation' },
  heroStatsProjects: { ru: 'Успешных проектов', uz: 'Muvaffaqiyatli loyihalar', en: 'Successful Projects' },
  heroStatsClients: { ru: 'Постоянных клиентов', uz: 'Doimiy mijozlar', en: 'Active Clients' },
  heroStatsEngineers: { ru: 'IT-инженеров', uz: 'IT muhandislar', en: 'IT Engineers' },

  // Services Dashboard Section
  dashboardTitle: { ru: 'Наши ключевые направления', uz: 'Bizning asosiy yo\'nalishlarimiz', en: 'Our Key Offerings' },
  dashboardSubtitle: { ru: 'Мы автоматизируем бизнес любого масштаба, внедряя современные программные продукты и решения.', uz: 'Biz zamonaviy dasturiy mahsulotlar va yechimlarni joriy etish orqali har qanday miqyosdagi biznesni avtomatlashtiramiz.', en: 'We automate businesses of any scale by deploying modern software products and solutions.' },

  // Service categories localization
  cat_all: { ru: 'Все услуги', uz: 'Barcha xizmatlar', en: 'All Services' },
  cat_erp: { ru: 'ERP системы', uz: 'ERP tizimlari', en: 'ERP Systems' },
  cat_crm: { ru: 'CRM системы', uz: 'CRM tizimlari', en: 'CRM Systems' },
  cat_hr: { ru: 'HR системы', uz: 'HR tizimlari', en: 'HR Systems' },
  cat_accounting: { ru: 'Бухгалтерия', uz: 'Buxgalteriya', en: 'Accounting' },
  cat_warehouse: { ru: 'Склад и логистика', uz: 'Ombor va logistika', en: 'Warehouse & Inventory' },
  cat_telegram_bot: { ru: 'Telegram боты', uz: 'Telegram botlar', en: 'Telegram Bots' },
  cat_website: { ru: 'Веб-сайты', uz: 'Veb-saytlar', en: 'Websites' },
  cat_mobile_app: { ru: 'Мобильные приложения', uz: 'Mobil ilovalar', en: 'Mobile Applications' },
  cat_other: { ru: 'Другие IT решения', uz: 'Boshqa IT yechimlar', en: 'Other IT Solutions' },

  // Catalogue Filters
  filterCategory: { ru: 'Категория', uz: 'Kategoriya', en: 'Category' },
  filterPrice: { ru: 'Диапазон цен (USD)', uz: 'Narx oralig\'i (USD)', en: 'Price Range (USD)' },
  filterTag: { ru: 'Популярные теги', uz: 'Ommabop teglar', en: 'Popular Tags' },
  filterReset: { ru: 'Сбросить фильтры', uz: 'Filtrlarni tozalash', en: 'Reset Filters' },
  priceFrom: { ru: 'От', uz: 'Dan', en: 'From' },
  priceTo: { ru: 'До', uz: 'Gacha', en: 'To' },

  // Pricing
  pricingTitle: { ru: 'Прозрачные тарифы разработки', uz: 'Shaffof ishlab chiqish tariflari', en: 'Transparent Development Pricing' },
  pricingSubtitle: { ru: 'Выберите подходящий пакет или свяжитесь с нами для индивидуального расчета стоимости.', uz: 'Tegishli paketni tanlang yoki shaxsiy hisob-kitob uchun biz bilan bog\'laning.', en: 'Choose an appropriate package or contact us for a custom quote.' },
  monthly: { ru: 'В месяц', uz: 'Oyiga', en: 'per month' },
  annually: { ru: 'В год', uz: 'Yiliga', en: 'per year' },
  yearlyDiscount: { ru: 'Скидка 20% при оплате за год', uz: 'Yillik to\'lovda 20% chegirma', en: 'Save 20% with annual billing' },
  orderService: { ru: 'Заказать услугу', uz: 'Xizmatga buyurtma berish', en: 'Order Service' },

  // About us page
  aboutTitle: { ru: 'О компании Operonix', uz: 'Operonix kompaniyasi haqida', en: 'About Operonix' },
  aboutSubtitle: { ru: 'Мы создаем цифровое будущее для бизнеса в СНГ и по всему миру начиная с 2018 года.', uz: 'Biz 2018 yildan beri MDH va butun dunyoda biznes uchun raqamli kelajakni barpo etmoqdamiz.', en: 'We build digital future for businesses in the CIS and globally since 2018.' },
  aboutStoryTitle: { ru: 'Наша история', uz: 'Bizning tariximiz', en: 'Our Story' },
  aboutStoryText: { ru: 'Operonix была основана как небольшая группа талантливых разработчиков, стремящихся упростить бизнес-процессы предприятий. Сегодня мы — полноценная IT-компания с офисами в Ташкенте и Москве, обслуживающая сотни клиентов. Мы верим, что автоматизация — это ключ к масштабированию и долгосрочному росту любого бизнеса.', uz: 'Operonix biznes jarayonlarini soddalashtirishga intilayotgan bir guruh iqtidorli dasturchilar sifatida tashkil etilgan. Bugun biz Toshkent va Moskvada ofislariga ega, yuzlab mijozlarga xizmat ko\'rsatadigan to\'laqonli IT-kompaniyamiz. Biz avtomatlashtirish har qanday biznesni kengaytirish va barqaror rivojlantirish kaliti ekanligiga ishonamiz.', en: 'Operonix started as a small, tight group of talented developers aiming to simplify corporate business flows. Today, we are a fully-fledged IT company with offices in Tashkent and Moscow, serving hundreds of long-term corporate clients. We believe that automation is the absolute key to scaling and growth.' },
  aboutApproach: { ru: 'Наш подход к работе', uz: 'Bizning ish yondashuvimiz', en: 'Our Approach' },
  approach1Title: { ru: 'Глубокая аналитика', uz: 'Chuqur tahlil', en: 'Deep Analytics' },
  approach1Desc: { ru: 'Перед написанием первой строчки кода мы погружаемся в специфику вашего бизнеса, изучаем узкие места и проектируем оптимальную архитектуру.', uz: 'Kodni yozishdan oldin biznesingiz xususiyatlarini o\'rganamiz va eng maqbul arxitekturani loyihalashtiramiz.', en: 'Before writing any code, we dive deep into your workflow specifics, identify bottlenecks, and design a durable architecture.' },
  approach2Title: { ru: 'Высокое качество кода', uz: 'Yuqori kod sifati', en: 'Premium Code Quality' },
  approach2Desc: { ru: 'Пишем масштабируемый код на современных технологиях, покрываем тестами и предоставляем детальную техническую документацию.', uz: 'Zamonaviy texnologiyalarda kengayuvchan kod yozamiz, testlar bilan qoplaymiz va batafsil texnik hujjatlarni taqdim etamiz.', en: 'We write scalable, clean code using modern technologies, cover it with rich testing, and provide complete documentation.' },
  approach3Title: { ru: 'Полноценная поддержка', uz: 'To\'liq qo\'llab-quvvatlash', en: 'Complete Support' },
  approach3Desc: { ru: 'После запуска мы осуществляем техническое сопровождение, обучаем ваш персонал и помогаем развивать систему.', uz: 'Tizim ishga tushgandan so\'ng texnik yordam ko\'rsatamiz, xodimlarni o\'qitamiz va tizimni rivojlantirishga yordam beramiz.', en: 'Post-deployment, we continue to run regular system health monitoring, staff training, and platform scaling.' },

  // Contacts Page
  contactTitle: { ru: 'Связаться с нами', uz: 'Biz bilan bog\'lanish', en: 'Contact Us' },
  contactSubtitle: { ru: 'Остались вопросы или готовы заказать проект? Напишите нам прямо сейчас.', uz: 'Savollaringiz bormi yoki loyihani boshlamoqchimisiz? Bizga hoziroq yozing.', en: 'Have questions or ready to launch your project? Send us a message today.' },
  contactFormName: { ru: 'Ваше имя', uz: 'Ismingiz', en: 'Your Name' },
  contactFormEmail: { ru: 'Электронная почта', uz: 'Elektron pochta haqida', en: 'Email Address' },
  contactFormPhone: { ru: 'Номер телефона', uz: 'Telefon raqamingiz', en: 'Phone Number' },
  contactFormCompany: { ru: 'Название компании', uz: 'Kompaniya nomi', en: 'Company Name' },
  contactFormMessage: { ru: 'Описание проекта / Сообщение', uz: 'Loyiha tavsifi / Xabar', en: 'Project Description / Message' },
  contactFormSubmit: { ru: 'Отправить заявку', uz: 'Arizani yuborish', en: 'Send Message' },
  contactFormSuccess: { ru: 'Заявка успешно отправлена!', uz: 'Ariza muvaffaqiyatli yuborildi!', en: 'Inquiry successfully sent!' },
  contactFormSuccessDesc: { ru: 'Наши специалисты свяжутся с вами в ближайшие 15 минут для обсуждения деталей.', uz: 'Mutaxassislarimiz tafsilotlarni muhokama qilish uchun tez orada siz bilan bog\'lanishadi.', en: 'Our technical experts will follow up with you within 15 minutes to review details.' },
  officeTashkent: { ru: 'Офис в Ташкенте', uz: 'Toshkentdagi ofis', en: 'Tashkent Office' },
  officeTashkentAdd: { ru: 'пр-т Амира Темура, 107B, блок С, Ташкент, Узбекистан', uz: 'Amir Temur ko\'chasi, 107B, C blok, Toshkent, O\'zbekiston', en: 'Anir Temur Ave, 107B, Block C, Tashkent, Uzbekistan' },
  officeMoscow: { ru: 'Офис в Москве', uz: 'Moskvadagi ofis', en: 'Moscow Office' },
  officeMoscowAdd: { ru: 'Пресненская наб., 12, ММДЦ "Москва-Сити", Башня Федерация', uz: 'Presnenskaya qirg\'og\'i, 12, "Moskva-Siti", Federatsiya minorasi', en: 'Presnenskaya Nab, 12, Moscow-City business center, Federation Tower' },
  phone: { ru: 'Телефон', uz: 'Telefon', en: 'Phone' },
  email: { ru: 'Эл. почта', uz: 'El. pochta', en: 'Email' },
  workHours: { ru: 'Режим работы', uz: 'Ish vaqti', en: 'Working Hours' },
  workHoursVal: { ru: 'Пн-Пт: 09:00 - 18:00 (UTC +5 / +3)', uz: 'Dush-Jum: 09:00 - 18:00 (UTC +5 / +3)', en: 'Mon-Fri: 09:00 - 18:00 (UTC +5 / +3)' },

  // Auth pages
  authHeadingLogin: { ru: 'Вход в личный кабинет', uz: 'Shaxsiy kabinetga kirish', en: 'Login to Personal Cabinet' },
  authHeadingRegister: { ru: 'Регистрация аккаунта', uz: 'Hisob qaydnomasini yaratish', en: 'Account Registration' },
  authNoAccount: { ru: 'Ещё нет аккаунта?', uz: 'Hisobingiz yo\'qmi?', en: 'Don\'t have an account?' },
  authHaveAccount: { ru: 'Уже есть аккаунт?', uz: 'Hisobingiz bormi?', en: 'Already have an account?' },
  authOr: { ru: 'или', uz: 'yoki', en: 'or' },
  authGoogleButton: { ru: 'Войти через Google', uz: 'Google orqali kirish', en: 'Sign in with Google' },
  authEmail: { ru: 'Email адрес', uz: 'Elektron pochta manzili', en: 'Email Address' },
  authPassword: { ru: 'Пароль', uz: 'Parol', en: 'Password' },
  authSubmitLogin: { ru: 'Войти в аккаунт', uz: 'Tizimga kirish', en: 'Sign In' },
  authSubmitRegister: { ru: 'Зарегистрироваться', uz: 'Ro\'yxatdan o\'tish', en: 'Sign Up' },

  // Blog Page
  blogTitle: { ru: 'Блог и технологии', uz: 'Blog va texnologiyalar', en: 'Blog & Technology' },
  blogSubtitle: { ru: 'Читайте свежие новости, аналитику и руководства по автоматизации бизнеса от экспертов Operonix.', uz: 'Operonix ekspertlaridan yangi texnik yangiliklar, tahlillar va avtomatlashtirish muvaffaqiyat hisobotlarini o\'qing.', en: 'Read fresh news, analytics, and business automation guides by Operonix experts.' },
  blogSearchPlaceholder: { ru: 'Искать статьи по названию или тегу...', uz: 'Maqolalarni nomi yoki tegi bo\'yicha qidirish...', en: 'Search blog posts by title or tag...' },
  blog_all: { ru: 'Все темы', uz: 'Barcha mavzular', en: 'All Topics' },
  blog_trends: { ru: 'IT Тренды', uz: 'IT trendlar', en: 'IT Trends' },
  blog_tutorials: { ru: 'Руководства', uz: 'Qo\'llanmalar', en: 'Tutorials' },
  blog_studies: { ru: 'Кейсы', uz: 'Keyslar', en: 'Case Studies' },
  blog_news: { ru: 'Новости', uz: 'Yangiliklar', en: 'Operonix News' },

  // Profile Page
  profileTitle: { ru: 'Личный кабинет', uz: 'Shaxsiy kabinet', en: 'Personal Dashboard' },
  profileSettings: { ru: 'Настройки профиля', uz: 'Profil sozlamalari', en: 'Profile Settings' },
  profileBookmarks: { ru: 'Избранные услуги', uz: 'Tanlangan xizmatlar', en: 'Bookmarked Services' },
  profileInquiries: { ru: 'Мои заявки', uz: 'Mening buyurtmalarim', en: 'My Project Inquiries' },
  profileInquiryStatus_pending: { ru: 'На рассмотрении', uz: 'Ko\'rib chiqilmoqda', en: 'In Review' },
  profileInquiryStatus_processing: { ru: 'В разработке', uz: 'Jarayonda', en: 'In Progress' },
  profileInquiryStatus_completed: { ru: 'Завершено', uz: 'Bajarildi', en: 'Completed' },
  profileNoInquiries: { ru: 'У вас пока нет отправленных заявок. Отправьте запрос в контактах или каталоге!', uz: 'Hozircha hech qanday so\'rov yuborilmagan. Buyurtma berish uchun katalogga o\'ting!', en: 'You have no submitted inquiries yet. Request a catalog product quote to see them here!' },
  profileNoBookmarks: { ru: 'Вы ещё не добавили ни одной услуги в избранное', uz: 'Siz hali hech qanday xizmatni tanlanganlar ro\'yxatiga qo\'shmadingiz', en: 'You have not added any services to your bookmarks yet.' },
  profileUpdateSuccess: { ru: 'Профиль успешно обновлен!', uz: 'Profil muvaffaqiyatli yangilandi!', en: 'Profile successfully updated!' },

  // Profile Page - Additional translations
  activeInquiries: { ru: 'Активные заявки', uz: 'Faol so\'rovlar', en: 'Active System Inquiries' },
  inquiryStatusSync: { ru: 'Статус в реальном времени синхронизирован с CRM продаж', uz: 'Real vaqt rejimidagi holat Savdo CRM bilan sinxronlashtirilgan', en: 'Real-time status synced with Sales CRM' },
  inquiryDetails: { ru: 'Детали заявки', uz: 'So\'rov tafsilotlari', en: 'Inquiry Details' },
  createdDate: { ru: 'Дата создания', uz: 'Yaratilgan sana', en: 'Created Date' },
  reviewStatus: { ru: 'Статус рассмотрения', uz: 'Ko\'rib chiqish holati', en: 'Review Status' },
  reference: { ru: 'Справка', uz: 'Ma\'lumotnoma', en: 'REF' },
  corporateMember: { ru: 'Корпоративный клиент', uz: 'Korporativ mijoz', en: 'Corporate Member' },
  exploreCatalog: { ru: 'Исследовать каталог', uz: 'Katalogni o\'rganish', en: 'Explore Catalog Products' },
  open: { ru: 'Открыть', uz: 'Ochish', en: 'Open' },
  removeBookmark: { ru: 'Удалить из избранного', uz: 'Tanlanganlardan olib tashlash', en: 'Remove Bookmark' },
  profileName: { ru: 'Имя представителя', uz: 'Vakil ismi', en: 'Representative Name' },
  profilePhone: { ru: 'Контактный телефон', uz: 'Aloqa telefoni', en: 'Direct Contact Phone' },
  profileCompany: { ru: 'Название компании', uz: 'Kompaniya nomi', en: 'Company Name' },
  profileBio: { ru: 'Информация о рабочем пространстве', uz: 'Ish joyi haqida ma\'lumot', en: 'Active Workspace Bio' },
  profileBioPlaceholder: { ru: 'Опишите цели вашей цифровой инфраструктуры...', uz: 'Raqamli infratuzilma maqsadlaringizni tavsiflang...', en: 'Specify your digital infrastructure goals...' },
  saving: { ru: 'Сохранение...', uz: 'Saqlanmoqda...', en: 'Saving...' },
  profileRestricted: { ru: 'Доступ к рабочей области ограничен', uz: 'Ish joyiga kirish cheklangan', en: 'Secure Workspace Restricted' },
  profileRestrictedDesc: { ru: 'Пожалуйста, зарегистрируйтесь или войдите, чтобы получить активный токен сессии и получить доступ к личному кабинету.', uz: 'Iltimos, ro\'yxatdan o\'ting yoki tizimga kiring, faol sessiya tokenini oling va shaxsiy kabinetingizga kiring.', en: 'Please register or login to acquire an active session token and access your personal IT dashboard.' },

  // Detail & Action pages
  reqQuote: { ru: 'Рассчитать индивидуальный проект', uz: 'Shaxsiy loyihani hisoblash', en: 'Calculate Custom Project' },
  specs: { ru: 'Характеристики', uz: 'Xususiyatlar', en: 'Specifications' },
  featuresLabel: { ru: 'Ключевой функционал', uz: 'Asosiy funksional', en: 'Key Features' },
  approxTime: { ru: 'Срок реализации', uz: 'Yaratilish muddati', en: 'Estimated Timeline' },
  basePrice: { ru: 'Начальная стоимость', uz: 'Boshlang\'ich narxi', en: 'Starting Price' },
  timelineMonths: { ru: 'мес.', uz: 'oy', en: 'months' },
  tagsLabel: { ru: 'Теги', uz: 'Teglar', en: 'Tags' },

  // Product Detail translations
  productSpecSheet: { ru: 'Спецификация продукта', uz: 'Mahsulot spetsifikatsiyasi', en: 'Product Spec Sheet' },
  bookmarked: { ru: 'В избранном', uz: 'Tanlangan', en: 'Bookmarked' },
  addToWishlist: { ru: 'В избранное', uz: 'Tanlanganlarga qo\'shish', en: 'Add to Wishlist' },
  slaGuarantee: { ru: 'Включает 12 месяцев поддержки и гарантию SLA', uz: '12 oylik qo\'llab-quvvatlash va SLA kafolatini o\'z ichiga oladi', en: 'Includes 12 Months Support & SLA Maintenance Guarantee' },
  productNotFound: { ru: 'Услуга не найдена', uz: 'Xizmat topilmadi', en: 'Service Not Found' },
  productNotFoundDesc: { ru: 'Запрошенный IT-продукт или ID каталога не существует в базе данных.', uz: 'So\'ralgan IT-mahsulot yoki katalog ID ma\'lumotlar bazasida mavjud emas.', en: 'The requested IT product or catalog ID does not exist in the database.' },

  // Inquiry translations
  submitInquiry: { ru: 'Отправить заявку', uz: 'So\'rov yuborish', en: 'Submit Inquiry' },
  submitting: { ru: 'Отправка...', uz: 'Yuborilmoqda...', en: 'Submitting...' },
  quoteSuccess: { ru: 'Заявка успешно отправлена!', uz: 'So\'rov muvaffaqiyatli yuborildi!', en: 'Inquiry Successfully Sent!' },
  quoteSuccessDesc: { ru: 'Мы получили вашу заявку. Наш специалист свяжется с вами в ближайшее время для обсуждения деталей проекта.', uz: 'Biz sizning so\'rovingizni oldik. Mutaxassisimiz yaqinda loyiha tafsilotlarini muhokama qilish uchun siz bilan bog\'lanadi.', en: 'We have received your inquiry. Our specialist will contact you shortly to discuss project details.' },
  openProfile: { ru: 'Перейти в профиль', uz: 'Profilga o\'tish', en: 'Go to Profile' },
  guestQuoteTitle: { ru: 'Запрос для гостя', uz: 'Mehmon uchun so\'rov', en: 'Guest Inquiry' },
  inquirySuccess: { ru: 'Заявка отправлена!', uz: 'So\'rov yuborildi!', en: 'Inquiry Sent!' },
  inquirySuccessDesc: { ru: 'Ваша заявка получена. Мы свяжемся с вами в ближайшее время.', uz: 'Sizning so\'rovingiz qabul qilindi. Tez orada siz bilan bog\'lanamiz.', en: 'Your inquiry has been received. We will contact you shortly.' },
  receiveQuote: { ru: 'Получить коммерческое предложение', uz: 'Taklifni olish', en: 'Get Quote' },
  guestInquiryMessage: { ru: 'Вы просматриваете этот продукт как гость. Заполните контактную информацию, чтобы получить детальное предложение, или', uz: 'Siz ushbu mahsulotni mehmon sifatida ko\'rayapsiz. Batafsil taklif olish uchun kontakt ma\'lumotlaringizni to\'ldiring yoki', en: 'You are viewing this product as a guest. Fill in your contact info to receive a detailed proposal, or' },
  guestInquiryLinkText: { ru: 'зарегистрируйтесь/войдите', uz: 'ro\'yxatdan o\'ting/kiring', en: 'register/login' },
  guestInquiryPrefix: { ru: 'Гостевой запрос о услуге', uz: 'Mehmon xizmat so\'rovi', en: 'Guest inquiry about service' },
  authInquiryMessage: { ru: 'Здравствуйте, {name}! Как авторизованный клиент, вы можете отправить автоматическую заявку на проект. Мы свяжем этот продукт с вашим аккаунтом и подготовим предварительное предложение.', uz: 'Salom, {name}! Avtorizatsiyalangan mijoz sifatida siz avtomatik loyiha so\'rovini yuborishingiz mumkin. Biz ushbu mahsulotni hisobingizga bog\'laymiz va dastlabki taklif tayyorlaymiz.', en: 'Hi {name}! As an authenticated client, you can submit an automatic project inquiry. We will link this product to your account and prepare an initial proposal.' },
  inquiryLogMessage: { ru: 'Заявка регистрируется в системе клиента', uz: 'So\'rov mijoz tizimida qayd etilmoqda', en: 'Request logged in client system' },
  inquiryDuplicateError: { ru: 'У вас уже есть активная заявка на эту услугу.', uz: 'Sizda ushbu xizmat uchun faol so\'rov mavjud.', en: 'You already have an active pending review for this service.' },
  // Home Page translations - Add these to your translations.ts file

// Hero badge
heroBadge: { ru: 'Инновации в корпоративном IT', uz: 'Korporativ IT sohasidagi innovatsiyalar', en: 'Innovating Enterprise IT' },

// Featured release
featuredRelease: { ru: 'Новинка релиз 2.8', uz: 'Yangi reliz 2.8', en: 'Featured Release 2.8' },
featuredReleaseDesc: { ru: 'Автоматизация логистики с Neural WMS', uz: 'Neural WMS bilan logistikani avtomatlashtirish', en: 'Automating Logistics with Neural WMS' },

// Trust Badges Section
trustBadge1Title: { ru: 'Опытные инженеры-программисты', uz: 'Tajribali dasturiy muhandislar', en: 'Expert Software Engineers' },
trustBadge1Desc: { ru: 'Наши ведущие разработчики имеют более 5 лет производственного опыта работы с реляционными базами данных, сложными алгоритмами и чистыми UI-стилями.', uz: 'Bizning yetakchi dasturchilarimiz relyatsion ma\'lumotlar bazalari, murakkab algoritmlar va toza UI uslublari bilan 5 yildan ortiq ishlab chiqarish tajribasiga ega.', en: 'Our primary developers have over 5+ years of production experience in relational databases, complex algorithms and clean UI styles.' },

trustBadge2Title: { ru: 'Гибкая методология и непрерывная доставка', uz: 'Agile metodologiya va uzluksiz yetkazib berish', en: 'Agile & Continuous Delivery' },
trustBadge2Desc: { ru: 'Мы проводим регулярные двухнедельные демонстрации в реальном времени и обеспечиваем полное покрытие тестами для высокой прозрачности.', uz: 'Biz ikki haftada bir marta real vaqt rejimida demo hisobotlarini o\'tkazamiz va yuqori shaffoflik uchun to\'liq test qamrovini taqdim etamiz.', en: 'We schedule regular bi-weekly visual live demo reports and deliver complete test coverages for high transparency.' },

trustBadge3Title: { ru: 'Полный аудит безопасности', uz: 'To\'liq xavfsizlik auditi', en: 'Complete Security Audit' },
trustBadge3Desc: { ru: 'Каждый модуль ERP/CRM проходит тщательную проверку на уязвимости и имеет выделенное двойное шифрование.', uz: 'Har bir ERP/CRM moduli zaifliklar bo\'yicha puxta tekshiruvdan o\'tadi va maxsus ikki tomonlama shifrlovga ega.', en: 'Every ERP/CRM module undergoes thorough vulnerability reports and has dedicated double-entry encryption.' },

// Bottom CTA Section
ctaTitle: { ru: 'Готовы ускорить цифровизацию вашей компании?', uz: 'Kompaniyangizni raqamlashtirishni tezlashtirishga tayyormisiz?', en: 'Ready to Accelerate Your Corporate Digitization?' },
ctaDescription: { ru: 'Свяжитесь с техническим экспертом Operonix сегодня. Мы проанализируем ваши требования и предоставим детальное предложение по срокам в течение 24 часов.', uz: 'Bugun Operonix texnik mutaxassisi bilan bog\'laning. Biz sizning talablaringizni tahlil qilamiz va 24 soat ichida batafsil muddatli taklifni taqdim etamiz.', en: 'Get in touch with an Operonix technical expert today. We analyze your requirements and provide a detailed timeline proposal within 24 hours.' },
// Pricing/Calculator translations
calculatorTitle: { ru: 'Калькулятор индивидуального проекта', uz: 'Shaxsiy loyiha kalkulyatori', en: 'Custom Project Calculator' },
calculatorSubtitle: { ru: 'Выберите необходимые модули и укажите количество сотрудников', uz: 'Kerakli modullarni tanlang va xodimlar sonini belgilang', en: 'Select required modules and specify number of employees' },
estimatedPrice: { ru: 'Примерная стоимость проекта', uz: 'Loyihaning taxminiy narxi', en: 'Estimated Project Cost' },
selectModules: { ru: '1. ВЫБЕРИТЕ НЕОБХОДИМЫЕ МОДУЛИ', uz: '1. KERAKLI MODULLARNI TANLANG', en: '1. SELECT REQUIRED MODULES' },
moduleERP: { ru: 'Корпоративная ERP', uz: 'Korporativ ERP', en: 'Corporate ERP' },
moduleCRM: { ru: 'CRM система', uz: 'CRM tizimi', en: 'CRM System' },
moduleHR: { ru: 'HR и Payroll', uz: 'HR va Ish haqi', en: 'HR & Payroll' },
moduleTelegramBot: { ru: 'Telegram бот', uz: 'Telegram bot', en: 'Telegram Bot' },
moduleWebsite: { ru: 'Веб-сайт', uz: 'Veb-sayt', en: 'Website' },
moduleMobileApp: { ru: 'Мобильное приложение', uz: 'Mobil ilova', en: 'Mobile App' },
scaleUsers: { ru: '2. МАСШТАБ ПОЛЬЗОВАТЕЛЕЙ ({count})', uz: '2. FOYDALANUVCHILAR SONI ({count})', en: '2. SCALE USERS ({count})' },
users: { ru: 'пользователей', uz: 'foydalanuvchi', en: 'users' },
usersEnterprise: { ru: 'пользователей (Корпоративный)', uz: 'foydalanuvchi (Korporativ)', en: 'users (Enterprise)' },
slaTitle: { ru: 'Нужен индивидуальный SLA?', uz: 'Shaxsiy SLA kerakmi?', en: 'Need a Custom SLA?' },
slaDescription: { ru: 'Наши архитекторы разработают индивидуальные спецификации, обеспечат высокую доступность и помогут с заключением корпоративных контрактов.', uz: 'Bizning arxitektorlarimiz maxsus spetsifikatsiyalarni ishlab chiqadi, yuqori mavjudlikni ta\'minlaydi va korporativ shartnomalar tuzishda yordam beradi.', en: 'Our architects will develop custom specifications, ensure high availability, and help with enterprise contracts.' },
requestConsultation: { ru: 'ЗАКАЗАТЬ КОНСУЛЬТАЦИЮ АРХИТЕКТОРА', uz: 'ARXITEKTOR MASLAHATIGA BUYURTMA BERISH', en: 'REQUEST ARCHITECT CONSULTATION' },
};
