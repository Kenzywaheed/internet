import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'en' | 'ar';

interface Translation {
  // General
  welcome: string;
  dashboard: string;
  students: string;
  requests: string;
  schedules: string;
  announcements: string;
  reports: string;
  messages: string;
  documents: string;
  settings: string;
  save: string;
  cancel: string;
  delete: string;
  edit: string;
  view: string;
  search: string;
  filter: string;
  upload: string;
  download: string;
  preview: string;
  actions: string;
  loading: string;
  noData: string;
  
  // Dashboard
  welcomeBack: string;
  studentAffairs: string;
  totalStudents: string;
  studentsByCountry: string;
  pendingRequests: string;
  approvedRequests: string;
  studentsByFaculty: string;
  recentRegistrations: string;
  
  // Students
  studentsManagement: string;
  addStudent: string;
  searchByIdName: string;
  allCountries: string;
  allFaculties: string;
  moreFilters: string;
  studentId: string;
  fullName: string;
  nationality: string;
  faculty: string;
  level: string;
  status: string;
  viewProfile: string;
  sendMessage: string;
  downloadDocuments: string;
  
  // Requests
  requestsManagement: string;
  allRequestTypes: string;
  requestId: string;
  studentName: string;
  requestType: string;
  submissionDate: string;
  approve: string;
  reject: string;
  requestMoreInfo: string;
  viewDetails: string;
  
  // Announcements
  announcementsManagement: string;
  createAnnouncement: string;
  title: string;
  description: string;
  targetAudience: string;
  priority: string;
  publish: string;
  target: string;
  
  // Settings
  profileSettings: string;
  uploadNewAvatar: string;
  fullNameLabel: string;
  emailAddress: string;
  phoneNumber: string;
  role: string;
  notificationPreferences: string;
  emailNotifications: string;
  emailNotificationsDesc: string;
  smsAlerts: string;
  smsAlertsDesc: string;
  pushNotifications: string;
  pushNotificationsDesc: string;
  language: string;
  systemLanguage: string;
  display: string;
  fontSize: string;
  security: string;
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
  saveAllChanges: string;
  
  // Documents
  documentsManagement: string;
  uploadDocument: string;
  size: string;
  category: string;
  
  // Schedules
  schedulesManagement: string;
  uploadSchedule: string;
  assignToFaculty: string;
  assignToLevel: string;
  publishSchedule: string;
  
  // Reports
  reportsAnalytics: string;
  exportPdf: string;
  exportExcel: string;
  dateRange: string;
  applyFilter: string;
  monthlyRequestsVolume: string;
  
  // Messages
  messagesTitle: string;
  typeMessage: string;
  online: string;
  offline: string;
}

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  translations: Translation;
  isRTL: boolean;
}

const translations: Record<Language, Translation> = {
  en: {
    // General
    welcome: 'Welcome',
    dashboard: 'Dashboard',
    students: 'Students',
    requests: 'Requests',
    schedules: 'Schedules',
    announcements: 'Announcements',
    reports: 'Reports',
    messages: 'Messages',
    documents: 'Documents',
    settings: 'Settings',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    view: 'View',
    search: 'Search',
    filter: 'Filter',
    upload: 'Upload',
    download: 'Download',
    preview: 'Preview',
    actions: 'Actions',
    loading: 'Loading...',
    noData: 'No data available',
    
    // Dashboard
    welcomeBack: 'Welcome back, Advisor',
    studentAffairs: 'Student Affairs – International Office',
    totalStudents: 'Total Students',
    studentsByCountry: 'Students by Country',
    pendingRequests: 'Pending Requests',
    approvedRequests: 'Approved Requests',
    studentsByFaculty: 'Students by Faculty',
    recentRegistrations: 'Recent Registrations',
    
    // Students
    studentsManagement: 'Students Management',
    addStudent: 'Add Student',
    searchByIdName: 'Search by ID, Name, or Email...',
    allCountries: 'All Countries',
    allFaculties: 'All Faculties',
    moreFilters: 'More Filters',
    studentId: 'Student ID',
    fullName: 'Full Name',
    nationality: 'Nationality',
    faculty: 'Faculty',
    level: 'Level',
    status: 'Status',
    viewProfile: 'View Profile',
    sendMessage: 'Send Message',
    downloadDocuments: 'Download Documents',
    
    // Requests
    requestsManagement: 'Requests Management',
    allRequestTypes: 'All Request Types',
    requestId: 'Request ID',
    studentName: 'Student Name',
    requestType: 'Request Type',
    submissionDate: 'Submission Date',
    approve: 'Approve',
    reject: 'Reject',
    requestMoreInfo: 'Request More Info',
    viewDetails: 'View Details',
    
    // Announcements
    announcementsManagement: 'Announcements Management',
    createAnnouncement: 'Create Announcement',
    title: 'Title',
    description: 'Description',
    targetAudience: 'Target Audience',
    priority: 'Priority',
    publish: 'Publish',
    target: 'Target',
    
    // Settings
    profileSettings: 'Profile Settings',
    uploadNewAvatar: 'Upload New Avatar',
    fullNameLabel: 'Full Name',
    emailAddress: 'Email Address',
    phoneNumber: 'Phone Number',
    role: 'Role',
    notificationPreferences: 'Notification Preferences',
    emailNotifications: 'Email Notifications',
    emailNotificationsDesc: 'Receive daily summary emails',
    smsAlerts: 'SMS Alerts',
    smsAlertsDesc: 'Receive SMS for urgent requests',
    pushNotifications: 'Push Notifications',
    pushNotificationsDesc: 'Receive in-app push notifications',
    language: 'Language',
    systemLanguage: 'System Language',
    display: 'Display',
    fontSize: 'Font Size',
    security: 'Security',
    currentPassword: 'Current Password',
    newPassword: 'New Password',
    confirmNewPassword: 'Confirm New Password',
    saveAllChanges: 'Save All Changes',
    
    // Documents
    documentsManagement: 'Documents Management',
    uploadDocument: 'Upload Document',
    size: 'Size',
    category: 'Category',
    
    // Schedules
    schedulesManagement: 'Schedule Management',
    uploadSchedule: 'Upload Schedule',
    assignToFaculty: 'Assign to Faculty',
    assignToLevel: 'Assign to Level',
    publishSchedule: 'Publish Schedule',
    
    // Reports
    reportsAnalytics: 'Reports & Analytics',
    exportPdf: 'Export PDF',
    exportExcel: 'Export Excel',
    dateRange: 'Date Range',
    applyFilter: 'Apply Filter',
    monthlyRequestsVolume: 'Monthly Requests Volume',
    
    // Messages
    messagesTitle: 'Messages',
    typeMessage: 'Type a message...',
    online: 'Online',
    offline: 'Offline',
  },
  ar: {
    // General
    welcome: 'مرحباً',
    dashboard: 'لوحة التحكم',
    students: 'الطلاب',
    requests: 'الطلبات',
    schedules: 'الجداول',
    announcements: 'الإعلانات',
    reports: 'التقارير',
    messages: 'الرسائل',
    documents: 'المستندات',
    settings: 'الإعدادات',
    save: 'حفظ',
    cancel: 'إلغاء',
    delete: 'حذف',
    edit: 'تعديل',
    view: 'عرض',
    search: 'بحث',
    filter: 'تصفية',
    upload: 'رفع',
    download: 'تنزيل',
    preview: 'معاينة',
    actions: 'الإجراءات',
    loading: 'جاري التحميل...',
    noData: 'لا توجد بيانات',
    
    // Dashboard
    welcomeBack: 'مرحباً回来، advisor',
    studentAffairs: 'شؤون الطلاب - المكتب الدولي',
    totalStudents: 'إجمالي الطلاب',
    studentsByCountry: 'الطلاب حسب الدولة',
    pendingRequests: 'الطلبات المعلقة',
    approvedRequests: 'الطلبات المعتمدة',
    studentsByFaculty: 'الطلاب حسب الكلية',
    recentRegistrations: 'التسجيلات الأخيرة',
    
    // Students
    studentsManagement: 'إدارة الطلاب',
    addStudent: 'إضافة طالب',
    searchByIdName: 'البحث بالرقم أو الاسم أو البريد...',
    allCountries: 'جميع الدول',
    allFaculties: 'جميع الكليات',
    moreFilters: 'المزيد من الفلاتر',
    studentId: 'رقم الطالب',
    fullName: 'الاسم الكامل',
    nationality: 'الجنسية',
    faculty: 'الكلية',
    level: 'المستوى',
    status: 'الحالة',
    viewProfile: 'عرض الملف',
    sendMessage: 'إرسال رسالة',
    downloadDocuments: 'تحميل المستندات',
    
    // Requests
    requestsManagement: 'إدارة الطلبات',
    allRequestTypes: 'جميع أنواع الطلبات',
    requestId: 'رقم الطلب',
    studentName: 'اسم الطالب',
    requestType: 'نوع الطلب',
    submissionDate: 'تاريخ التقديم',
    approve: 'موافقة',
    reject: 'رفض',
    requestMoreInfo: 'مزيد من المعلومات',
    viewDetails: 'عرض التفاصيل',
    
    // Announcements
    announcementsManagement: 'إدارة الإعلانات',
    createAnnouncement: 'إنشاء إعلان',
    title: 'العنوان',
    description: 'الوصف',
    targetAudience: 'الفئة المستهدفة',
    priority: 'الأولوية',
    publish: 'نشر',
    target: 'الهدف',
    
    // Settings
    profileSettings: 'إعدادات الملف الشخصي',
    uploadNewAvatar: 'رفع صورة جديدة',
    fullNameLabel: 'الاسم الكامل',
    emailAddress: 'البريد الإلكتروني',
    phoneNumber: 'رقم الهاتف',
    role: 'الدور',
    notificationPreferences: 'تفضيلات الإشعارات',
    emailNotifications: 'إشعارات البريد الإلكتروني',
    emailNotificationsDesc: 'تلقي ملخصات يومية',
    smsAlerts: 'رسائل SMS',
    smsAlertsDesc: 'تلقي رسائل للطلبات العاجلة',
    pushNotifications: 'إشعارات Push',
    pushNotificationsDesc: 'تلقي إشعارات داخل التطبيق',
    language: 'اللغة',
    systemLanguage: 'لغة النظام',
    display: 'العرض',
    fontSize: 'حجم الخط',
    security: 'الأمان',
    currentPassword: 'كلمة المرور الحالية',
    newPassword: 'كلمة المرور الجديدة',
    confirmNewPassword: 'تأكيد كلمة المرور',
    saveAllChanges: 'حفظ جميع التغييرات',
    
    // Documents
    documentsManagement: 'إدارة المستندات',
    uploadDocument: 'رفع مستند',
    size: 'الحجم',
    category: 'الفئة',
    
    // Schedules
    schedulesManagement: 'إدارة الجداول',
    uploadSchedule: 'رفع جدول',
    assignToFaculty: 'تعيين لكلية',
    assignToLevel: 'تعيين لمستوى',
    publishSchedule: 'نشر الجدول',
    
    // Reports
    reportsAnalytics: 'التقارير والتحليلات',
    exportPdf: 'تصدير PDF',
    exportExcel: 'تصدير Excel',
    dateRange: 'نطاق التاريخ',
    applyFilter: 'تطبيق الفلتر',
    monthlyRequestsVolume: 'حجم الطلبات الشهرية',
    
    // Messages
    messagesTitle: 'الرسائل',
    typeMessage: 'اكتب رسالة...',
    online: 'متصل',
    offline: 'غير متصل',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('dashboard-language');
    return (saved as Language) || 'en';
  });

  const isRTL = language === 'ar';

  useEffect(() => {
    localStorage.setItem('dashboard-language', language);
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language, isRTL]);

  return (
    <LanguageContext.Provider value={{ 
      language, 
      setLanguage, 
      translations: translations[language],
      isRTL 
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

