import { CategoryId } from '../data/categories';

export type LanguageCode = 'az' | 'tr' | 'en' | 'ru';

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  shortLabel: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'az', label: 'Azərbaycan', shortLabel: 'AZ' },
  { code: 'tr', label: 'Türkçe', shortLabel: 'TR' },
  { code: 'en', label: 'English', shortLabel: 'EN' },
  { code: 'ru', label: 'Русский', shortLabel: 'RU' },
];

export interface TranslationBundle {
  heroTaglineLine1: string;
  heroTaglineLine2: string;
  exploreProjects: string;
  footerText: string;
  menuTitle: string;
  menuClose: string;
  menuReviews: string;
  menuReviewsSubtitle: string;
  menuCategoriesHeading: string;
  menuLanguageHeading: string;
  contactHeading: string;
  whatsappContactLabel: string;
  backToMenu: string;
  liveWebsitesLabel: (count: number) => string;
  visitWebsite: string;
  preview: string;
  livePreviewLabel: string;
  desktopLabel: string;
  mobileLabel: string;
  openSite: string;
  closePreview: string;
  vercelLive: string;
  emptyCategoryTitle: (title: string) => string;
  emptyCategoryBody: string;
  viewBarberWebsites: string;
  allCategories: string;
  reviewsTitle: string;
  reviewsSubtitle: string;
  reviewsCount: (count: number) => string;
  writeReviewHeading: string;
  signInToReviewHint: string;
  signInWithGoogle: string;
  signingIn: string;
  signInPopupClosed: string;
  signInPopupBlocked: string;
  signInUnauthorizedDomain: (domain: string) => string;
  signOut: string;
  signedInAs: string;
  yourNameLabel: string;
  yourNamePlaceholder: string;
  profilePreviewLabel: string;
  uploadLogoLabel: string;
  useInitialLabel: string;
  useGooglePhotoLabel: string;
  logoHintText: string;
  logoUploadError: string;
  projectLabel: string;
  projectGeneralOption: string;
  ratingLabel: string;
  commentLabel: string;
  commentPlaceholder: string;
  submitReview: string;
  submittingReview: string;
  reviewSubmittedSuccess: string;
  reviewErrorGeneric: string;
  reviewValidationName: string;
  reviewValidationComment: string;
  noReviewsYet: string;
  loadingReviews: string;
  deleteReview: string;
  categories: Record<
    CategoryId,
    {
      title: string;
      subtitleLine1: string;
      subtitleLine2: string;
      tagline: string;
    }
  >;
  projectCopy: Record<
    string,
    {
      title: string;
      description: string;
      highlights: string[];
    }
  >;
}

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  az: {
    heroTaglineLine1: 'Brendiniz üçün hazırlanmış',
    heroTaglineLine2: 'rəqəmsal təcrübələr.',
    exploreProjects: 'Layihələri Kəşf Et',
    footerText: 'YARAT · DİZAYN ET · İLHAM VER',
    menuTitle: 'Menyu',
    menuClose: 'Bağla',
    menuReviews: 'Müştəri Rəyləri',
    menuReviewsSubtitle: 'Rəy yazın və fikirləri oxuyun',
    menuCategoriesHeading: 'Kateqoriyalar',
    menuLanguageHeading: 'Dil Seçimi',
    contactHeading: 'Əlaqə',
    whatsappContactLabel: 'WhatsApp',
    backToMenu: 'Menyuya Qayıt',
    liveWebsitesLabel: (count) => `0${count} Canlı Sayt`,
    visitWebsite: 'Sayta Keç',
    preview: 'Önizləmə',
    livePreviewLabel: 'Canlı Önizləmə',
    desktopLabel: 'Masaüstü',
    mobileLabel: 'Mobil',
    openSite: 'Saytı Aç',
    closePreview: 'Önizləməni bağla',
    vercelLive: 'Canlı Sayt',
    emptyCategoryTitle: (title) => `${title} Bölməsi`,
    emptyCategoryBody: 'Bu bölmə hazırda boşdur.',
    viewBarberWebsites: 'Bərbər Saytlarına Bax',
    allCategories: 'Bütün Kateqoriyalar',
    reviewsTitle: 'Müştəri Rəyləri',
    reviewsSubtitle:
      'AREF Web Menu və hazırladığımız veb-saytlar haqqında real müştəri fikirləri.',
    reviewsCount: (count) => `${count} Rəy`,
    writeReviewHeading: 'Rəy Yaz',
    signInToReviewHint:
      'Rəy yazmaq üçün Google hesabınızla daxil olun.',
    signInWithGoogle: 'Google ilə Daxil Ol',
    signingIn: 'Giriş edilir...',
    signInPopupClosed: 'Giriş pəncərəsi bağlandı. Yenidən cəhd edin.',
    signInPopupBlocked:
      'Brauzer açılan pəncərəni blokladı. Zəhmət olmasa pop-up icazəsi verin və ya yeni tabda açın.',
    signInUnauthorizedDomain: (domain) =>
      `"${domain}" domeni Firebase Authentication Authorized Domains siyahısında əlavə edilməyib.`,
    signOut: 'Çıxış',
    signedInAs: 'Daxil oldu:',
    yourNameLabel: 'Adınız və ya Brend adı',
    yourNamePlaceholder: 'Məs: Əli Ağayev və ya Öz bərbərim',
    profilePreviewLabel: 'Profil görünüşü',
    uploadLogoLabel: 'Loqo əlavə et',
    useInitialLabel: 'İlk hərf',
    useGooglePhotoLabel: 'Google şəkli',
    logoHintText: 'Loqo yükləməsəniz adınızın ilk hərfi göstəriləcək.',
    logoUploadError: 'Şəkil yüklənə bilmədi. Başqa şəkil seçin.',
    projectLabel: 'Layihə',
    projectGeneralOption: 'Ümumi — AREF Web Menu',
    ratingLabel: 'Qiymətləndirmə',
    commentLabel: 'Rəyiniz',
    commentPlaceholder: 'Təcrübənizi və fikirlərinizi yazın...',
    submitReview: 'Rəyi Göndər',
    submittingReview: 'Göndərilir...',
    reviewSubmittedSuccess: 'Rəyiniz uğurla əlavə edildi.',
    reviewErrorGeneric: 'Rəy göndərilərkən xəta baş verdi.',
    reviewValidationName: 'Ad ən azı 2 simvol olmalıdır.',
    reviewValidationComment: 'Rəy ən azı 3 simvol olmalıdır.',
    noReviewsYet: 'Hələ rəy yazılmayıb. İlk rəyi siz yazın.',
    loadingReviews: 'Rəylər yüklənir...',
    deleteReview: 'Sil',
    categories: {
      barber: {
        title: 'Bərbər',
        subtitleLine1: 'Premium Bərbər',
        subtitleLine2: 'Veb Sayt Dizaynları',
        tagline:
          'Bərbərxanalar üçün hazırlanmış rəqəmsal menyu və müasir veb-sayt nümunələri.',
      },
      sushi: {
        title: 'Suşi',
        subtitleLine1: 'Müasir Suşi',
        subtitleLine2: 'Restoran Saytları',
        tagline:
          'Suşi restoranları üçün hazırlanmış rəqəmsal menyu və müasir veb-sayt nümunələri.',
      },
      restaurant: {
        title: 'Restoran',
        subtitleLine1: 'Zərif Restoran',
        subtitleLine2: 'Veb Saytları',
        tagline:
          'Restoranlar üçün hazırlanmış zərif rəqəmsal menyu və müasir veb-sayt nümunələri.',
      },
      fitness: {
        title: 'Fitnes',
        subtitleLine1: 'Güclü İdman Zalı',
        subtitleLine2: 'Veb Sayt Dizaynları',
        tagline: 'Bu bölmə hazırda boşdur.',
      },
      'internet-club': {
        title: 'İnternet Klub',
        subtitleLine1: 'Müasir İnternet Klub',
        subtitleLine2: 'Veb Sayt Dizaynları',
        tagline: 'Bu bölmə hazırda boşdur.',
      },
    },
    projectCopy: {
      'barber-1': {
        title: 'Bərbər Veb Menyu — Versiya 01',
        description:
          'Xidmət siyahısı, şəffaf qiymətlər və sürətli mobil istifadə üçün hazırlanmış müasir bərbər veb-menyusu.',
        highlights: ['İnteraktiv Menyu', 'Mobil Uyğunluq', 'Sürətli Keçid'],
      },
      'barber-2': {
        title: 'Bərbər Veb Menyu — Versiya 02',
        description:
          'Tünd lüks estetika, zərif tipoqrafiya və müştərilər üçün rahat xidmət təqdimatı ilə bərbər saytı.',
        highlights: ['Lüks Dizayn', 'Xidmət Kateqoriyaları', 'Canlı Struktur'],
      },
      'sushi-1': {
        title: 'Rock & Roll Sushi — Versiya 01',
        description:
          'Xüsusi rollar, kombo setlər və sürətli mobil sifariş axını ilə hazırlanmış müasir suşi veb-menyusu.',
        highlights: ['İnteraktiv Menyu', 'Mobil Uyğunluq', 'Sürətli Sifariş'],
      },
      'sushi-2': {
        title: 'Japonika Sushi — Versiya 02',
        description:
          'Yapon mətbəxi estetikası, səliqəli qiymət təqdimatı və rahat mobil naviqasiyalı suşi restoranı saytı.',
        highlights: ['Yapon Estetikası', 'Set Kateqoriyaları', 'Canlı Struktur'],
      },
      'restaurant-1': {
        title: 'Restoran Veb Menyu — Versiya 01',
        description:
          'Zərif yemək təqdimatı, şəffaf qiymətlər və sürətli mobil istifadə üçün hazırlanmış müasir restoran veb-menyusu.',
        highlights: ['İnteraktiv Menyu', 'Mobil Uyğunluq', 'Zərif Dizayn'],
      },
    },
  },
  tr: {
    heroTaglineLine1: 'Markanız için tasarlanmış',
    heroTaglineLine2: 'dijital deneyimler.',
    exploreProjects: 'Projeleri Keşfet',
    footerText: 'ÜRET · TASARLA · İLHAM VER',
    menuTitle: 'Menü',
    menuClose: 'Kapat',
    menuReviews: 'Müşteri Yorumları',
    menuReviewsSubtitle: 'Yorum yazın ve değerlendirmeleri görün',
    menuCategoriesHeading: 'Kategoriler',
    menuLanguageHeading: 'Dil Seçimi',
    contactHeading: 'İletişim',
    whatsappContactLabel: 'WhatsApp',
    backToMenu: 'Menüye Dön',
    liveWebsitesLabel: (count) => `0${count} Canlı Site`,
    visitWebsite: 'Siteye Git',
    preview: 'Önizleme',
    livePreviewLabel: 'Canlı Önizleme',
    desktopLabel: 'Masaüstü',
    mobileLabel: 'Mobil',
    openSite: 'Siteyi Aç',
    closePreview: 'Önizlemeyi kapat',
    vercelLive: 'Canlı Site',
    emptyCategoryTitle: (title) => `${title} Bölümü`,
    emptyCategoryBody: 'Bu bölüm şimdilik boştur.',
    viewBarberWebsites: 'Berber Sitelerini Gör',
    allCategories: 'Tüm Kategoriler',
    reviewsTitle: 'Müşteri Yorumları',
    reviewsSubtitle:
      'AREF Web Menu ve tasarladığımız web siteleri hakkında gerçek müşteri yorumları.',
    reviewsCount: (count) => `${count} Yorum`,
    writeReviewHeading: 'Yorum Yaz',
    signInToReviewHint:
      'Yorum yazabilmek için Google hesabınızla giriş yapın.',
    signInWithGoogle: 'Google ile Giriş Yap',
    signingIn: 'Giriş yapılıyor...',
    signInPopupClosed: 'Giriş penceresi kapatıldı. Tekrar deneyin.',
    signInPopupBlocked:
      'Tarayıcı açılır pencereyi engelledi. Lütfen açılır pencerelere izin verin.',
    signInUnauthorizedDomain: (domain) =>
      `"${domain}" alan adı Firebase Authentication Authorized Domains listesine eklenmemiş.`,
    signOut: 'Çıkış',
    signedInAs: 'Giriş yapıldı:',
    yourNameLabel: 'Adınız veya Marka adı',
    yourNamePlaceholder: 'Örn: Ali Yılmaz veya Berberim',
    profilePreviewLabel: 'Profil görünümü',
    uploadLogoLabel: 'Logo ekle',
    useInitialLabel: 'İlk harf',
    useGooglePhotoLabel: 'Google fotoğrafı',
    logoHintText: 'Logo yüklemezseniz adınızın ilk harfi görünür.',
    logoUploadError: 'Görsel yüklenemedi. Başka bir görsel deneyin.',
    projectLabel: 'Proje',
    projectGeneralOption: 'Genel — AREF Web Menu',
    ratingLabel: 'Puan',
    commentLabel: 'Yorumunuz',
    commentPlaceholder: 'Deneyiminizi ve düşüncelerinizi paylaşın...',
    submitReview: 'Yorumu Gönder',
    submittingReview: 'Gönderiliyor...',
    reviewSubmittedSuccess: 'Yorumunuz başarıyla eklendi.',
    reviewErrorGeneric: 'Yorum gönderilirken bir hata oluştu.',
    reviewValidationName: 'İsim en az 2 karakter olmalıdır.',
    reviewValidationComment: 'Yorum en az 3 karakter olmalıdır.',
    noReviewsYet: 'Henüz yorum yazılmadı. İlk yorumu siz yazın.',
    loadingReviews: 'Yorumlar yükleniyor...',
    deleteReview: 'Sil',
    categories: {
      barber: {
        title: 'Berber',
        subtitleLine1: 'Premium Berber',
        subtitleLine2: 'Web Site Tasarımları',
        tagline:
          'Berber salonları için hazırlanmış dijital menüler ve modern web sitesi örnekleri.',
      },
      sushi: {
        title: 'Suşi',
        subtitleLine1: 'Modern Suşi',
        subtitleLine2: 'Restoran Siteleri',
        tagline:
          'Suşi restoranları için hazırlanmış dijital menüler ve modern web sitesi örnekleri.',
      },
      restaurant: {
        title: 'Restoran',
        subtitleLine1: 'Şık Restoran',
        subtitleLine2: 'Web Siteleri',
        tagline:
          'Restoranlar için hazırlanmış şık dijital menüler ve modern web sitesi örnekleri.',
      },
      fitness: {
        title: 'Fitness',
        subtitleLine1: 'Güçlü Spor Salonu',
        subtitleLine2: 'Web Site Tasarımları',
        tagline: 'Bu bölüm şimdilik boştur.',
      },
      'internet-club': {
        title: 'İnternet Kulüp',
        subtitleLine1: 'Modern İnternet Kafe',
        subtitleLine2: 'Web Site Tasarımları',
        tagline: 'Bu bölüm şimdilik boştur.',
      },
    },
    projectCopy: {
      'barber-1': {
        title: 'Berber Web Menü — Sürüm 01',
        description:
          'Hizmet listesi, şeffaf fiyatlandırma ve hızlı mobil kullanım için hazırlanmış modern berber web menüsü.',
        highlights: ['İnteraktif Menü', 'Mobil Uyumlu', 'Hızlı Erişim'],
      },
      'barber-2': {
        title: 'Berber Web Menü — Sürüm 02',
        description:
          'Karanlık lüks estetik, rafine tipografi ve müşteriler için akıcı hizmet sunumu sunan berber web sitesi.',
        highlights: ['Lüks Tasarım', 'Hizmet Katmanları', 'Responsive Yapı'],
      },
      'sushi-1': {
        title: 'Rock & Roll Sushi — Sürüm 01',
        description:
          'Özel roller, set menüler ve hızlı mobil sipariş deneyimi için tasarlanmış modern suşi web menüsü.',
        highlights: ['İnteraktif Menü', 'Mobil Uyumlu', 'Hızlı Sipariş'],
      },
      'sushi-2': {
        title: 'Japonika Sushi — Sürüm 02',
        description:
          'Japon mutfağı estetiği, şeffaf fiyat sunumu ve akıcı mobil gezinme deneyimi sunan suşi restoranı sitesi.',
        highlights: ['Japon Estetiği', 'Özel Setler', 'Responsive Yapı'],
      },
      'restaurant-1': {
        title: 'Restoran Web Menü — Sürüm 01',
        description:
          'Seçkin menü kategorileri, şeffaf fiyatlandırma ve akıcı mobil deneyim sunan modern restoran web menüsü.',
        highlights: ['İnteraktif Menü', 'Mobil Uyumlu', 'Şık Tasarım'],
      },
    },
  },
  en: {
    heroTaglineLine1: 'Digital experiences,',
    heroTaglineLine2: 'crafted for your brand.',
    exploreProjects: 'Explore Projects',
    footerText: 'BUILD · DESIGN · INSPIRE',
    menuTitle: 'Menu',
    menuClose: 'Close',
    menuReviews: 'Customer Reviews',
    menuReviewsSubtitle: 'Write a review and read client feedback',
    menuCategoriesHeading: 'Categories',
    menuLanguageHeading: 'Language',
    contactHeading: 'Contact',
    whatsappContactLabel: 'WhatsApp',
    backToMenu: 'Back to Menu',
    liveWebsitesLabel: (count) =>
      count === 1 ? '01 Live Website' : `0${count} Live Websites`,
    visitWebsite: 'Visit Website',
    preview: 'Preview',
    livePreviewLabel: 'Live Preview',
    desktopLabel: 'Desktop',
    mobileLabel: 'Mobile',
    openSite: 'Open Site',
    closePreview: 'Close preview',
    vercelLive: 'Live Website',
    emptyCategoryTitle: (title) => `${title} Section`,
    emptyCategoryBody: 'This section is currently empty.',
    viewBarberWebsites: 'View Barber Websites',
    allCategories: 'All Categories',
    reviewsTitle: 'Customer Reviews',
    reviewsSubtitle:
      'Verified client feedback on AREF Web Menu and our portfolio websites.',
    reviewsCount: (count) => `${count} Reviews`,
    writeReviewHeading: 'Write a Review',
    signInToReviewHint:
      'Sign in with your Google account to post a review.',
    signInWithGoogle: 'Sign in with Google',
    signingIn: 'Signing in...',
    signInPopupClosed: 'Sign-in window was closed. Please try again.',
    signInPopupBlocked:
      'Popup was blocked by your browser. Please allow popups and try again.',
    signInUnauthorizedDomain: (domain) =>
      `Domain "${domain}" is not listed in Firebase Authentication Authorized Domains.`,
    signOut: 'Sign Out',
    signedInAs: 'Signed in as:',
    yourNameLabel: 'Your Name or Brand Name',
    yourNamePlaceholder: 'e.g. Ali Agayev or My Barbershop',
    profilePreviewLabel: 'Profile preview',
    uploadLogoLabel: 'Upload logo',
    useInitialLabel: 'Initial letter',
    useGooglePhotoLabel: 'Google photo',
    logoHintText: 'Without a logo, your first initial is shown.',
    logoUploadError: 'Could not process image. Please try another file.',
    projectLabel: 'Project',
    projectGeneralOption: 'General — AREF Web Menu',
    ratingLabel: 'Rating',
    commentLabel: 'Your Review',
    commentPlaceholder: 'Share your experience and feedback...',
    submitReview: 'Submit Review',
    submittingReview: 'Submitting...',
    reviewSubmittedSuccess: 'Your review has been published.',
    reviewErrorGeneric: 'Could not submit your review. Please try again.',
    reviewValidationName: 'Name must be at least 2 characters.',
    reviewValidationComment: 'Review must be at least 3 characters.',
    noReviewsYet: 'No reviews yet. Be the first to share your thoughts.',
    loadingReviews: 'Loading reviews...',
    deleteReview: 'Delete',
    categories: {
      barber: {
        title: 'Barber',
        subtitleLine1: 'Premium Barber',
        subtitleLine2: 'Website Designs',
        tagline:
          'Bespoke digital menus and dark-luxury barbershop web experiences.',
      },
      sushi: {
        title: 'Sushi',
        subtitleLine1: 'Modern Sushi',
        subtitleLine2: 'Restaurant Sites',
        tagline:
          'Minimalist Japanese dining menus and modern sushi restaurant web experiences.',
      },
      restaurant: {
        title: 'Restaurant',
        subtitleLine1: 'Elegant Restaurant',
        subtitleLine2: 'Websites',
        tagline:
          'Fine-dining digital menus and elegant restaurant web experiences.',
      },
      fitness: {
        title: 'Fitness',
        subtitleLine1: 'Powerful Gym',
        subtitleLine2: 'Website Designs',
        tagline: 'This section is currently empty.',
      },
      'internet-club': {
        title: 'Internet Club',
        subtitleLine1: 'Modern Gaming &',
        subtitleLine2: 'Internet Club Sites',
        tagline: 'This section is currently empty.',
      },
    },
    projectCopy: {
      'barber-1': {
        title: 'Barber Web Menu — Edition 01',
        description:
          'Refined barbershop digital menu featuring signature grooming services, clear pricing, and mobile-first speed.',
        highlights: ['Interactive Service Menu', 'Mobile-First Speed', 'Direct Flow'],
      },
      'barber-2': {
        title: 'Barber Web Menu — Edition 02',
        description:
          'Bold dark-luxury barbershop experience crafted with elevated typography and curated service tiers.',
        highlights: ['Dark Editorial Aesthetic', 'Curated Tiers', 'Responsive Layout'],
      },
      'sushi-1': {
        title: 'Rock & Roll Sushi — Edition 01',
        description:
          'Modern sushi digital menu featuring curated signature rolls, combo sets, and fast mobile browsing.',
        highlights: ['Interactive Roll Menu', 'Mobile-First Speed', 'Quick Order Flow'],
      },
      'sushi-2': {
        title: 'Japonika Sushi — Edition 02',
        description:
          'Refined Japanese sushi restaurant showcase crafted with editorial dish presentation and transparent pricing.',
        highlights: ['Japanese Aesthetic', 'Curated Menu Sets', 'Responsive Layout'],
      },
      'restaurant-1': {
        title: 'Restaurant Web Menu — Edition 01',
        description:
          'Refined restaurant digital menu featuring curated dining courses, clear pricing, and mobile-first speed.',
        highlights: ['Interactive Menu', 'Mobile-First Speed', 'Elegant Design'],
      },
    },
  },
  ru: {
    heroTaglineLine1: 'Цифровые решения,',
    heroTaglineLine2: 'созданные для вашего бренда.',
    exploreProjects: 'Смотреть проекты',
    footerText: 'СОЗДАВАЙ · ПРОЕКТИРУЙ · ВДОХНОВЛЯЙ',
    menuTitle: 'Меню',
    menuClose: 'Закрыть',
    menuReviews: 'Отзывы клиентов',
    menuReviewsSubtitle: 'Напишите отзыв и прочитайте мнения',
    menuCategoriesHeading: 'Категории',
    menuLanguageHeading: 'Язык',
    contactHeading: 'Контакты',
    whatsappContactLabel: 'WhatsApp',
    backToMenu: 'Назад в меню',
    liveWebsitesLabel: (count) =>
      count === 1 ? '01 Сайт онлайн' : `0${count} Сайта онлайн`,
    visitWebsite: 'Открыть сайт',
    preview: 'Предпросмотр',
    livePreviewLabel: 'Предпросмотр',
    desktopLabel: 'Десктоп',
    mobileLabel: 'Мобильный',
    openSite: 'Открыть',
    closePreview: 'Закрыть предпросмотр',
    vercelLive: 'Онлайн',
    emptyCategoryTitle: (title) => `Раздел: ${title}`,
    emptyCategoryBody: 'Этот раздел пока пуст.',
    viewBarberWebsites: 'Сайты для барбершопов',
    allCategories: 'Все категории',
    reviewsTitle: 'Отзывы клиентов',
    reviewsSubtitle:
      'Реальные отзывы клиентов о AREF Web Menu и наших веб-проектах.',
    reviewsCount: (count) => `${count} Отзывов`,
    writeReviewHeading: 'Оставить отзыв',
    signInToReviewHint:
      'Войдите через Google, чтобы оставить отзыв.',
    signInWithGoogle: 'Войти через Google',
    signingIn: 'Вход...',
    signInPopupClosed: 'Окно входа было закрыто. Попробуйте ещё раз.',
    signInPopupBlocked:
      'Браузер заблокировал всплывающее окно. Разрешите всплывающие окна и повторите попытку.',
    signInUnauthorizedDomain: (domain) =>
      `Домен "${domain}" не добавлен в Firebase Authentication Authorized Domains.`,
    signOut: 'Выйти',
    signedInAs: 'Вы вошли как:',
    yourNameLabel: 'Ваше имя или бренд',
    yourNamePlaceholder: 'Напр: Али Агаев или Мой барбершоп',
    profilePreviewLabel: 'Предпросмотр профиля',
    uploadLogoLabel: 'Добавить лого',
    useInitialLabel: 'Первая буква',
    useGooglePhotoLabel: 'Фото Google',
    logoHintText: 'Без логотипа отображается первая буква имени.',
    logoUploadError: 'Не удалось обработать изображение.',
    projectLabel: 'Проект',
    projectGeneralOption: 'Общее — AREF Web Menu',
    ratingLabel: 'Оценка',
    commentLabel: 'Ваш отзыв',
    commentPlaceholder: 'Поделитесь впечатлениями...',
    submitReview: 'Отправить отзыв',
    submittingReview: 'Отправка...',
    reviewSubmittedSuccess: 'Ваш отзыв успешно опубликован.',
    reviewErrorGeneric: 'Не удалось отправить отзыв.',
    reviewValidationName: 'Имя должно содержать минимум 2 символа.',
    reviewValidationComment: 'Отзыв должен содержать минимум 3 символа.',
    noReviewsYet: 'Отзывов пока нет. Будьте первым!',
    loadingReviews: 'Загрузка отзывов...',
    deleteReview: 'Удалить',
    categories: {
      barber: {
        title: 'Барбер',
        subtitleLine1: 'Премиум дизайн',
        subtitleLine2: 'сайтов для барбершопов',
        tagline:
          'Цифровые меню и премиальные веб-сайты для современных барбершопов.',
      },
      sushi: {
        title: 'Суши',
        subtitleLine1: 'Современные сайты',
        subtitleLine2: 'суши-ресторанов',
        tagline:
          'Цифровые меню и современные веб-сайты для суши-ресторанов.',
      },
      restaurant: {
        title: 'Ресторан',
        subtitleLine1: 'Элегантные сайты',
        subtitleLine2: 'для ресторанов',
        tagline:
          'Элегантные цифровые меню и современные веб-сайты для ресторанов.',
      },
      fitness: {
        title: 'Фитнес',
        subtitleLine1: 'Мощные сайты',
        subtitleLine2: 'для фитнес-клубов',
        tagline: 'Этот раздел пока пуст.',
      },
      'internet-club': {
        title: 'Интернет-клуб',
        subtitleLine1: 'Современные сайты',
        subtitleLine2: 'для компьютерных клубов',
        tagline: 'Этот раздел пока пуст.',
      },
    },
    projectCopy: {
      'barber-1': {
        title: 'Barber Web Menu — Версия 01',
        description:
          'Элегантное цифровое меню для барбершопа с перечнем услуг, ценами и быстрой мобильной навигацией.',
        highlights: ['Интерактивное меню', 'Мобильная скорость', 'Удобный поток'],
      },
      'barber-2': {
        title: 'Barber Web Menu — Версия 02',
        description:
          'Тёмный премиальный стиль, выразительная типографика и удобная структура услуг для барбершопа.',
        highlights: ['Тёмный стиль', 'Тарифы услуг', 'Адаптивность'],
      },
      'sushi-1': {
        title: 'Rock & Roll Sushi — Версия 01',
        description:
          'Современное цифровое меню для суши-бара с авторскими роллами, сетами и удобной мобильной навигацией.',
        highlights: ['Интерактивное меню', 'Мобильная скорость', 'Быстрый заказ'],
      },
      'sushi-2': {
        title: 'Japonika Sushi — Версия 02',
        description:
          'Стильный сайт суши-ресторана с элегантной подачей блюд, прозрачными ценами и адаптивной структурой.',
        highlights: ['Японская эстетика', 'Авторские сеты', 'Адаптивность'],
      },
      'restaurant-1': {
        title: 'Restaurant Web Menu — Версия 01',
        description:
          'Элегантное цифровое меню для ресторана с продуманной подачей блюд, прозрачными ценами и мобильной адаптацией.',
        highlights: ['Интерактивное меню', 'Мобильная скорость', 'Элегантный стиль'],
      },
    },
  },
};
