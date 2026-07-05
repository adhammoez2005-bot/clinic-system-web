export const stats = [
  { label: 'أطباء متخصصون', value: '24' },
  { label: 'خدمات متاحة', value: '18' },
  { label: 'حجوزات يومية', value: '47' },
  { label: 'تقييمات 5 نجوم', value: '1.2K' },
];

export const doctors = [
  {
    id: '1',
    name: 'د. أحمد علي',
    specialty: 'أمراض باطنة',
    location: 'القاهرة',
    rating: 4.9,
    experience: '12 سنة خبرة',
    bio: 'خبير في التشخيص والعلاج واتباع أفضل بروتوكولات الرعاية الصحية.',
  },
  {
    id: '2',
    name: 'د. سارة محمد',
    specialty: 'نساء وتوليد',
    location: 'مدينة نصر',
    rating: 4.8,
    experience: '9 سنوات خبرة',
    bio: 'متخصصة في متابعة الحمل والولادة الطبيعية والقيصرية.',
  },
  {
    id: '3',
    name: 'د. كريم هشام',
    specialty: 'أسنان تجميلية',
    location: 'الزمالك',
    rating: 4.7,
    experience: '7 سنوات خبرة',
    bio: 'يقدم حلول تجميلية متقدمة مع تركيز على راحة المريض.',
  },
];

export const services = [
  {
    id: 'general',
    title: 'استشارة طبية عامة',
    description: 'فحص شامل للحصول على خطة علاجية دقيقة ومتابعة مستمرة.',
  },
  {
    id: 'dental',
    title: 'عيادة الأسنان',
    description: 'خدمات تجميلية وعلاجية لجميع أنواع مشاكل الأسنان.',
  },
  {
    id: 'maternity',
    title: 'نساء وولادة',
    description: 'متابعة حمل متكاملة ورعاية ما قبل وبعد الولادة.',
  },
  {
    id: 'dermatology',
    title: 'جلدية وتجميل',
    description: 'علاج مشاكل البشرة والتجميل باستخدام أحدث التقنيات.',
  },
];

export const reviews = [
  {
    id: 'r1',
    name: 'فاطمة محمود',
    message: 'التجربة كانت ممتازة، والطبيب استمع لي بدقة ووضح كل شيء.',
    rating: 5,
  },
  {
    id: 'r2',
    name: 'علي يوسف',
    message: 'الخدمة سريعة والأسعار مناسبة، أوصي بالعيادة بشدة.',
    rating: 5,
  },
  {
    id: 'r3',
    name: 'نجلاء عمر',
    message: 'الموظفون مهذبون والبيئة نظيفة جداً، شكراً للفريق.',
    rating: 4,
  },
];

export const appointments = [
  {
    id: 'a1',
    service: 'استشارة طبيب عام',
    doctor: 'د. أحمد علي',
    date: '25 يوليو 2026',
    time: '3:00 مساءً',
    status: 'مؤكد',
  },
  {
    id: 'a2',
    service: 'جلسة أسنان تجميلية',
    doctor: 'د. كريم هشام',
    date: '30 يوليو 2026',
    time: '11:00 صباحاً',
    status: 'في الانتظار',
  },
];
