export const adminStats = [
  { label: 'الأطباء', value: 24, color: 'from-indigo-500 to-violet-500' },
  { label: 'المرضى', value: 412, color: 'from-emerald-500 to-teal-500' },
  { label: 'الخدمات', value: 18, color: 'from-orange-500 to-amber-500' },
  { label: 'المواعيد', value: 84, color: 'from-sky-500 to-cyan-500' },
];

export const adminDoctors = [
  { name: 'د. أحمد علي', specialty: 'باطنة', status: 'متاح' },
  { name: 'د. سارة محمد', specialty: 'نساء وتوليد', status: 'مشغول' },
  { name: 'د. كريم هشام', specialty: 'أسنان تجميلية', status: 'متاح' },
];

export const adminPatients = [
  { name: 'فاطمة محمود', age: 34, lastVisit: '21 يوليو 2026' },
  { name: 'علي يوسف', age: 47, lastVisit: '19 يوليو 2026' },
  { name: 'نجلاء عمر', age: 28, lastVisit: '17 يوليو 2026' },
];

export const adminServices = [
  { title: 'استشارة عامة', price: '250 جنيه', availability: 'متاحة' },
  { title: 'جلسة أسنان', price: '600 جنيه', availability: 'متاحة' },
  { title: 'متابعة حمل', price: '400 جنيه', availability: 'غير متاحة' },
];

export const adminAppointments = [
  { patient: 'خالد إبراهيم', service: 'استشارة عامة', doctor: 'د. أحمد علي', date: '24 يوليو 2026', status: 'مؤكد' },
  { patient: 'هبة السيد', service: 'جلسة أسنان', doctor: 'د. كريم هشام', date: '25 يوليو 2026', status: 'قيد الانتظار' },
];

export const adminQueue = [
  { name: 'مريم سمير', reason: 'استشارة طبية', position: 1 },
  { name: 'أحمد حسن', reason: 'متابعة دواء', position: 2 },
];

export const adminReviews = [
  { name: 'ليلى مصطفى', message: 'خدمة ممتازة والأسعار جيدة.', rating: 5 },
  { name: 'سليم نادر', message: 'كان الاستقبال رائعاً والطبيب متعاون.', rating: 5 },
];

export const adminMessages = [
  { from: 'محمد سعد', subject: 'استفسار عن مواعيد الأسنان', time: 'الآن' },
  { from: 'نهى سمير', subject: 'طلب إلغاء موعد', time: 'منذ 20 دقيقة' },
];

export const adminSettings = [
  { label: 'تنبيهات البريد الإلكتروني', value: true },
  { label: 'تفعيل استقبال المرضى عبر الإنترنت', value: true },
  { label: 'تحديث تلقائي للأدوار', value: false },
];
