// Configuration - إعدادات قابلة للتعديل
const CONFIG = {
    // ضع رابط اليوتيوب هنا لاحقاً (يُفتح في تبويب جديد)
    DEMO_YOUTUBE_URL: "https://youtu.be/G41Bltyc5sY",
    CHAT_CHANNEL_NAME: 'al_qaed_chat_v1'
};

// قناة التواصل الحي (BroadcastChannel)
const chatChannel = new BroadcastChannel(CONFIG.CHAT_CHANNEL_NAME);

// Translation Dictionary - قاموس الترجمة الشامل
const TRANSLATIONS = {
    ar: {
        // Navigation & Header
        'login': 'تسجيل الدخول',
        'logout': 'تسجيل الخروج',
        'profile': 'الملف الشخصي',
        'settings': 'الإعدادات',
        'admin_panel': 'لوحة التحكم',
        'main_menu': 'القائمة الرئيسية',
        'home': 'الصفحة الرئيسية',
        'pricing': 'الأسعار والباقات',
        'tasks': 'صفحة المهام',
        'projects': 'صفحة المشاريع',
        'team': 'صفحة الفريق',
        'chat': 'صفحة الدردشة',
        'ai_assistant': 'المساعد الذكي',
        'files': 'صفحة الملفات',
        'calendar': 'صفحة التقويم',
        'reports': 'صفحة التقارير',
        'current_lang': 'العربية',

        // Hero Section
        'hero_badge': 'أفضل منصة لإدارة المهام في 2026',
        'hero_title_main': 'إدارة',
        'hero_title_highlight': 'المهام',
        'hero_title_end': 'بذكاء وكفاءة',
        'hero_subtitle': 'Al-Qaed هو الحل الشامل المتكامل لإدارة المهام والمشاريع والتعاون بين الفرق. صمم لوحات المهام، تتبع التقدم، وزِد من إنتاجية فريقك بأكثر من 40%. نظام ذكي مصمم ليلبي احتياجات الشركات الناشئة والمؤسسات المتوسطة والصغرى.',
        'get_started': 'ابدأ مجاناً',
        'watch_demo': 'شاهد العرض التوضيحي',
        'premium_subscribe': 'اشترك في النسخة المميزة',

        // Platform Section
        'platform_subtitle': 'منصة القائد',
        'platform_title': 'ما هي منصة القائد؟',
        'platform_description': 'نظام متكامل يجمع بين أحدث التقنيات وأفضل الممارسات لإدارة الأعمال، مصمم خصيصاً لتحويل تحديات الإدارة إلى فرص نمو ونجاح.',

        // Tasks Page
        'task_management': 'إدارة المهام',
        'smart_tasks_board': 'لوحة المهام الذكية',
        'task_description': 'نظم وادار جميع مهام فريقك في مكان واحد. تتبع التقدم، حدد الأولويات، وارفع من إنتاجية فريقك.',
        'add_new_task': 'إضافة مهمة جديدة',
        'filter_tasks': 'تصفية المهام',
        'advanced_control': 'تحكم متقدم',
        'bulk_complete': 'إكمال جماعي',
        'bulk_delete': 'حذف جماعي',
        'pending': 'قيد الانتظار',
        'in_progress': 'قيد التنفيذ',
        'completed': 'مكتمل',
        'total_tasks': 'إجمالي المهام',
        'completed_tasks': 'مهام مكتملة',
        'add_task': 'إضافة مهمة',

        // Projects Page
        'projects_title': 'إدارة المشاريع المتقدمة',
        'projects_description': 'قم بإدارة جميع مشاريعك في مكان واحد مع أدوات متقدمة للتخطيط والتتبع والإنجاز.',
        'create_new_project': 'إنشاء مشروع جديد',
        'click_to_add_project': 'انقر لإضافة مشروع جديد إلى قائمتك',

        // Team Page
        'team_subtitle': 'فريق العمل',
        'team_title': 'أعضاء المنصة المتميزون',
        'team_description': 'تعرف على فريق العمل والمسؤولين في المنصة، المبدعون الذين يجعلون عملك أكثر سهولة وفعالية.',

        // Chat Page
        'chat_subtitle': 'الدردشة الجماعية',
        'chat_title': 'غرفة الدردشة التفاعلية',
        'chat_description': 'تواصل مع فريقك في الوقت الفعلي، شارك الأفكار، وناقش المشاريع بسهولة وسرعة.',
        'main_chat_room': 'غرفة الدردشة الرئيسية',
        'online_members': 'الأعضاء المتصلون',
        'type_message': 'اكتب رسالتك هنا...',

        // AI Assistant Page
        'ai_subtitle': 'المساعد الذكي',
        'ai_title': 'مساعد القائد الذكي',
        'ai_description': 'اسأل المساعد الذكي عن أي شيء يتعلق بالمنصة أو عملك. يحلل المساعد طلباتك ويقدم حلولاً ذكية.',
        'type_question': 'اكتب سؤالك هنا...',

        // Files Page
        'files_subtitle': 'الملفات',
        'files_title': 'إدارة الملفات الذكية',
        'files_description': 'قم برفع وتحميل وإدارة جميع ملفاتك في مكان واحد. نظام تنظيم متقدم مع إمكانيات بحث ذكية.',
        'upload_new_file': 'رفع ملف جديد',

        // Calendar Page
        'calendar_subtitle': 'التقويم',
        'calendar_title': 'تقويم المهام المتكامل',
        'calendar_description': 'تابع جميع مهامك وأحداثك في تقويم موحد مع إشعارات ذكية وتنبيهات تلقائية.',

        // Reports Page
        'reports_subtitle': 'التقارير',
        'reports_title': 'تقارير الأداء التفصيلية',
        'reports_description': 'احصل على رؤى شاملة حول أداء فريقك ومشاريعك من خلال تقارير ذكية ومفصلة.',

        // Common
        'save': 'حفظ',
        'cancel': 'إلغاء',
        'delete': 'حذف',
        'edit': 'تعديل',
        'close': 'إغلاق',
        'search': 'بحث',
        'upload': 'رفع',
        'download': 'تحميل',
        'send': 'إرسال',
        'now': 'الآن'
    },
    en: {
        // Navigation & Header
        'login': 'Login',
        'logout': 'Logout',
        'profile': 'Profile',
        'settings': 'Settings',
        'admin_panel': 'Admin Panel',
        'main_menu': 'Main Menu',
        'home': 'Home',
        'pricing': 'Pricing & Plans',
        'tasks': 'Tasks',
        'projects': 'Projects',
        'team': 'Team',
        'chat': 'Chat',
        'ai_assistant': 'AI Assistant',
        'files': 'Files',
        'calendar': 'Calendar',
        'reports': 'Reports',
        'current_lang': 'English',

        // Hero Section
        'hero_badge': 'Best Task Management Platform in 2026',
        'hero_title_main': 'Manage',
        'hero_title_highlight': 'Tasks',
        'hero_title_end': 'Smartly and Efficiently',
        'hero_subtitle': 'Al-Qaed is the comprehensive solution for task and project management and team collaboration. Design task boards, track progress, and increase your team productivity by more than 40%. A smart system designed to meet the needs of startups and small to medium enterprises.',
        'get_started': 'Get Started Free',
        'watch_demo': 'Watch Demo',
        'premium_subscribe': 'Subscribe to Premium',

        // Platform Section
        'platform_subtitle': 'Al-Qaed Platform',
        'platform_title': 'What is Al-Qaed Platform?',
        'platform_description': 'An integrated system that combines the latest technologies and best practices for business management, specifically designed to transform management challenges into growth and success opportunities.',

        // Tasks Page
        'task_management': 'Task Management',
        'smart_tasks_board': 'Smart Tasks Board',
        'task_description': 'Organize and manage all your team tasks in one place. Track progress, set priorities, and boost your team productivity.',
        'add_new_task': 'Add New Task',
        'filter_tasks': 'Filter Tasks',
        'advanced_control': 'Advanced Control',
        'bulk_complete': 'Bulk Complete',
        'bulk_delete': 'Bulk Delete',
        'pending': 'Pending',
        'in_progress': 'In Progress',
        'completed': 'Completed',
        'total_tasks': 'Total Tasks',
        'completed_tasks': 'Completed Tasks',
        'add_task': 'Add Task',

        // Projects Page
        'projects_title': 'Advanced Project Management',
        'projects_description': 'Manage all your projects in one place with advanced tools for planning, tracking, and completion.',
        'create_new_project': 'Create New Project',
        'click_to_add_project': 'Click to add a new project to your list',

        // Team Page
        'team_subtitle': 'Team',
        'team_title': 'Distinguished Platform Members',
        'team_description': 'Meet the team and administrators on the platform, the creators who make your work easier and more effective.',

        // Chat Page
        'chat_subtitle': 'Group Chat',
        'chat_title': 'Interactive Chat Room',
        'chat_description': 'Communicate with your team in real-time, share ideas, and discuss projects easily and quickly.',
        'main_chat_room': 'Main Chat Room',
        'online_members': 'Online Members',
        'type_message': 'Type your message here...',

        // AI Assistant Page
        'ai_subtitle': 'AI Assistant',
        'ai_title': 'Al-Qaed Smart Assistant',
        'ai_description': 'Ask the smart assistant anything related to the platform or your work. The assistant analyzes your requests and provides smart solutions.',
        'type_question': 'Type your question here...',

        // Files Page
        'files_subtitle': 'Files',
        'files_title': 'Smart File Management',
        'files_description': 'Upload, download, and manage all your files in one place. Advanced organization system with smart search capabilities.',
        'upload_new_file': 'Upload New File',

        // Calendar Page
        'calendar_subtitle': 'Calendar',
        'calendar_title': 'Integrated Tasks Calendar',
        'calendar_description': 'Track all your tasks and events in a unified calendar with smart notifications and automatic alerts.',

        // Reports Page
        'reports_subtitle': 'Reports',
        'reports_title': 'Detailed Performance Reports',
        'reports_description': 'Get comprehensive insights into your team and project performance through smart and detailed reports.',

        // Common
        'save': 'Save',
        'cancel': 'Cancel',
        'delete': 'Delete',
        'edit': 'Edit',
        'close': 'Close',
        'search': 'Search',
        'upload': 'Upload',
        'download': 'Download',
        'send': 'Send',
        'now': 'Now'
    }
};

// Helper function to get translation
function t(key) {
    const lang = AppState.currentLanguage || 'ar';
    return TRANSLATIONS[lang][key] || key;
}


// Application State - حالة التطبيق
const AppState = {
    currentUser: null,
    isLoggedIn: false,
    isAdmin: false,
    isManager: false,
    currentPage: 'home',
    tasksView: 'kanban',
    currentLanguage: 'ar', // Default language is Arabic

    // Pricing & Subscription
    subscription: {
        planId: null,
        billingCycle: 'monthly',
        paymentMethod: 'card',
        status: 'none'
    },
    plans: [],
    pricingInitialized: false,

    tasks: [],
    projects: [],
    users: [
        {
            id: 1,
            name: 'أنس الدرمكي',
            email: 'Anas@alqaed.com',
            role: 'general-manager',
            position: 'يقود الرؤية ويصنع النجاح',
            avatar: 'A',
            password: 'admin123',
            tasksCompleted: 45,
            efficiency: 98,
            isOnline: true
        },
        {
            id: 2,
            name: 'رشاد الكريمي',
            email: 'Rashad@alqaed.com',
            role: 'product-head',
            position: 'عقل تقني برؤية إبداعية',
            avatar: 'R',
            password: 'admin456',
            tasksCompleted: 38,
            efficiency: 95,
            isOnline: true
        },
        {
            id: 3,
            name: 'بيان السيابي',
            email: 'Bayan@alqaed.com',
            role: 'sales-head',
            position: 'بناء العلاقات وتحقيق النتائج',
            avatar: 'B',
            password: 'supervisor123',
            tasksCompleted: 52,
            efficiency: 96,
            isOnline: true
        },
        {
            id: 4,
            name: 'دعاء العلوي',
            email: 'Duaa@alqaed.com',
            role: 'marketing-head',
            position: 'قيادة الرؤية التسويقية',
            avatar: 'D',
            password: 'supervisor456',
            tasksCompleted: 41,
            efficiency: 94,
            isOnline: true
        },
        {
            id: 5,
            name: 'يوسف محمود',
            email: 'Yousef@alqaed.com',
            role: 'developer',
            position: 'مطور ويب',
            avatar: 'ي',
            password: 'employee123',
            tasksCompleted: 67,
            efficiency: 97,
            isOnline: true
        },
        {
            id: 6,
            name: 'ليلى حسن',
            email: 'Layla@alqaed.com',
            role: 'designer',
            position: 'مصمم واجهات',
            avatar: 'ل',
            password: 'employee456',
            tasksCompleted: 58,
            efficiency: 92,
            isOnline: true
        }
    ],
    teamMembers: [],
    files: [
        {
            id: 1,
            name: 'خطة العمل السنوية',
            description: 'خطة العمل للعام 2026 مع الأهداف والتوقعات',
            size: '2.5 MB',
            date: '2024-11-20',
            type: 'pdf',
            category: 'projects',
            uploadedBy: 'أنس الدرمكي'
        },
        {
            id: 2,
            name: 'تصميم واجهة المستخدم',
            description: 'تصميمات واجهة المستخدم النهائية',
            size: '5.2 MB',
            date: '2024-11-25',
            type: 'figma',
            category: 'tasks',
            uploadedBy: 'رشاد الكريمي'
        },
        {
            id: 3,
            name: 'تقرير الأداء الشهري',
            description: 'تقرير أداء الفريق للشهر الماضي',
            size: '1.8 MB',
            date: '2024-11-28',
            type: 'excel',
            category: 'reports',
            uploadedBy: 'محمد العماني'
        },
        {
            id: 4,
            name: 'مواصفات المشروع',
            description: 'المواصفات الفنية لمشروع النظام الجديد',
            size: '3.7 MB',
            date: '2024-11-15',
            type: 'word',
            category: 'documents',
            uploadedBy: 'سارة أحمد'
        }
    ],
    chatMessages: [
        {
            id: 1,
            sender: 'مساعد القائد',
            avatar: 'ق',
            content: 'مرحباً بالجميع في غرفة الدردشة! يمكنكم التواصل هنا في أي وقت.',
            time: '10:30 ص',
            senderId: 0,
            type: 'system'
        }
    ],
    aiChatMessages: [
        {
            sender: 'ai',
            content: 'مرحباً! أنا مساعد القائد الذكي. كيف يمكنني مساعدتك اليوم؟ يمكنني الإجابة على أسئلتك حول المنصة، مساعدتك في إدارة المهام، تقديم نصائح لزيادة الإنتاجية، وأكثر من ذلك.',
            time: new Date().toLocaleTimeString('ar-SA')
        }
    ],
    aiResponses: [
        "يمكنني مساعدتك في إدارة المهام والمشاريع. ما الذي تحتاجه؟",
        "أهلاً! كيف يمكنني مساعدتك اليوم؟",
        "هذا سؤال جيد. دعني أفكر في الإجابة المناسبة.",
        "أنا هنا لمساعدتك في أي استفسار حول المنصة.",
        "يمكنك إضافة مهام جديدة من خلال صفحة المهام.",
        "المديرون يمكنهم إضافة وتعديل المهام.",
        "يمكنك رفع الملفات من خلال صفحة الملفات.",
        "التقويم مرتبط بجميع المهام والمواعيد.",
        "التقارير تعرض إحصائيات مفصلة عن الأداء.",
        "فريق العمل يتكون من 6 أعضاء بإدارات مختلفة.",
        "لإنشاء مشروع جديد، اضغط على زر إنشاء مشروع في صفحة المشاريع.",
        "يمكنك تصدير التقارير بتنسيق PDF أو Excel.",
        "النظام يدعم العمل على جميع الأجهزة والأنظمة.",
        "يمكنك تعيين مهام فرعية لكل مهمة رئيسية.",
        "نظام الإشعارات يبقيك على اطلاع بكل التحديثات."
    ],
    taskFilters: {
        status: 'all',
        priority: 'all',
        dueDate: 'all',
        assignee: 'all'
    },
    currentCalendar: null,
    selectedTasks: [], // For bulk operations
    unreadMessages: 0 // For chat badge
};

// DOM Elements - عناصر DOM
const elements = {
    // Header
    header: document.getElementById('header'),
    userSection: document.getElementById('userSection'),
    loginBtn: document.getElementById('loginBtn'),
    logoutBtn: document.getElementById('logoutBtn'),
    adminPanelBtn: document.getElementById('adminPanelBtn'),
    themeToggle: document.getElementById('themeToggle'),
    languageToggle: document.getElementById('languageToggle'),
    sidebarTrigger: document.getElementById('sidebarTrigger'),
    sidebarClose: document.getElementById('sidebarClose'),
    userProfileDropdown: document.getElementById('userProfileDropdown'),
    userTrigger: document.getElementById('userTrigger'),
    userDropdownMenu: document.getElementById('userDropdownMenu'),
    headerUserAvatar: document.getElementById('headerUserAvatar'),
    headerUserName: document.getElementById('headerUserName'),
    headerUserRole: document.getElementById('headerUserRole'),
    menuUserName: document.getElementById('menuUserName'),
    menuUserEmail: document.getElementById('menuUserEmail'),
    openProfileBtn: document.getElementById('openProfileBtn'),
    openSettingsBtn: document.getElementById('openSettingsBtn'),

    // Chat Floating Button
    chatFloatBtn: document.getElementById('chatFloatBtn'),
    chatBadge: document.getElementById('chatBadge'),

    // Role Notification
    roleNotification: document.getElementById('roleNotification'),

    // Sidebar
    sidebar: document.getElementById('sidebar'),
    sidebarLinks: document.querySelectorAll('.sidebar-link'),

    // Main Content
    mainContent: document.getElementById('mainContent'),
    pages: {
        home: document.getElementById('homePage'),
        tasks: document.getElementById('tasksPage'),
        projects: document.getElementById('projectsPage'),
        team: document.getElementById('teamPage'),
        chat: document.getElementById('chatPage'),
        ai: document.getElementById('aiPage'),
        files: document.getElementById('filesPage'),
        calendar: document.getElementById('calendarPage'),
        reports: document.getElementById('reportsPage'),
        pricing: document.getElementById('pricingPage')
    },

    // Admin Panel
    adminPanel: document.getElementById('adminPanel'),
    adminClose: document.getElementById('adminClose'),
    usersList: document.getElementById('usersList'),
    selectUser: document.getElementById('selectUser'),
    selectRole: document.getElementById('selectRole'),
    updateRoleBtn: document.getElementById('updateRoleBtn'),
    saveSettingsBtn: document.getElementById('saveSettingsBtn'),

    // Modals
    loginModal: document.getElementById('loginModal'),
    registerModal: document.getElementById('registerModal'),
    addTaskModal: document.getElementById('addTaskModal'),
    editTaskModal: document.getElementById('editTaskModal'),
    taskDetailsModal: document.getElementById('taskDetailsModal'),
    createProjectModal: document.getElementById('createProjectModal'),
    uploadFileModal: document.getElementById('uploadFileModal'),
    profileModal: document.getElementById('profileModal'),
    settingsModal: document.getElementById('settingsModal'),
    modalCloses: document.querySelectorAll('.modal-close'),

    // Forms
    loginForm: document.getElementById('loginForm'),
    registerForm: document.getElementById('registerForm'),
    taskForm: document.getElementById('taskForm'),
    editTaskForm: document.getElementById('editTaskForm'),
    createProjectForm: document.getElementById('createProjectForm'),
    uploadFileForm: document.getElementById('uploadFileForm'),
    aiChatForm: document.getElementById('aiChatForm'),
    teamChatForm: document.getElementById('teamChatForm'),
    profileForm: document.getElementById('profileForm'),

    // Buttons
    getStartedBtn: document.getElementById('getStartedBtn'),
    watchDemoBtn: document.getElementById('watchDemoBtn'),
    premiumBtn: document.getElementById('premiumBtn'),
    addNewTaskBtn: document.getElementById('addNewTaskBtn'),
    filterTasksBtn: document.getElementById('filterTasksBtn'),
    advancedControlsBtn: document.getElementById('advancedControlsBtn'),
    uploadFileBtn: document.getElementById('uploadFileBtn'),
    addSubtaskBtn: document.getElementById('addSubtaskBtn'),
    editAddSubtaskBtn: document.getElementById('editAddSubtaskBtn'),
    showRegister: document.getElementById('showRegister'),
    showLogin: document.getElementById('showLogin'),
    deleteTaskBtn: document.getElementById('deleteTaskBtn'),
    createProjectCard: document.getElementById('createProjectCard'),
    googleLoginBtn: document.getElementById('googleLoginBtn'),
    githubLoginBtn: document.getElementById('githubLoginBtn'),
    facebookLoginBtn: document.getElementById('facebookLoginBtn'),
    profileImageInput: document.getElementById('profileImageInput'),
    profileAvatarImg: document.getElementById('profileAvatarImg'),
    profileName: document.getElementById('profileName'),
    profileRole: document.getElementById('profileRole'),
    editProfileName: document.getElementById('editProfileName'),
    editProfileEmail: document.getElementById('editProfileEmail'),
    editProfilePosition: document.getElementById('editProfilePosition'),
    editProfilePhone: document.getElementById('editProfilePhone'),
    editProfileBio: document.getElementById('editProfileBio'),

    // Report Filter Buttons
    dailyReportBtn: document.getElementById('dailyReportBtn'),
    weeklyReportBtn: document.getElementById('weeklyReportBtn'),
    monthlyReportBtn: document.getElementById('monthlyReportBtn'),

    // Task Management Elements
    taskManagementPanel: document.getElementById('taskManagementPanel'),
    bulkCompleteBtn: document.getElementById('bulkCompleteBtn'),
    bulkDeleteBtn: document.getElementById('bulkDeleteBtn'),
    exportTasksBtn: document.getElementById('exportTasksBtn'),
    importTasksBtn: document.getElementById('importTasksBtn'),
    bulkTaskSelect: document.getElementById('bulkTaskSelect'),
    bulkActionSelect: document.getElementById('bulkActionSelect'),
    executeBulkAction: document.getElementById('executeBulkAction'),

    // Task Elements
    kanbanBoard: document.getElementById('kanbanBoard'),
    subtasksContainer: document.getElementById('subtasksContainer'),
    editSubtasksContainer: document.getElementById('editSubtasksContainer'),
    editSubtaskInput: document.getElementById('editSubtaskInput'),
    addTodoTask: document.getElementById('addTodoTask'),
    addInProgressTask: document.getElementById('addInProgressTask'),
    addDoneTask: document.getElementById('addDoneTask'),

    // Task Filters
    taskFilters: document.getElementById('taskFilters'),
    filterStatus: document.getElementById('filterStatus'),
    filterPriority: document.getElementById('filterPriority'),
    filterDueDate: document.getElementById('filterDueDate'),
    filterAssignee: document.getElementById('filterAssignee'),
    applyFiltersBtn: document.getElementById('applyFiltersBtn'),
    clearFiltersBtn: document.getElementById('clearFiltersBtn'),

    // Chat Elements
    teamChatMessages: document.getElementById('teamChatMessages'),
    teamChatInput: document.getElementById('teamChatInput'),
    chatUsersList: document.getElementById('chatUsersList'),

    // AI Chat Elements
    aiChatMessages: document.getElementById('aiChatMessages'),
    aiChatInput: document.getElementById('aiChatInput'),

    // Files Elements
    filesGrid: document.getElementById('filesGrid'),

    // Projects Elements
    projectsGrid: document.getElementById('projectsGrid'),
    projectDetailsSection: document.getElementById('projectDetailsSection'),

    // Team Elements
    teamGrid: document.getElementById('teamGrid'),

    // Calendar Elements
    calendarEl: document.getElementById('calendar'),

    // Stats Elements
    totalTasks: document.getElementById('totalTasks'),
    completedTasks: document.getElementById('completedTasks'),
    inProgressTasks: document.getElementById('inProgressTasks'),
    pendingTasks: document.getElementById('pendingTasks'),
    overdueTasks: document.getElementById('overdueTasks'),
    completionRate: document.getElementById('completionRate'),
    teamProductivity: document.getElementById('teamProductivity'),
    avgCompletionTime: document.getElementById('avgCompletionTime'),
    liveIndicator: document.getElementById('liveIndicator'),

    // Task Details Elements
    taskDetailsTitle: document.getElementById('taskDetailsTitle'),
    taskDetailsInfo: document.getElementById('taskDetailsInfo'),
    taskDetailsDescription: document.getElementById('taskDetailsDescription'),
    taskProgressPercentage: document.getElementById('taskProgressPercentage'),
    taskProgressBar: document.getElementById('taskProgressBar'),
    completedSubtasksCount: document.getElementById('completedSubtasksCount'),
    totalSubtasksCount: document.getElementById('totalSubtasksCount'),
    subtasksSummary: document.getElementById('subtasksSummary'),
    subtaskDetailsList: document.getElementById('subtaskDetailsList'),
    subtaskDetailsContainer: document.getElementById('subtaskDetailsContainer'),
    taskDetailsAttachments: document.getElementById('taskDetailsAttachments'),
    taskAttachmentsList: document.getElementById('taskAttachmentsList'),

    // Pricing Elements
    billingToggle: document.getElementById('billingToggle'),
    plansGrid: document.getElementById('plansGrid'),
    planDetailsCard: document.getElementById('planDetailsCard'),
    planDetailsBody: document.getElementById('planDetailsBody'),
    selectedPlanTag: document.getElementById('selectedPlanTag'),
    checkoutSubtitle: document.getElementById('checkoutSubtitle'),
    checkoutSteps: document.getElementById('checkoutSteps'),
    checkoutPanels: document.getElementById('checkoutPanels'),
    checkoutSummary: document.getElementById('checkoutSummary'),
    continueToPaymentBtn: document.getElementById('continueToPaymentBtn'),
    paymentMethods: document.getElementById('paymentMethods'),
    checkoutForm: document.getElementById('checkoutForm'),
    backToPlanBtn: document.getElementById('backToPlanBtn'),
    continueToReviewBtn: document.getElementById('continueToReviewBtn'),
    backToPaymentBtn: document.getElementById('backToPaymentBtn'),
    reviewCard: document.getElementById('reviewCard'),
    termsCheckbox: document.getElementById('termsCheckbox'),
    confirmCheckoutBtn: document.getElementById('confirmCheckoutBtn'),
    goToTasksAfterCheckoutBtn: document.getElementById('goToTasksAfterCheckoutBtn'),
    comparisonTableBody: document.getElementById('comparisonTableBody'),
    cmpBasicHead: document.getElementById('cmpBasicHead'),
    cmpProHead: document.getElementById('cmpProHead'),
    cmpEnterpriseHead: document.getElementById('cmpEnterpriseHead'),

    // Notifications
    notificationContainer: document.getElementById('notificationContainer')
};

// Utility Functions - دوال مساعدة

/* عرض إشعار للمستخدم بتصميم فاخر */

/**
 * مزامنة صور الشعار في الهيدر والفوتر من مصدر واحد
 */
function syncBrandLogos() {
    const src = document.body.getAttribute('data-brand-logo-src') || '';
    if (!src) return;
    document.querySelectorAll('.brand-logo-img').forEach(img => {
        // لا نعدل إذا كان المستخدم غيّر src يدوياً لاحقاً
        if (!img.getAttribute('src') || img.getAttribute('src') !== src) {
            img.setAttribute('src', src);
        }
    });
}

/**
 * التحكم بالقائمة الجانبية بشكل موحد (فتح/إغلاق) مع خلفية
 */
function openSidebar() {
    elements.sidebar.classList.add('active');
    elements.sidebarTrigger.classList.add('active');
    if (elements.sidebarBackdrop) elements.sidebarBackdrop.classList.add('active');
    document.body.classList.add('sidebar-open');
}

function closeSidebar() {
    elements.sidebar.classList.remove('active');
    elements.sidebarTrigger.classList.remove('active');
    if (elements.sidebarBackdrop) elements.sidebarBackdrop.classList.remove('active');
    document.body.classList.remove('sidebar-open');
}

function toggleSidebar() {
    if (elements.sidebar.classList.contains('active')) {
        closeSidebar();
    } else {
        openSidebar();
    }
}

/**
 * تبديل اللغة بين العربية والإنجليزية
 */
/**
 * تبديل اللغة بين العربية والإنجليزية
 */
function switchLanguage() {
    // Toggle between Arabic and English
    const newLang = AppState.currentLanguage === 'ar' ? 'en' : 'ar';
    AppState.currentLanguage = newLang;

    // Save to localStorage
    localStorage.setItem('appLanguage', newLang);

    // Update HTML attributes
    const htmlElement = document.documentElement;
    htmlElement.setAttribute('lang', newLang);
    htmlElement.setAttribute('dir', newLang === 'ar' ? 'rtl' : 'ltr');

    // Reload page to apply all changes correctly (locales, direction, etc.)
    location.reload();
}

/**
 * تطبيق الترجمات على جميع العناصر والمحتوى
 */
function applyTranslations() {
    // Translate all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translation = t(key);

        // Update text content or placeholder based on element type
        if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
            if (element.placeholder) {
                element.placeholder = translation;
            }
        } else {
            // Preserve icons if they exist
            const icon = element.querySelector('i');
            if (icon) {
                // Clone icon to preserve it
                const iconClone = icon.cloneNode(true);
                element.innerHTML = '';
                element.appendChild(iconClone);
                element.appendChild(document.createTextNode(' ' + translation));
            } else {
                element.textContent = translation;
            }
        }
    });

    // Translate specific sections that might need custom handling
    // Hero Section
    const heroBadge = document.querySelector('.hero-badge span');
    if (heroBadge) heroBadge.textContent = t('hero_badge');

    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const gradientText = heroTitle.querySelector('.gradient-text');
        if (gradientText) {
            heroTitle.innerHTML = `${t('hero_title_main')} <span class="gradient-text">${t('hero_title_highlight')}</span> ${t('hero_title_end')}`;
        }
    }

    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) heroSubtitle.textContent = t('hero_subtitle');

    // Platform Section
    const platformSubtitle = document.querySelector('#homePage .section-subtitle');
    if (platformSubtitle) platformSubtitle.textContent = t('platform_subtitle');
    const platformTitle = document.querySelector('#homePage .section-title');
    if (platformTitle) platformTitle.textContent = t('platform_title');
    const platformDesc = document.querySelector('#homePage .section-description');
    if (platformDesc) platformDesc.textContent = t('platform_description');

    // Page headers (Titles and Descriptions)
    translatePageHeader('tasksPage', 'task_management', 'smart_tasks_board', 'task_description');
    translatePageHeader('projectsPage', 'projects', 'projects_title', 'projects_description');
    translatePageHeader('teamPage', 'team', 'team_title', 'team_description');
    translatePageHeader('chatPage', 'chat', 'chat_title', 'chat_description');
    translatePageHeader('aiPage', 'ai_assistant', 'ai_title', 'ai_description');
    translatePageHeader('filesPage', 'files', 'files_title', 'files_description');
    translatePageHeader('calendarPage', 'calendar', 'calendar_title', 'calendar_description');
    translatePageHeader('reportsPage', 'reports', 'reports_title', 'reports_description');
}

/**
 * مساعد لترجمة عناوين الصفحات ووصفها
 */
function translatePageHeader(pageId, subtitleKey, titleKey, descKey) {
    const page = document.getElementById(pageId);
    if (!page) return;

    const subtitle = page.querySelector('.page-subtitle');
    if (subtitle) subtitle.textContent = t(subtitleKey);

    const title = page.querySelector('.page-title');
    if (title) title.textContent = t(titleKey);

    const description = page.querySelector('.page-description');
    if (description) description.textContent = t(descKey);
}

/**
 * تحديث عرض صفحة المهام (لوحة/قائمة)
 */
function setTasksView(view) {
    AppState.tasksView = view;

    // تحديث أزرار التبديل
    if (elements.tasksViewToggle) {
        elements.tasksViewToggle.querySelectorAll('.view-toggle-btn').forEach(btn => {
            const isActive = btn.getAttribute('data-view') === view;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });
    }

    if (elements.kanbanBoard) {
        elements.kanbanBoard.style.display = view === 'kanban' ? 'grid' : 'none';
    }
    if (elements.tasksListView) {
        elements.tasksListView.style.display = view === 'list' ? 'block' : 'none';
    }
}

/**
 * بناء عرض القائمة لجميع المهام
 */
function renderTasksList(tasks) {
    if (!elements.tasksList) return;

    const query = (elements.tasksSearchInput?.value || '').trim().toLowerCase();
    const filtered = query
        ? tasks.filter(t => {
            const hay = `${t.title} ${t.description} ${t.assignee}`.toLowerCase();
            return hay.includes(query);
        })
        : tasks;

    elements.tasksList.innerHTML = '';

    if (filtered.length === 0) {
        elements.tasksList.innerHTML = `
                    <div class="empty-state" style="padding: 1.5rem 1rem;">
                        <div class="empty-icon"><i class="fas fa-search"></i></div>
                        <h4>لا توجد نتائج</h4>
                        <p>جرّب كلمات بحث مختلفة أو امسح البحث.</p>
                    </div>
                `;
        return;
    }

    filtered.forEach(task => {
        const dueDate = new Date(task.dueDate).toLocaleDateString('ar-SA');
        const completedSubtasks = task.subtasks?.filter(st => st.completed).length || 0;
        const totalSubtasks = task.subtasks?.length || 0;

        const item = document.createElement('div');
        item.className = 'task-list-item';
        item.setAttribute('data-task-id', task.id);

        const priorityLabel = task.priority === 'high' ? 'عالية' : task.priority === 'medium' ? 'متوسطة' : 'منخفضة';
        const statusLabel = task.status === 'completed' ? 'مكتمل' : task.status === 'in-progress' ? 'قيد التنفيذ' : 'قيد الانتظار';

        item.innerHTML = `
                    <div class="task-list-header">
                        <div>
                            <div class="task-list-title">${task.title}</div>
                            <div class="task-list-meta">
                                <span class="chip"><i class="fas fa-user-tag"></i>${task.assignee}</span>
                                <span class="chip"><i class="fas fa-calendar"></i>${dueDate}</span>
                                <span class="chip"><i class="fas fa-flag"></i>${priorityLabel}</span>
                                <span class="chip"><i class="fas fa-stream"></i>${statusLabel}</span>
                                <span class="chip"><i class="fas fa-tasks"></i>${completedSubtasks}/${totalSubtasks}</span>
                            </div>
                        </div>
                        <div class="task-list-actions">
                            <button class="mini-btn" type="button" data-action="details">
                                <i class="fas fa-eye"></i>
                                التفاصيل
                            </button>
                        </div>
                    </div>
                    <div class="task-list-description">${task.description}</div>
                    <div class="task-list-subtasks">
                        ${totalSubtasks > 0 ? task.subtasks.map(st => {
            const isDone = !!st.completed;
            return `
                                <div class="task-list-subtask">
                                    <label class="subtask-toggle ${isDone ? 'is-completed' : ''}">
                                        <input type="checkbox" ${isDone ? 'checked' : ''} data-subtask-id="${st.id}">
                                        <span class="subtask-label">${st.text}</span>
                                    </label>
                                </div>
                            `;
        }).join('') : '<p class="muted">لا توجد مهام فرعية.</p>'}
                    </div>
                `;

        // تفاصيل
        item.querySelector('[data-action="details"]')?.addEventListener('click', (e) => {
            e.stopPropagation();
            showTaskDetails(task.id);
        });

        // إكمال مهمة فرعية
        item.querySelectorAll('input[type="checkbox"][data-subtask-id]').forEach(input => {
            input.addEventListener('change', (e) => {
                const subtaskId = parseInt(input.getAttribute('data-subtask-id'));
                const subtask = task.subtasks.find(st => st.id === subtaskId);
                if (!subtask) return;
                subtask.completed = input.checked;

                const wrapper = input.closest('.subtask-toggle');
                if (wrapper) wrapper.classList.toggle('is-completed', input.checked);

                updateTaskProgress(task);
                // تحديث العرضين
                displayTasks();
                showNotification('تم تحديث المهمة الفرعية', 'success', 2000);
            });
        });

        elements.tasksList.appendChild(item);
    });
}

/**
 * تهيئة صفحة الأسعار (مرة واحدة) + رسم الباقات
 */
function initPricingPage() {
    if (AppState.pricingInitialized) {
        // تحديث سريع عند العودة للصفحة
        renderPricingUI();
        return;
    }

    // 3 خطط واضحة كما هو مطلوب: Basic / Pro / Enterprise
    AppState.plans = [
        {
            id: 'basic',
            name: 'Basic',
            tagline: 'للأفراد والبدايات — تجربة أنيقة بدون تعقيد',
            recommended: false,
            priceMonthly: 0,
            priceYearly: 0,
            features: [
                'لوحة مهام أساسية',
                'حتى 3 مشاريع',
                'حتى 2 مستخدم',
                'تقويم للمهام',
                'دعم عبر البريد (أساسي)'
            ]
        },
        {
            id: 'pro',
            name: 'Pro',
            tagline: 'للفِرق — أداء أسرع، تقارير أعمق، تجربة فاخرة',
            recommended: true,
            priceMonthly: 9,
            priceYearly: 86,
            features: [
                'كل مزايا Basic',
                'حتى 25 مشروع',
                'حتى 15 مستخدم',
                'تقارير متقدمة',
                'صلاحيات وأدوار مرنة',
                'دعم أولوية'
            ]
        },
        {
            id: 'enterprise',
            name: 'Enterprise',
            tagline: 'للمؤسسات — تخصيص كامل، أمان، وSLA',
            recommended: false,
            priceMonthly: 49,
            priceYearly: 470,
            features: [
                'كل مزايا Pro',
                'مشاريع ومستخدمين غير محدودين',
                'SLA ومراقبة متقدمة',
                'تكاملات مؤسسية (SSO/SCIM لاحقاً)',
                'مدير حساب مخصص',
                'تجهيز وربط مخصص'
            ]
        }
    ];

    // إعداد دورة الفوترة
    if (elements.billingToggle) {
        elements.billingToggle.querySelectorAll('.billing-option').forEach(btn => {
            btn.addEventListener('click', () => {
                const cycle = btn.getAttribute('data-cycle');
                setBillingCycle(cycle);
            });
        });
    }

    // طرق الدفع
    if (elements.paymentMethods) {
        elements.paymentMethods.querySelectorAll('.payment-method').forEach(btn => {
            btn.addEventListener('click', () => {
                const method = btn.getAttribute('data-method');
                setPaymentMethod(method);
            });
        });
    }

    // أزرار التنقل
    elements.continueToPaymentBtn?.addEventListener('click', () => {
        if (!AppState.subscription.planId) return;
        goToCheckoutStep(2);
    });

    elements.backToPlanBtn?.addEventListener('click', () => {
        goToCheckoutStep(1);
    });

    elements.backToPaymentBtn?.addEventListener('click', () => {
        goToCheckoutStep(2);
    });

    elements.goToTasksAfterCheckoutBtn?.addEventListener('click', () => {
        switchPage('tasks');
    });

    // معالجة نموذج الدفع
    elements.checkoutForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!AppState.subscription.planId) {
            showNotification('اختر باقة أولاً', 'error');
            return;
        }

        // التحقق حسب طريقة الدفع
        const method = AppState.subscription.paymentMethod;
        if (method === 'paypal') {
            showNotification('PayPal placeholder: أضف الرابط لاحقاً', 'info', 3000);
        }

        renderReview();
        goToCheckoutStep(3);
    });

    elements.confirmCheckoutBtn?.addEventListener('click', () => {
        if (!elements.termsCheckbox?.checked) {
            showNotification('يرجى الموافقة على الشروط والأحكام', 'error');
            return;
        }

        // محاكاة عملية الدفع
        elements.confirmCheckoutBtn.disabled = true;
        elements.confirmCheckoutBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جارٍ التأكيد...';

        setTimeout(() => {
            AppState.subscription.status = 'active';
            showNotification('تم تفعيل اشتراكك بنجاح (محاكاة)', 'success', 3000);
            elements.confirmCheckoutBtn.disabled = false;
            elements.confirmCheckoutBtn.innerHTML = 'تأكيد الاشتراك <i class="fas fa-lock"></i>';
            goToCheckoutStep(4);
        }, 1200);
    });

    // رسم الصفحة
    AppState.pricingInitialized = true;
    renderPricingUI();
}

function setBillingCycle(cycle) {
    AppState.subscription.billingCycle = cycle === 'yearly' ? 'yearly' : 'monthly';
    if (elements.billingToggle) {
        elements.billingToggle.querySelectorAll('.billing-option').forEach(btn => {
            const isActive = btn.getAttribute('data-cycle') === AppState.subscription.billingCycle;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });
    }
    renderPricingUI();
}

function setPaymentMethod(method) {
    AppState.subscription.paymentMethod = method;
    if (elements.paymentMethods) {
        elements.paymentMethods.querySelectorAll('.payment-method').forEach(btn => {
            const isActive = btn.getAttribute('data-method') === method;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });
    }
    // تبديل لوحات الدفع
    document.querySelectorAll('.payment-panel').forEach(panel => {
        panel.style.display = panel.getAttribute('data-method') == method ? 'block' : 'none';
    });

    // ضبط required حسب الطريقة
    const cardFields = ['cardNumber', 'cardExpiry', 'cardCvv'];
    cardFields.forEach(name => {
        const el = elements.checkoutForm?.querySelector(`[name="${name}"]`);
        if (el) el.required = method === 'card';
    });

    const bankFields = ['bankName', 'bankRef'];
    bankFields.forEach(name => {
        const el = elements.checkoutForm?.querySelector(`[name="${name}"]`);
        if (el) el.required = method === 'bank';
    });
}

function getSelectedPlan() {
    return AppState.plans.find(p => p.id === AppState.subscription.planId) || null;
}

function formatPrice(value) {
    // يمكنك تغيير العملة لاحقاً
    const currency = 'OMR';
    if (value === 0) return `0 ${currency}`;
    return `${value} ${currency}`;
}

function renderPricingUI() {
    renderPlans();
    renderComparisonTable();
    renderPlanDetails();
    renderCheckoutSummary();
}

function renderPlans() {
    if (!elements.plansGrid) return;
    elements.plansGrid.innerHTML = '';

    AppState.plans.forEach(plan => {
        const cycle = AppState.subscription.billingCycle;
        const price = cycle === 'yearly' ? plan.priceYearly : plan.priceMonthly;
        const periodLabel = cycle === 'yearly' ? 'سنوياً' : 'شهرياً';

        const card = document.createElement('div');
        card.className = `plan-card ${plan.recommended ? 'recommended' : ''}`;
        if (plan.recommended) {
            const ribbon = document.createElement('div');
            ribbon.className = 'plan-ribbon';
            ribbon.textContent = 'مُوصى بها';
            card.appendChild(ribbon);
        }

        card.innerHTML += `
                    <div class="plan-name">${plan.name}</div>
                    <div class="plan-tagline">${plan.tagline}</div>
                    <div class="plan-price">
                        <span class="amount">${price === 0 ? 'مجاني' : price}</span>
                        <span class="period">/${periodLabel}</span>
                    </div>
                    <div class="plan-features">
                        ${plan.features.slice(0, 4).map(f => `<div class="plan-feature"><i class="fas fa-check"></i><span>${f}</span></div>`).join('')}
                    </div>
                    <div class="plan-actions">
                        <button type="button" class="btn ${plan.id === AppState.subscription.planId ? 'btn-success' : 'btn-primary'}" data-plan-id="${plan.id}">
                            <i class="fas fa-check"></i>
                            ${plan.id === AppState.subscription.planId ? 'تم الاختيار' : 'اختر الباقة'}
                        </button>
                        <button type="button" class="btn btn-outline" data-action="details" data-plan-id="${plan.id}">
                            <i class="fas fa-info-circle"></i>
                            عرض التفاصيل
                        </button>
                    </div>
                `;

        // اختر الباقة
        card.querySelector('[data-plan-id]')?.addEventListener('click', (e) => {
            const id = e.currentTarget.getAttribute('data-plan-id');
            selectPlan(id);
        });

        // تفاصيل
        card.querySelector('[data-action="details"]')?.addEventListener('click', (e) => {
            const id = e.currentTarget.getAttribute('data-plan-id');
            selectPlan(id);
            // مرّر المستخدم إلى تفاصيل الباقة
            elements.planDetailsCard?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });

        elements.plansGrid.appendChild(card);
    });
}

function renderComparisonTable() {
    if (!elements.comparisonTableBody) return;

    const cycle = AppState.subscription.billingCycle;
    const periodLabel = cycle === 'yearly' ? 'سنوياً' : 'شهرياً';

    // ترويسات الباقات مع السعر
    const basic = AppState.plans.find(p => p.id === 'basic');
    const pro = AppState.plans.find(p => p.id === 'pro');
    const enterprise = AppState.plans.find(p => p.id === 'enterprise');
    if (elements.cmpBasicHead && basic) {
        const price = cycle === 'yearly' ? basic.priceYearly : basic.priceMonthly;
        elements.cmpBasicHead.innerHTML = `<span class="comparison-plan-head"><span class="name">Basic</span><span class="price">${price === 0 ? 'مجاني' : formatPrice(price)} / ${periodLabel}</span></span>`;
    }
    if (elements.cmpProHead && pro) {
        const price = cycle === 'yearly' ? pro.priceYearly : pro.priceMonthly;
        elements.cmpProHead.innerHTML = `<span class="comparison-plan-head"><span class="name">Pro</span><span class="price">${price === 0 ? 'مجاني' : formatPrice(price)} / ${periodLabel}</span></span>`;
    }
    if (elements.cmpEnterpriseHead && enterprise) {
        const price = cycle === 'yearly' ? enterprise.priceYearly : enterprise.priceMonthly;
        elements.cmpEnterpriseHead.innerHTML = `<span class="comparison-plan-head"><span class="name">Enterprise</span><span class="price">${price === 0 ? 'مجاني' : formatPrice(price)} / ${periodLabel}</span></span>`;
    }

    // صفوف المقارنة (قابلة للتوسعة بسهولة)
    const rows = [
        { feature: 'عدد المشاريع', basic: 'حتى 3', pro: 'حتى 25', enterprise: 'غير محدود' },
        { feature: 'عدد المستخدمين', basic: 'حتى 2', pro: 'حتى 15', enterprise: 'غير محدود' },
        { feature: 'لوحة كانبان + عرض قائمة', basic: true, pro: true, enterprise: true },
        { feature: 'مهام فرعية وتقدم', basic: true, pro: true, enterprise: true },
        { feature: 'تقارير متقدمة', basic: false, pro: true, enterprise: true },
        { feature: 'صلاحيات وأدوار', basic: false, pro: true, enterprise: true },
        { feature: 'تخصيص مؤسسي (SSO/SCIM لاحقاً)', basic: false, pro: false, enterprise: true },
        { feature: 'SLA + مدير حساب', basic: false, pro: false, enterprise: true }
    ];

    const renderCell = (value) => {
        if (value === true) {
            return `<span class="comparison-pill ok"><i class="fas fa-check"></i>متاح</span>`;
        }
        if (value === false) {
            return `<span class="comparison-pill no"><i class="fas fa-times"></i>غير متاح</span>`;
        }
        return `<span class="comparison-pill ok"><i class="fas fa-check"></i>${value}</span>`;
    };

    elements.comparisonTableBody.innerHTML = rows.map(r => `
                <tr>
                    <td class="feature-col">${r.feature}</td>
                    <td>${renderCell(r.basic)}</td>
                    <td>${renderCell(r.pro)}</td>
                    <td>${renderCell(r.enterprise)}</td>
                </tr>
            `).join('');
}

function selectPlan(planId) {
    AppState.subscription.planId = planId;
    renderPricingUI();
    // تفعيل زر المتابعة
    if (elements.continueToPaymentBtn) {
        elements.continueToPaymentBtn.disabled = false;
    }
    // اعد المستخدم للخطوة الأولى
    goToCheckoutStep(1);
}

function renderPlanDetails() {
    if (!elements.planDetailsBody || !elements.selectedPlanTag) return;
    const plan = getSelectedPlan();

    if (!plan) {
        elements.selectedPlanTag.textContent = 'اختر باقة للبدء';
        elements.planDetailsBody.innerHTML = `
                    <div class="empty-state">
                        <div class="empty-icon"><i class="fas fa-hand-pointer"></i></div>
                        <h4>ابدأ باختيار باقة</h4>
                        <p>اختر إحدى الباقات بالأعلى لعرض التفاصيل ثم أكمل خطوات الدفع.</p>
                    </div>
                `;
        return;
    }

    const cycle = AppState.subscription.billingCycle;
    const price = cycle === 'yearly' ? plan.priceYearly : plan.priceMonthly;
    const periodLabel = cycle === 'yearly' ? 'سنوياً' : 'شهرياً';

    elements.selectedPlanTag.textContent = `${plan.name} • ${periodLabel}`;

    elements.planDetailsBody.innerHTML = `
                <div class="plan-details-title">${plan.name}</div>
                <div class="muted">${plan.tagline}</div>
                <div class="plan-details-meta">
                    <span class="pill"><i class="fas fa-wallet"></i>السعر: ${price === 0 ? 'مجاني' : formatPrice(price)} / ${periodLabel}</span>
                    <span class="pill"><i class="fas fa-shield-alt"></i>مستوى: ${plan.recommended ? 'مُوصى بها' : 'احترافي'}</span>
                    <span class="pill"><i class="fas fa-clock"></i>تفعيل فوري (محاكاة)</span>
                </div>
                <div class="plan-details-features">
                    ${plan.features.map(f => `<div class="plan-feature"><i class="fas fa-check"></i><span>${f}</span></div>`).join('')}
                </div>
                <div style="margin-top: 1.25rem; display:flex; gap:0.75rem; flex-wrap:wrap;">
                    <button type="button" class="btn btn-primary" onclick="document.getElementById('continueToPaymentBtn')?.click()">
                        <i class="fas fa-arrow-left"></i>
                        متابعة للدفع
                    </button>
                    <button type="button" class="btn btn-outline" onclick="window.scrollTo({ top: 0, behavior: 'smooth' })">
                        <i class="fas fa-arrow-up"></i>
                        العودة لأعلى
                    </button>
                </div>
            `;
}

function renderCheckoutSummary() {
    if (!elements.checkoutSummary) return;
    const plan = getSelectedPlan();
    const cycle = AppState.subscription.billingCycle;
    if (!plan) {
        elements.checkoutSummary.innerHTML = '<p class="muted">اختر باقة لعرض ملخص الطلب هنا.</p>';
        elements.continueToPaymentBtn && (elements.continueToPaymentBtn.disabled = true);
        return;
    }
    const price = cycle === 'yearly' ? plan.priceYearly : plan.priceMonthly;
    const periodLabel = cycle === 'yearly' ? 'سنوياً' : 'شهرياً';
    elements.checkoutSummary.innerHTML = `
                <div class="review-row"><span>الباقة</span><span class="review-total">${plan.name}</span></div>
                <div class="review-row"><span>الدورة</span><span class="review-total">${periodLabel}</span></div>
                <div class="review-row"><span>السعر</span><span class="review-total">${price === 0 ? 'مجاني' : formatPrice(price)}</span></div>
            `;
    if (elements.continueToPaymentBtn) {
        elements.continueToPaymentBtn.disabled = false;
    }
}

function renderReview() {
    if (!elements.reviewCard) return;
    const plan = getSelectedPlan();
    if (!plan) return;
    const cycle = AppState.subscription.billingCycle;
    const price = cycle === 'yearly' ? plan.priceYearly : plan.priceMonthly;
    const periodLabel = cycle === 'yearly' ? 'سنوياً' : 'شهرياً';
    const methodLabel = AppState.subscription.paymentMethod === 'card' ? 'بطاقة' : AppState.subscription.paymentMethod === 'paypal' ? 'PayPal' : 'تحويل بنكي';

    elements.reviewCard.innerHTML = `
                <div class="review-row"><span>الباقة</span><span class="review-total">${plan.name}</span></div>
                <div class="review-row"><span>الدورة</span><span class="review-total">${periodLabel}</span></div>
                <div class="review-row"><span>طريقة الدفع</span><span class="review-total">${methodLabel}</span></div>
                <div class="review-row"><span>الضريبة</span><span class="review-total">0</span></div>
                <div class="review-row"><span>الإجمالي</span><span class="review-total">${price === 0 ? 'مجاني' : formatPrice(price)}</span></div>
            `;
}

function goToCheckoutStep(step) {
    // تفعيل الخطوات
    if (elements.checkoutSteps) {
        elements.checkoutSteps.querySelectorAll('.checkout-step').forEach(s => {
            const isActive = parseInt(s.getAttribute('data-step')) === step;
            s.classList.toggle('active', isActive);
        });
    }

    // تفعيل اللوحات
    if (elements.checkoutPanels) {
        elements.checkoutPanels.querySelectorAll('.checkout-panel').forEach(p => {
            const isActive = parseInt(p.getAttribute('data-step')) === step;
            p.classList.toggle('active', isActive);
        });
    }

    // على خطوة الدفع: ثبّت لوحة الدفع حسب طريقة الدفع
    if (step == 2) {
        setPaymentMethod(AppState.subscription.paymentMethod || 'card');
    }
}


/**
 * فتح نافذة منبثقة
 */
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.classList.add('modal-open');
    }
}

/**
 * إغلاق نافذة منبثقة
 */
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.classList.remove('modal-open');
    }
}

/**
 * تبديل بين الصفحات
 */
function switchPage(pageId) {
    // إخفاء جميع الصفحات
    Object.values(elements.pages).forEach(page => {
        page.style.display = 'none';
    });

    // إظهار الصفحة المطلوبة
    if (elements.pages[pageId]) {
        elements.pages[pageId].style.display = 'block';
    }

    // تحديث الروابط النشطة
    elements.sidebarLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageId) {
            link.classList.add('active');
        }
    });

    // تحديث حالة الصفحة الحالية
    AppState.currentPage = pageId;

    // إغلاق القائمة الجانبية على الجوال
    if (window.innerWidth <= 1024) {
        closeSidebar();
    }

    // إذا كانت صفحة التقويم، تهيئتها
    if (pageId === 'calendar') {
        setTimeout(initCalendar, 100);
    }

    // إذا كانت صفحة الأسعار، تهيئتها
    if (pageId === 'pricing') {
        initPricingPage();
    }

    // إذا كانت صفحة التقارير، رسم المخططات
    if (pageId === 'reports') {
        setTimeout(initCharts, 100);
        updateReportStats();
        animateReportStats();
    }

    // إذا كانت صفحة المهام، تحميل المهام
    if (pageId === 'tasks') {
        loadTasks();
        updateTaskManagementPanel();
        setTasksView(AppState.tasksView || 'kanban');
        renderTasksList(filterTasks(AppState.tasks));
    }

    // إذا كانت صفحة المشاريع، تحميل المشاريع
    if (pageId === 'projects') {
        loadProjects();
    }

    // إذا كانت صفحة الفريق، تحديث الفريق
    if (pageId === 'team') {
        updateTeamMembers();
    }

    // إذا كانت صفحة الملفات، تحميل الملفات
    if (pageId === 'files') {
        loadFiles();
    }

    // إذا كانت صفحة الدردشة، تحميل الدردشة
    if (pageId === 'chat') {
        loadChat();
        updateChatBadge(0); // Reset badge when visiting chat page
    }

    // إذا كانت صفحة المساعد الذكي، تحميل المحادثة
    if (pageId === 'ai') {
        loadAIChat();
    }
}

/**
 * تحديث واجهة المستخدم بناءً على حالة الدخول
 */
function updateUI() {
    if (AppState.isLoggedIn && AppState.currentUser) {
        const user = AppState.currentUser;

        // حالة تسجيل الدخول
        elements.loginBtn.style.display = 'none';
        if (elements.userProfileDropdown) elements.userProfileDropdown.style.display = 'flex';

        // تحديث معلومات الهيدر
        if (elements.headerUserName) elements.headerUserName.textContent = user.name;
        if (elements.headerUserRole) elements.headerUserRole.textContent = getRoleName(user.role);
        if (elements.headerUserAvatar) {
            if (user.avatarUrl) {
                elements.headerUserAvatar.innerHTML = `<img src="${user.avatarUrl}" style="width:100%; height:100%; border-radius:50%; object-fit:cover;">`;
            } else {
                elements.headerUserAvatar.textContent = user.avatar ? user.avatar.charAt(0).toUpperCase() : user.name.charAt(0).toUpperCase();
                elements.headerUserAvatar.style.background = 'var(--gradient-primary)';
            }
        }

        // تحديث المنيو المنسدلة
        if (elements.menuUserName) elements.menuUserName.textContent = user.name;
        if (elements.menuUserEmail) elements.menuUserEmail.textContent = user.email;

        // تحديث حالة الاتصال في القائمة
        loadOnlineUsers();

        // تحديث حالة الاتصال للمستخدم الحالي
        user.isOnline = true;

        // عرض زر لوحة التحكم للمسؤولين والمشرفين
        const isAdminOrManager = ['general-manager', 'product-head', 'sales-head', 'marketing-head'].includes(user.role);
        elements.adminPanelBtn.style.display = isAdminOrManager ? 'flex' : 'none';
        elements.addNewTaskBtn.style.display = isAdminOrManager ? 'flex' : 'none';
        elements.addTodoTask.style.display = isAdminOrManager ? 'flex' : 'none';
        elements.addInProgressTask.style.display = isAdminOrManager ? 'flex' : 'none';
        elements.addDoneTask.style.display = isAdminOrManager ? 'flex' : 'none';
        elements.createProjectCard.style.display = isAdminOrManager ? 'flex' : 'none';
        elements.advancedControlsBtn.style.display = isAdminOrManager ? 'flex' : 'none';
        elements.taskManagementPanel.style.display = isAdminOrManager ? 'block' : 'none';

        // عرض زر الدردشة العائم
        elements.chatFloatBtn.style.display = 'flex';

        // عرض إشعار الدور
        elements.roleNotification.textContent = getRoleName(user.role);
        elements.roleNotification.classList.add('show');

        // إخفاء الإشعار بعد 5 ثواني
        setTimeout(() => {
            elements.roleNotification.classList.remove('show');
        }, 5000);

        // تحميل البيانات
        loadInitialData();

    } else {
        // حالة تسجيل الخروج
        elements.loginBtn.style.display = 'flex';
        if (elements.userProfileDropdown) elements.userProfileDropdown.style.display = 'none';
        elements.adminPanelBtn.style.display = 'none';
        elements.addNewTaskBtn.style.display = 'none';
        elements.addTodoTask.style.display = 'none';
        elements.addInProgressTask.style.display = 'none';
        elements.addDoneTask.style.display = 'none';
        elements.createProjectCard.style.display = 'none';
        elements.advancedControlsBtn.style.display = 'none';
        elements.taskManagementPanel.style.display = 'none';
        elements.chatFloatBtn.style.display = 'none';

        // تحديث حالة الاتصال للمستخدم الحالي
        if (AppState.currentUser) {
            AppState.currentUser.isOnline = false;
        }

        // إغلاق لوحة المشرف إذا كانت مفتوحة
        elements.adminPanel.classList.remove('active');

        // إخفاء جميع الصفحات وإظهار صفحة الدخول
        switchPage('home');
    }
}

/**
 * الحصول على اسم الدور بالعربية
 */
function getRoleName(role) {
    const roles = {
        'general-manager': 'مدير عام',
        'product-head': 'مدير تطوير',
        'sales-head': 'رئيس مبيعات',
        'marketing-head': 'رئيس تسويق',
        'developer': 'مطور',
        'designer': 'مصمم',
        'member': 'عضو الفريق'
    };
    return roles[role] || 'عضو';
}

/**
 * تحديث عدد الرسائل غير المقروءة في زر الدردشة
 */
function updateChatBadge(count) {
    AppState.unreadMessages = count;
    if (count > 0) {
        elements.chatBadge.textContent = count;
        elements.chatBadge.style.display = 'flex';
    } else {
        elements.chatBadge.style.display = 'none';
    }
}

/**
 * تحميل البيانات الأولية
 */
function loadInitialData() {
    // تحميل المهام
    loadTasks();

    // تحميل المشاريع
    loadProjects();

    // تحميل الملفات
    loadFiles();

    // تحميل أعضاء الفريق
    loadTeamMembers();

    // تحديث الإحصائيات
    updateStats();
    updateReportStats();

    // تهيئة التقويم
    initCalendar();

    // تهيئة المخططات
    initCharts();

    // تحميل الدردشة
    loadChat();

    // تحميل الدردشة مع الذكاء الاصطناعي
    loadAIChat();

    // تحديث قائمة المنسدلة للمسؤولين
    populateAssigneeDropdowns();
}

/**
 * تعبئة قوائم المسؤولين بأسماء المستخدمين الكاملة
 */
function populateAssigneeDropdowns() {
    const dropdowns = [
        document.getElementById('taskAssignee'),
        document.getElementById('editTaskAssignee'),
        document.getElementById('filterAssignee')
    ];

    dropdowns.forEach(dropdown => {
        if (!dropdown) return;

        // حفظ القيمة الحالية
        const currentValue = dropdown.value;

        // مسح الخيارات الحالية (باستثناء أول خيار إذا كان "الكل")
        const hasAllOption = dropdown.id === 'filterAssignee';
        dropdown.innerHTML = hasAllOption ? '<option value="all">الكل</option>' : '';

        if (dropdown.id !== 'filterAssignee') {
            dropdown.innerHTML += '<option value="me">نفسي</option>';
        }

        // إضافة المستخدمين
        AppState.users.forEach(user => {
            const option = document.createElement('option');
            option.value = user.name;
            option.textContent = user.name;
            dropdown.appendChild(option);
        });

        // إضافة الفرق كخيارات إضافية
        const teams = ['فريق التطوير', 'فريق التصميم', 'فريق التسويق', 'فريق الجودة'];
        teams.forEach(team => {
            const option = document.createElement('option');
            option.value = team;
            option.textContent = team;
            dropdown.appendChild(option);
        });

        // استعادة القيمة إذا كانت موجودة
        if (currentValue) dropdown.value = currentValue;
    });
}

/**
 * تحميل الدردشة الجماعية
 */
function loadChat() {
    // مسح المحتوى الحالي
    elements.teamChatMessages.innerHTML = '';

    // عرض الرسائل
    AppState.chatMessages.forEach(message => {
        addChatMessage(message);
    });

    // تحميل قائمة المستخدمين المتصلين
    loadOnlineUsers();

    // التمرير لأسفل لعرض أحدث الرسائل
    setTimeout(() => {
        elements.teamChatMessages.scrollTop = elements.teamChatMessages.scrollHeight;
    }, 100);
}

/**
         * إضافة رسالة جديدة للدردشة بتصميم فاخر
         */
function addChatMessage(message) {
    const messageElement = document.createElement('div');

    // تحديد إذا كانت الرسالة من المستخدم الحالي
    // Support both object check and implicit 'me' type
    const isCurrentUser = (AppState.currentUser && message.senderId === AppState.currentUser.id) ||
        (message.type === 'me') ||
        (message.senderId === (AppState.currentUser?.id || 999));

    // Check if it's a system message
    if (message.type === 'system') {
        messageElement.className = 'chat-message system-message';
        messageElement.style.textAlign = 'center';
        messageElement.style.width = '100%';
        messageElement.style.justifyContent = 'center';
        messageElement.style.opacity = '0.7';
        messageElement.style.fontSize = '0.85rem';
        messageElement.style.margin = '1rem 0';
        messageElement.innerHTML = `<span>${message.content}</span>`;
    } else {
        messageElement.className = `chat-message ${isCurrentUser ? 'me' : 'other'}`;

        // Avatar logic
        let avatarHTML = '';
        if (!isCurrentUser) {
            const initial = message.avatar || (message.sender ? message.sender.charAt(0) : '?');
            avatarHTML = `<div class="chat-avatar">${initial}</div>`;
        }

        messageElement.innerHTML = `
                    ${!isCurrentUser ? avatarHTML : ''}
                    <div class="chat-message-content">
                        <div class="chat-message-text" style="word-break: break-word;">${message.content}</div>
                        <div class="chat-message-info">
                            ${!isCurrentUser ? `<span class="sender-name" style="font-weight:bold">${message.sender}</span> • ` : ''}
                            <span class="message-time">${message.time}</span>
                            ${isCurrentUser ? '<i class="fas fa-check-double" style="font-size: 0.6rem; margin-right: 4px;"></i>' : ''}
                        </div>
                    </div>
                `;
    }

    elements.teamChatMessages.appendChild(messageElement);

    // التمرير لأسفل لعرض الرسالة الجديدة
    setTimeout(() => {
        elements.teamChatMessages.scrollTop = elements.teamChatMessages.scrollHeight;
    }, 50);

    // تحديث العداد إذا لم تكن في صفحة الدردشة
    if (AppState.currentPage !== 'chat' && !isCurrentUser) {
        // If updateChatBadge is not defined, ignore or define it logic here
        if (typeof updateChatBadge === 'function') updateChatBadge((AppState.unreadMessages || 0) + 1);
    }
}

function saveChatToLocalStorage(msg) {
    try {
        const history = JSON.parse(localStorage.getItem('alqaed_chat_history') || '[]');
        // Limit to last 50 messages
        if (history.length > 50) history.shift();
        history.push(msg);
        localStorage.setItem('alqaed_chat_history', JSON.stringify(history));
    } catch (e) {
        console.error('Storage error', e);
    }
}

function loadChatHistory() {
    try {
        const history = JSON.parse(localStorage.getItem('alqaed_chat_history') || '[]');
        if (history.length > 0) {
            // Merge with existing but avoid duplicates
            history.forEach(msg => {
                if (!AppState.chatMessages.find(m => m.id === msg.id)) {
                    AppState.chatMessages.push(msg);
                    addChatMessage(msg);
                }
            });
        }
    } catch (e) { console.error(e); }
}

/*حفظ جلسة المستخدم - Save user session */

function saveUserSession() {
    try {
        if (AppState.currentUser && AppState.isLoggedIn) {
            const sessionData = {
                user: AppState.currentUser,
                isLoggedIn: AppState.isLoggedIn,
                isAdmin: AppState.isAdmin,
                isManager: AppState.isManager,
                timestamp: Date.now()
            };
            localStorage.setItem('alqaed_user_session', JSON.stringify(sessionData));
        }
    } catch (e) {
        console.error('Error saving session:', e);
    }
}

/**
 * تحميل جلسة المستخدم - Load user session
 */
function loadUserSession() {
    try {
        const sessionData = localStorage.getItem('alqaed_user_session');
        if (sessionData) {
            const session = JSON.parse(sessionData);
            // Check if session is less than 7 days old
            const sevenDays = 7 * 24 * 60 * 60 * 1000;
            if (Date.now() - session.timestamp < sevenDays) {
                AppState.currentUser = session.user;
                AppState.isLoggedIn = session.isLoggedIn;
                AppState.isAdmin = session.isAdmin || false;
                AppState.isManager = session.isManager || false;
                return true;
            } else {
                // Session expired, clear it
                clearUserSession();
            }
        }
    } catch (e) {
        console.error('Error loading session:', e);
    }
    return false;
}

/**
 * مسح جلسة المستخدم - Clear user session
 */
function clearUserSession() {
    try {
        localStorage.removeItem('alqaed_user_session');
        AppState.currentUser = null;
        AppState.isLoggedIn = false;
        AppState.isAdmin = false;
        AppState.isManager = false;
    } catch (e) {
        console.error('Error clearing session:', e);
    }
}

/**
 * تحديث شارة الدردشة
 */
function updateChatBadge(count) {
    AppState.unreadMessages = count;
    if (elements.chatBadge) {
        if (count > 0) {
            elements.chatBadge.textContent = count > 99 ? '99+' : count;
            elements.chatBadge.style.display = 'block';
        } else {
            elements.chatBadge.style.display = 'none';
        }
    }
}

/**
 * نظام الإشعارات الشامل - Comprehensive Notification System
 * @param {string} message - نص الرسالة
 * @param {string} type - نوع الإشعار (success, error, warning, info)
 * @param {number} duration - مدة العرض بالملي ثانية
 */
function showNotification(message, type = 'info', duration = 4000) {
    const container = document.getElementById('notificationContainer');
    if (!container) return;

    // إنشاء عنصر الإشعار
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;

    // تحديد الأيقونة حسب النوع
    let icon = 'info-circle';
    let title = 'تنبيه';

    switch (type) {
        case 'success':
            icon = 'check-circle';
            title = 'نجاح';
            break;
        case 'error':
            icon = 'exclamation-circle';
            title = 'خطأ';
            break;
        case 'warning':
            icon = 'exclamation-triangle';
            title = 'تحذير';
            break;
        case 'info':
            icon = 'info-circle';
            title = 'معلومة';
            break;
    }

    notification.innerHTML = `
        <div class="notification-icon">
            <i class="fas fa-${icon}"></i>
        </div>
        <div class="notification-content">
            <div class="notification-title">${title}</div>
            <div class="notification-message">${message}</div>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
        <div class="notification-progress"></div>
    `;

    // إضافة الإشعار للحاوية
    container.appendChild(notification);

    // عرض الإشعار مع حركة
    setTimeout(() => notification.classList.add('show'), 10);

    // إعداد شريط التقدم
    const progress = notification.querySelector('.notification-progress');
    progress.style.width = '100%';
    progress.style.transition = `width ${duration}ms linear`;
    setTimeout(() => progress.style.width = '0%', 20);

    // وظيفة الإغلاق
    const closeBtn = notification.querySelector('.notification-close');
    const dismiss = () => {
        notification.classList.add('hide');
        setTimeout(() => notification.remove(), 400);
    };

    closeBtn.addEventListener('click', dismiss);

    // الإغلاق التلقائي
    let autoDismissTimer;
    if (duration > 0) {
        autoDismissTimer = setTimeout(dismiss, duration);
    }

    // تجميد الإغلاق التلقائي عند الحوم بالماوس
    notification.addEventListener('mouseenter', () => {
        if (autoDismissTimer) {
            clearTimeout(autoDismissTimer);
        }
        progress.style.transition = 'none';
    });

    return notification;
}



/**
 * تحميل قائمة المستخدمين المتصلين - Load online users with status indicators
 */
function loadOnlineUsers() {
    if (!elements.chatUsersList) return;

    elements.chatUsersList.innerHTML = '';

    // Sort users: Current user first, then online users, then others
    const sortedUsers = [...AppState.users].sort((a, b) => {
        if (AppState.currentUser) {
            if (a.id === AppState.currentUser.id) return -1;
            if (b.id === AppState.currentUser.id) return 1;
        }
        if (a.isOnline === b.isOnline) return 0;
        return a.isOnline ? -1 : 1;
    });

    sortedUsers.forEach(user => {
        const isCurrentUser = AppState.currentUser && user.id === AppState.currentUser.id;
        const userItem = document.createElement('div');
        userItem.className = `chat-user-item ${user.isOnline ? 'online' : 'offline'}`;

        userItem.innerHTML = `
            <div class="chat-user-avatar">
                ${user.avatar || user.name.charAt(0)}
                <span class="user-status-dot"></span>
            </div>
            <div class="chat-user-info">
                <div class="chat-user-name">
                    ${user.name} 
                    ${isCurrentUser ? '<span class="me-badge">(أنت)</span>' : ''}
                </div>
                <div class="chat-user-status">
                    ${user.isOnline ? 'متصل الآن' : 'غير متصل'}
                </div>
            </div>
        `;
        elements.chatUsersList.appendChild(userItem);
    });

    // Update online count in header if exists
    const onlineCount = AppState.users.filter(u => u.isOnline).length;
    const countEl = document.querySelector('.chat-sidebar-header div');
    if (countEl) {
        countEl.innerHTML = `<i class="fas fa-circle" style="font-size: 0.7rem;"></i> ${onlineCount} متصل`;
    }
}

/**
 * بناء قائمة المستخدمين في لوحة التحكم للمشرفين
 */
function renderAdminUsersList() {
    if (!elements.usersList) {
        // Find usersList if it's not in elements object
        const usersListEl = document.getElementById('usersList');
        if (!usersListEl) return;
        elements.usersList = usersListEl;
    }

    elements.usersList.innerHTML = '';

    AppState.users.forEach(user => {
        const userRow = document.createElement('div');
        userRow.className = 'admin-user-row';
        userRow.style.padding = '1rem';
        userRow.style.background = 'var(--bg-secondary)';
        userRow.style.borderRadius = 'var(--radius-lg)';
        userRow.style.marginBottom = '1rem';
        userRow.style.display = 'flex';
        userRow.style.alignItems = 'center';
        userRow.style.justifyContent = 'space-between';
        userRow.style.gap = '1rem';

        const roleName = getRoleName(user.role);

        userRow.innerHTML = `
            <div style="display: flex; align-items: center; gap: 1rem; flex: 1;">
                <div class="user-avatar" style="width: 45px; height: 45px; font-size: 1.2rem;">${user.avatar || user.name.charAt(0)}</div>
                <div>
                    <div style="font-weight: 700; color: var(--text-primary);">${user.name}</div>
                    <div style="font-size: 0.85rem; color: var(--text-secondary);">${user.email}</div>
                </div>
            </div>
            <div style="flex: 1;">
                <div class="chip" style="background: var(--bg-primary); color: var(--primary-color); font-weight: 600;">${roleName}</div>
                <div style="font-size: 0.8rem; color: var(--text-light); margin-top: 4px;">${user.position || ''}</div>
            </div>
            <div style="display: flex; gap: 0.5rem;">
                <button class="btn btn-outline btn-sm edit-user-admin" data-user-id="${user.id}">
                    <i class="fas fa-edit"></i>
                    تعديل
                </button>
                <button class="btn ${user.isDisabled ? 'btn-success' : 'btn-danger'} btn-sm toggle-user-status" data-user-id="${user.id}">
                    <i class="fas ${user.isDisabled ? 'fa-user-check' : 'fa-user-slash'}"></i>
                    ${user.isDisabled ? 'تفعيل' : 'تعطيل'}
                </button>
            </div>
        `;

        // فعالية التعديل
        userRow.querySelector('.edit-user-admin').addEventListener('click', () => {
            handleAdminUserEdit(user);
        });

        // فعالية التغيير في الحالة
        userRow.querySelector('.toggle-user-status').addEventListener('click', () => {
            user.isDisabled = !user.isDisabled;
            showNotification(`تم ${user.isDisabled ? 'تعطيل' : 'تفعيل'} المستخدم ${user.name}`, 'info');
            renderAdminUsersList();
        });

        elements.usersList.appendChild(userRow);
    });
}

/**
 * معالجة تعديل مستخدم من قبل المشرف
 */
function handleAdminUserEdit(user) {
    const newName = prompt('تحديث الاسم الكامل:', user.name);
    if (newName === null) return;

    const newPosition = prompt('تحديث المسمى الوظيفي:', user.position || '');
    if (newPosition === null) return;

    const availableRoles = {
        'general-manager': 'مدير عام',
        'product-head': 'مدير تطوير',
        'sales-head': 'رئيس مبيعات',
        'marketing-head': 'رئيس تسويق',
        'developer': 'مطور',
        'designer': 'مصمم',
        'member': 'عضو الفريق'
    };

    let roleOptions = '';
    for (const [key, value] of Object.entries(availableRoles)) {
        roleOptions += `${key}: ${value}\n`;
    }

    const newRole = prompt(`تحديث الدور (أدخل الكود):\n${roleOptions}`, user.role);
    if (newRole === null) return;

    if (availableRoles[newRole]) {
        user.name = newName || user.name;
        user.position = newPosition || user.position;
        user.role = newRole;
        user.avatar = user.name.charAt(0).toUpperCase();

        showNotification('تم تحديث بيانات المستخدم بنجاح', 'success');
        renderAdminUsersList();
        updateUI();
        updateTeamMembers();
    } else {
        showNotification('دور غير صالح', 'error');
    }
}

/**
 * تحميل الدردشة مع الذكاء الاصطناعي
 */
function loadAIChat() {
    // مسح المحتوى الحالي
    elements.aiChatMessages.innerHTML = '';

    // عرض الرسائل
    AppState.aiChatMessages.forEach(message => {
        addAIMessage(message);
    });

    // التمرير لأسفل لعرض أحدث الرسائل
    setTimeout(() => {
        elements.aiChatMessages.scrollTop = elements.aiChatMessages.scrollHeight;
    }, 100);
}

/**
 * إضافة رسالة جديدة للدردشة مع الذكاء الاصطناعي
 */
function addAIMessage(message) {
    const messageElement = document.createElement('div');

    messageElement.className = `ai-message ${message.sender === 'ai' ? 'ai-message-ai' : 'ai-message-user'}`;

    messageElement.innerHTML = `
                <div class="ai-message-content">${message.content}</div>
                <div class="ai-message-time">${message.time}</div>
            `;

    elements.aiChatMessages.appendChild(messageElement);

    // التمرير لأسفل لعرض الرسالة الجديدة
    elements.aiChatMessages.scrollTop = elements.aiChatMessages.scrollHeight;
}

/**
 * تحميل المهام
 */
function loadTasks() {
    // بيانات المهام الافتراضية
    AppState.tasks = [
        {
            id: 1,
            title: 'تصميم واجهة المستخدم',
            description: 'تصميم واجهات جديدة للمستخدمين مع التركيز على تجربة المستخدم وتحسين قابلية الاستخدام',
            priority: 'high',
            dueDate: '2024-12-15',
            assignee: 'فريق التصميم',
            requiredPeople: 2,
            estimatedTime: 40,
            status: 'in-progress',
            progress: 30,
            column: 'in-progress',
            subtasks: [
                { id: 1, text: 'تصميم واجهة الرئيسية', completed: false },
                { id: 2, text: 'تصميم واجهة المهام', completed: true },
                { id: 3, text: 'تصميم واجهة التقارير', completed: false }
            ],
            attachments: ['التصميم الأولي.pdf'],
            createdBy: 'مدير',
            createdDate: '2024-11-28'
        },
        {
            id: 2,
            title: 'تطوير API للنظام',
            description: 'تطوير واجهة برمجة التطبيقات للنظام الجديد مع التوثيق الكامل',
            priority: 'medium',
            dueDate: '2024-12-20',
            assignee: 'فريق التطوير',
            requiredPeople: 3,
            estimatedTime: 60,
            status: 'in-progress',
            progress: 60,
            column: 'in-progress',
            subtasks: [
                { id: 1, text: 'تصميم قاعدة البيانات', completed: true },
                { id: 2, text: 'تطوير API الأساسي', completed: true },
                { id: 3, text: 'إضافة التوثيق', completed: false },
                { id: 4, text: 'اختبار API', completed: false }
            ],
            attachments: [],
            createdBy: 'مشرف',
            createdDate: '2024-11-25'
        },
        {
            id: 3,
            title: 'اختبار النظام',
            description: 'اختبار جميع ميزات النظام قبل الإطلاق مع التركيز على الأداء والأمان',
            priority: 'low',
            dueDate: '2024-12-25',
            assignee: 'فريق الجودة',
            requiredPeople: 2,
            estimatedTime: 30,
            status: 'in-progress',
            progress: 90,
            column: 'in-progress',
            subtasks: [
                { id: 1, text: 'اختبار الوظائف الأساسية', completed: true },
                { id: 2, text: 'اختبار الأداء', completed: true },
                { id: 3, text: 'اختبار الأمان', completed: false },
                { id: 4, text: 'تقرير الاختبار', completed: false }
            ],
            attachments: [],
            createdBy: 'مشرف',
            createdDate: '2024-11-20'
        },
        {
            id: 4,
            title: 'توثيق المشروع',
            description: 'توثيق جميع أجزاء المشروع للمطورين الجدد مع إعداد دليل الاستخدام',
            priority: 'low',
            dueDate: '2024-12-10',
            assignee: 'نفسي',
            requiredPeople: 1,
            estimatedTime: 20,
            status: 'completed',
            progress: 100,
            column: 'done',
            subtasks: [
                { id: 1, text: 'توثيق API', completed: true },
                { id: 2, text: 'توثيق قاعدة البيانات', completed: true },
                { id: 3, text: 'كتابة دليل المستخدم', completed: true },
                { id: 4, text: 'مراجعة التوثيق', completed: true }
            ],
            attachments: ['دليل المطور.pdf'],
            createdBy: 'موظف',
            createdDate: '2024-11-15'
        },
        {
            id: 5,
            title: 'اجتماع التخطيط',
            description: 'اجتماع لوضع خطة العمل للربع الأول مع جميع رؤوساء الأقسام',
            priority: 'medium',
            dueDate: '2024-12-05',
            assignee: 'جميع الفرق',
            requiredPeople: 6,
            estimatedTime: 2,
            status: 'completed',
            progress: 100,
            column: 'done',
            subtasks: [],
            attachments: ['جدول الاجتماع.pdf', 'خطة العمل.pptx'],
            createdBy: 'مدير',
            createdDate: '2024-11-10'
        },
        {
            id: 6,
            title: 'مراجعة الأداء',
            description: 'مراجعة أداء الفريق للشهر الحالي وإعداد تقرير الأداء الشهري',
            priority: 'high',
            dueDate: '2024-12-30',
            assignee: 'المديرين',
            requiredPeople: 2,
            estimatedTime: 8,
            status: 'pending',
            progress: 0,
            column: 'todo',
            subtasks: [],
            attachments: [],
            createdBy: 'مدير',
            createdDate: '2024-11-30'
        },
        {
            id: 7,
            title: 'تحديث النظام',
            description: 'تحديث النظام إلى أحدث إصدار وتطبيق التصحيحات الأمنية',
            priority: 'high',
            dueDate: '2024-12-18',
            assignee: 'فريق التطوير',
            requiredPeople: 2,
            estimatedTime: 12,
            status: 'pending',
            progress: 0,
            column: 'todo',
            subtasks: [],
            attachments: [],
            createdBy: 'مشرف',
            createdDate: '2024-11-29'
        },
        {
            id: 8,
            title: 'تدريب الفريق',
            description: 'تدريب الفريق على استخدام الأدوات الجديدة وأفضل الممارسات',
            priority: 'medium',
            dueDate: '2024-12-12',
            assignee: 'فريق التدريب',
            requiredPeople: 4,
            estimatedTime: 16,
            status: 'in-progress',
            progress: 45,
            column: 'in-progress',
            subtasks: [
                { id: 1, text: 'إعداد المواد التدريبية', completed: true },
                { id: 2, text: 'جدولة الجلسات', completed: true },
                { id: 3, text: 'تنفيذ التدريب', completed: false }
            ],
            attachments: ['المواد التدريبية.pdf'],
            createdBy: 'مشرف',
            createdDate: '2024-11-22'
        }
    ];

    // مزامنة تقدم كل مهمة من مهامها الفرعية (مصدر واحد للحقيقة)
    AppState.tasks.forEach(t => {
        t.progress = getTaskProgressFromSubtasks(t);
        if (t.progress === 100) { t.status = 'completed'; t.column = 'done'; }
        else if (t.progress > 0) { t.status = 'in-progress'; t.column = 'in-progress'; }
        else { t.status = 'pending'; t.column = 'todo'; }
    });

    displayTasks();
    updateTaskCounts();
}

/**
 * تحميل الملفات
 */
function loadFiles() {
    // مسح المحتوى الحالي
    elements.filesGrid.innerHTML = '';

    // إضافة الملفات
    AppState.files.forEach(file => {
        createFileCard(file);
    });
}

/**
 * إنشاء بطاقة ملف محسنة
 */
function createFileCard(file) {
    const fileElement = document.createElement('div');
    fileElement.className = 'file-card';
    fileElement.setAttribute('data-file-id', file.id);

    // تحديد أيقونة الملف حسب النوع
    let fileIcon = 'file';
    if (file.type === 'pdf') fileIcon = 'file-pdf';
    else if (file.type === 'excel') fileIcon = 'file-excel';
    else if (file.type === 'word') fileIcon = 'file-word';
    else if (file.type === 'figma') fileIcon = 'figma';

    fileElement.innerHTML = `
                <div class="file-icon">
                    <i class="fas fa-${fileIcon}"></i>
                </div>
                <h3 class="file-name">${file.name}</h3>
                <p class="file-description">${file.description}</p>
                <div class="file-meta">
                    <span class="file-size">${file.size}</span>
                    <span class="file-date">${file.date}</span>
                </div>
                <div class="file-actions">
                    <button class="file-action-btn download" data-file-id="${file.id}">
                        <i class="fas fa-download"></i>
                        تحميل
                    </button>
                    <button class="file-action-btn share" data-file-id="${file.id}">
                        <i class="fas fa-share"></i>
                        مشاركة
                    </button>
                    ${(AppState.currentUser && (AppState.currentUser.role === 'general-manager' ||
            AppState.currentUser.role === 'product-head' ||
            AppState.currentUser.role === 'sales-head' ||
            AppState.currentUser.role === 'marketing-head')) ?
            `<button class="file-action-btn delete" data-file-id="${file.id}">
                            <i class="fas fa-trash"></i>
                            حذف
                        </button>` : ''
        }
                </div>
            `;

    // إضافة فعالية التحميل
    const downloadBtn = fileElement.querySelector('.download');
    downloadBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        downloadFile(file);
    });

    // إضافة فعالية المشاركة
    const shareBtn = fileElement.querySelector('.share');
    shareBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        const shareUrl = prompt('أدخل رابط المشاركة أو البريد الإلكتروني:');
        if (shareUrl) {
            showNotification(`تم إرسال رابط المشاركة لـ: ${shareUrl}`, 'success');
        }
    });

    // إضافة فعالية الحذف (للمديرين فقط)
    const deleteBtn = fileElement.querySelector('.delete');
    if (deleteBtn) {
        deleteBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            if (confirm(`هل أنت متأكد من حذف الملف: ${file.name}؟`)) {
                const index = AppState.files.findIndex(f => f.id === file.id);
                if (index !== -1) {
                    AppState.files.splice(index, 1);
                    fileElement.remove();
                    showNotification('تم حذف الملف', 'success');
                }
            }
        });
    }

    elements.filesGrid.appendChild(fileElement);
}

/**
 * عرض المهام في لوحة المهام
 */
function displayTasks() {
    // مسح المحتوى الحالي
    document.querySelectorAll('.tasks-container').forEach(container => {
        container.innerHTML = '';
    });

    // تصفية المهام بناءً على الفلاتر
    const filteredTasks = filterTasks(AppState.tasks);

    // إضافة كل مهمة إلى العمود المناسب
    filteredTasks.forEach(task => {
        createTaskCard(task);
    });

    // تحديث عدد المهام في كل عمود
    updateTaskCounts();

    // تحديث لوحة التحكم المتقدمة
    updateTaskManagementPanel();

    // تحديث عرض القائمة لجميع المهام
    renderTasksList(filteredTasks);
}

/**
 * إنشاء بطاقة مهمة محسنة
 */
function createTaskCard(task) {
    const progress = getTaskProgressFromSubtasks(task);
    const taskElement = document.createElement('div');
    taskElement.className = `task-card ${task.status === 'completed' ? 'completed' : ''}`;
    taskElement.setAttribute('data-task-id', task.id);
    taskElement.setAttribute('data-progress', progress);

    const priorityClass = `priority-${task.priority}`;
    const dueDate = new Date(task.dueDate).toLocaleDateString('ar-SA');

    taskElement.innerHTML = `
                <div class="task-progress-circle">
                    <span>${progress}%</span>
                </div>
                <div class="task-priority ${priorityClass}"></div>
                <h4 class="task-title">${task.title}</h4>
                <p class="task-description">${task.description}</p>
                
                <!-- Task Details -->
                <div class="task-details-grid">
                    <div class="task-detail-item">
                        <i class="fas fa-user-friends"></i>
                        <span>${task.requiredPeople} أشخاص</span>
                    </div>
                    <div class="task-detail-item">
                        <i class="fas fa-clock"></i>
                        <span>${task.estimatedTime} ساعة</span>
                    </div>
                    <div class="task-detail-item">
                        <i class="fas fa-user-tag"></i>
                        <span>${task.assignee}</span>
                    </div>
                    <div class="task-detail-item">
                        <i class="fas fa-calendar"></i>
                        <span>${dueDate}</span>
                    </div>
                </div>
                
                <!-- Subtasks -->
                <div class="subtasks-container">
                    ${task.subtasks && task.subtasks.length > 0 ? `
                        <div class="subtask-header">
                            <h5>المهام الفرعية</h5>
                            <span style="color: var(--text-secondary); font-size: 0.9rem; font-weight: 600;">
                                ${task.subtasks.filter(st => st.completed).length}/${task.subtasks.length} مكتملة
                            </span>
                        </div>
                        ${task.subtasks.map(subtask => `
                            <div class="subtask-item">
                                <div class="subtask-checkbox ${subtask.completed ? 'checked' : ''}" data-subtask-id="${subtask.id}"></div>
                                <span class="subtask-text">${subtask.text}</span>
                                <div class="subtask-actions">
                                    <button class="subtask-btn edit-subtask" data-subtask-id="${subtask.id}">
                                        <i class="fas fa-edit"></i>
                                    </button>
                                    <button class="subtask-btn delete-subtask" data-subtask-id="${subtask.id}">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </div>
                            </div>
                        `).join('')}
                    ` : '<p style="color: var(--text-light); font-size: 0.95rem; padding-left: 5rem;">لا توجد مهام فرعية</p>'}
                </div>
                
                <!-- Task Footer -->
                <div class="task-footer">
                    <div class="task-assignee-info">
                        <div class="assignee" title="${task.assignee}">${task.assignee.charAt(0)}</div>
                        <span class="assignee-full-name">${task.assignee}</span>
                    </div>
                    <span class="task-date">
                        <i class="fas fa-calendar"></i>
                        ${dueDate}
                    </span>
                </div>
                <div class="task-actions">
                    <button class="task-btn btn-complete" ${task.status === 'completed' ? 'disabled' : ''}>
                        <i class="fas fa-check"></i>
                        ${task.status === 'completed' ? 'مكتمل' : 'إكمال'}
                    </button>
                    <button class="task-btn btn-edit">
                        <i class="fas fa-edit"></i>
                        تعديل
                    </button>
                    <button class="task-btn btn-delete">
                        <i class="fas fa-trash"></i>
                        حذف
                    </button>
                </div>
            `;

    // تحديث دائرة التقدم مع النص المناسب للوضع
    const progressCircle = taskElement.querySelector('.task-progress-circle span');
    updateProgressText(progressCircle);

    // إضافة فعالية النقر لعرض التفاصيل
    taskElement.addEventListener('click', (e) => {
        if (!e.target.closest('.task-btn') && !e.target.closest('.subtask-btn') && !e.target.closest('.subtask-checkbox')) {
            showTaskDetails(task.id);
        }
    });

    // إضافة فعاليات المهام الفرعية
    const subtaskCheckboxes = taskElement.querySelectorAll('.subtask-checkbox');
    subtaskCheckboxes.forEach((checkbox) => {
        checkbox.addEventListener('click', function () {
            const subtaskId = this.getAttribute('data-subtask-id');
            const subtask = task.subtasks.find(st => st.id == subtaskId);
            if (subtask) {
                subtask.completed = !subtask.completed;
                this.classList.toggle('checked');
                updateTaskProgress(task);
                showNotification(`تم تحديث المهمة الفرعية: ${subtask.text}`, 'success');
            }
        });
    });

    // إضافة فعاليات تحرير المهام الفرعية (للمديرين فقط)
    const editSubtaskBtns = taskElement.querySelectorAll('.edit-subtask');
    editSubtaskBtns.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            const canEdit = AppState.currentUser &&
                (AppState.currentUser.role === 'general-manager' ||
                    AppState.currentUser.role === 'product-head' ||
                    AppState.currentUser.role === 'sales-head' ||
                    AppState.currentUser.role === 'marketing-head');

            if (canEdit) {
                const subtaskId = this.getAttribute('data-subtask-id');
                const subtask = task.subtasks.find(st => st.id == subtaskId);
                if (subtask) {
                    const newText = prompt('تعديل المهمة الفرعية:', subtask.text);
                    if (newText && newText.trim() !== '') {
                        subtask.text = newText.trim();
                        const subtaskItem = this.closest('.subtask-item');
                        const subtaskText = subtaskItem.querySelector('.subtask-text');
                        subtaskText.textContent = newText.trim();
                        showNotification('تم تحديث المهمة الفرعية', 'success');
                    }
                }
            } else {
                showNotification('فقط المديرين يمكنهم تعديل المهام الفرعية', 'error');
            }
        });
    });

    // إضافة فعاليات حذف المهام الفرعية (للمديرين فقط)
    const deleteSubtaskBtns = taskElement.querySelectorAll('.delete-subtask');
    deleteSubtaskBtns.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            const canDelete = AppState.currentUser &&
                (AppState.currentUser.role === 'general-manager' ||
                    AppState.currentUser.role === 'product-head' ||
                    AppState.currentUser.role === 'sales-head' ||
                    AppState.currentUser.role === 'marketing-head');

            if (canDelete) {
                const subtaskId = this.getAttribute('data-subtask-id');
                if (confirm('هل أنت متأكد من حذف هذه المهمة الفرعية؟')) {
                    const index = task.subtasks.findIndex(st => st.id == subtaskId);
                    if (index !== -1) {
                        task.subtasks.splice(index, 1);
                        const subtaskItem = this.closest('.subtask-item');
                        subtaskItem.remove();

                        updateTaskProgress(task);
                        showNotification('تم حذف المهمة الفرعية', 'success');
                    }
                }
            } else {
                showNotification('فقط المديرين يمكنهم حذف المهام الفرعية', 'error');
            }
        });
    });

    // إضافة فعالية الإكمال
    const completeBtn = taskElement.querySelector('.btn-complete');
    completeBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        if (task.status !== 'completed') {
            if (task.subtasks && task.subtasks.length > 0) {
                task.subtasks.forEach(st => { st.completed = true; });
            }
            updateTaskProgress(task);
            showNotification(`تم إكمال المهمة: ${task.title}`, 'success');
        }
    });

    // إضافة فعالية التعديل
    const editBtn = taskElement.querySelector('.btn-edit');
    editBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        const canEdit = AppState.currentUser &&
            (AppState.currentUser.role === 'general-manager' ||
                AppState.currentUser.role === 'product-head' ||
                AppState.currentUser.role === 'sales-head' ||
                AppState.currentUser.role === 'marketing-head');

        if (canEdit) {
            openEditTaskModal(task);
        } else {
            showNotification('فقط المديرين يمكنهم تعديل المهام', 'error');
        }
    });

    // إضافة فعالية الحذف
    const deleteBtn = taskElement.querySelector('.btn-delete');
    deleteBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        const canDelete = AppState.currentUser &&
            (AppState.currentUser.role === 'general-manager' ||
                AppState.currentUser.role === 'product-head' ||
                AppState.currentUser.role === 'sales-head' ||
                AppState.currentUser.role === 'marketing-head');

        if (canDelete) {
            if (confirm(`هل أنت متأكد من حذف المهمة: ${task.title}؟`)) {
                const index = AppState.tasks.findIndex(t => t.id === task.id);
                if (index !== -1) {
                    AppState.tasks.splice(index, 1);
                    taskElement.remove();
                    updateTaskCounts();
                    updateStats();
                    updateReportStats();
                    showNotification('تم حذف المهمة', 'success');
                }
            }
        } else {
            showNotification('فقط المديرين يمكنهم حذف المهام', 'error');
        }
    });

    // العثور على العمود المناسب وإضافة المهمة إليه
    const column = document.querySelector(`.kanban-column:nth-child(${task.column === 'todo' ? 1 : task.column === 'in-progress' ? 2 : 3}) .tasks-container`);
    if (column) {
        column.appendChild(taskElement);
    }
}

/**
 * تحديث نص دائرة التقدم بناءً على الوضع الحالي
 */
function updateProgressText(element) {
    const isDarkMode = document.body.classList.contains('dark-mode');
    if (isDarkMode) {
        element.style.color = 'var(--text-white)';
    } else {
        element.style.color = 'var(--text-primary)';
    }
}

/**
 * تحديث دائرة التقدم
 */
function updateProgressCircle(taskElement, progress) {
    const progressCircle = taskElement.querySelector('.task-progress-circle');
    const progressText = progressCircle.querySelector('span');

    // تحديث النسبة المئوية
    progressText.textContent = `${progress}%`;

    // تحديث لون النص بناءً على الوضع
    updateProgressText(progressText);

    // تحديث خلفية دائرة التقدم
    progressCircle.style.background = `conic-gradient(var(--primary-color) 0% ${progress}%, var(--bg-tertiary) ${progress}% 100%)`;
}

/**
 * حساب تقدم المهمة الرئيسية ديناميكياً من المهام الفرعية (مصدر واحد للحقيقة)
 */
function getTaskProgressFromSubtasks(task) {
    if (!task.subtasks || task.subtasks.length === 0) {
        return (task.progress != null && task.progress !== undefined) ? task.progress : 0;
    }
    const completed = task.subtasks.filter(st => st.completed).length;
    return Math.round((completed / task.subtasks.length) * 100);
}

/**
 * تحديث تقدم المهمة بناءً على المهام الفرعية وربط جميع عناصر الواجهة
 */
function updateTaskProgress(task) {
    task.progress = getTaskProgressFromSubtasks(task);

    if (task.progress === 100) {
        task.status = 'completed';
        task.column = 'done';
    } else if (task.progress > 0) {
        task.status = 'in-progress';
        task.column = 'in-progress';
    } else {
        task.status = 'pending';
        task.column = 'todo';
    }

    updateStats();
    updateReportStats();
    displayTasks();
    updateTaskCounts();
    if (typeof renderTasksList === 'function' && elements.tasksListView && elements.tasksListView.style.display !== 'none') {
        renderTasksList(filterTasks(AppState.tasks));
    }
}

/**
 * نقل المهمة إلى عمود معين
 */
function moveTaskToColumn(taskId, columnName) {
    const task = AppState.tasks.find(t => t.id === taskId);
    if (task) {
        task.column = columnName;
        task.status = columnName === 'todo' ? 'pending' :
            columnName === 'in-progress' ? 'in-progress' : 'completed';

        // إعادة عرض المهام
        displayTasks();

        // تحديث التقويم
        updateCalendar();
    }
}

/**
 * تصفية المهام بناءً على الفلاتر
 */
function filterTasks(tasks) {
    return tasks.filter(task => {
        // فلترة بحالة المهمة
        if (AppState.taskFilters.status !== 'all' && task.status !== AppState.taskFilters.status) {
            return false;
        }

        // فلترة بالأولوية
        if (AppState.taskFilters.priority !== 'all' && task.priority !== AppState.taskFilters.priority) {
            return false;
        }

        // فلترة بتاريخ التسليم
        if (AppState.taskFilters.dueDate !== 'all') {
            const today = new Date();
            const dueDate = new Date(task.dueDate);

            switch (AppState.taskFilters.dueDate) {
                case 'today':
                    if (dueDate.toDateString() !== today.toDateString()) return false;
                    break;
                case 'week':
                    const weekFromNow = new Date();
                    weekFromNow.setDate(today.getDate() + 7);
                    if (dueDate > weekFromNow || dueDate < today) return false;
                    break;
                case 'month':
                    const monthFromNow = new Date();
                    monthFromNow.setMonth(today.getMonth() + 1);
                    if (dueDate > monthFromNow || dueDate < today) return false;
                    break;
                case 'overdue':
                    if (dueDate >= today) return false;
                    break;
            }
        }

        // فلترة بالمسؤول
        if (AppState.taskFilters.assignee !== 'all') {
            const filterValue = AppState.taskFilters.assignee;
            const currentUserName = AppState.currentUser ? AppState.currentUser.name : null;

            if (filterValue === 'me') {
                if (task.assignee !== currentUserName && task.assignee !== 'نفسي') return false;
            } else if (task.assignee !== filterValue) {
                return false;
            }
        }

        return true;
    });
}

/**
 * تحديث عدد المهام في كل عمود
 */
function updateTaskCounts() {
    const todoCount = AppState.tasks.filter(task => task.column === 'todo').length;
    const inProgressCount = AppState.tasks.filter(task => task.column === 'in-progress').length;
    const doneCount = AppState.tasks.filter(task => task.column === 'done').length;

    // تحديث العداد في الهيدر
    const taskCounts = document.querySelectorAll('.task-count');
    if (taskCounts.length >= 3) {
        taskCounts[0].textContent = todoCount;
        taskCounts[1].textContent = inProgressCount;
        taskCounts[2].textContent = doneCount;
    }

    // تحديث الإحصائيات
    elements.totalTasks.textContent = AppState.tasks.length;
    elements.completedTasks.textContent = doneCount;
    elements.inProgressTasks.textContent = inProgressCount;
    elements.pendingTasks.textContent = todoCount;
}

/**
 * تحديث لوحة التحكم المتقدمة
 */
function updateTaskManagementPanel() {
    if (!AppState.currentUser) return;

    const isManager = AppState.currentUser.role === 'general-manager' ||
        AppState.currentUser.role === 'product-head' ||
        AppState.currentUser.role === 'sales-head' ||
        AppState.currentUser.role === 'marketing-head';

    if (isManager) {
        elements.taskManagementPanel.style.display = 'block';

        // تحديث قائمة المهام للعمليات الجماعية
        elements.bulkTaskSelect.innerHTML = '';
        AppState.tasks.forEach(task => {
            const option = document.createElement('option');
            option.value = task.id;
            option.textContent = task.title;
            elements.bulkTaskSelect.appendChild(option);
        });
    }
}

/**
 * تحديث الإحصائيات
 */
function updateStats() {
    const totalTasks = AppState.tasks.length;
    const completedTasks = AppState.tasks.filter(t => t.status === 'completed').length;
    const inProgressTasks = AppState.tasks.filter(t => t.status === 'in-progress').length;
    const pendingTasks = AppState.tasks.filter(t => t.status === 'pending').length;

    // حساب المهام المتأخرة
    const today = new Date();
    const overdueTasks = AppState.tasks.filter(task => {
        const dueDate = new Date(task.dueDate);
        return dueDate < today && task.status !== 'completed';
    }).length;

    // حساب معدل الإنجاز
    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    // حساب إنتاجية الفريق (متوسط المهام المكتملة يومياً)
    const teamProductivity = totalTasks > 0 ? (completedTasks / 30).toFixed(1) : 0;

    // حساب متوسط وقت الإنجاز (افتراضي)
    const avgCompletionTime = 2.3;

    // تحديث عناصر DOM
    elements.totalTasks.textContent = totalTasks;
    elements.completedTasks.textContent = completedTasks;
    elements.inProgressTasks.textContent = inProgressTasks;
    elements.pendingTasks.textContent = pendingTasks;
    elements.overdueTasks.textContent = overdueTasks;
    elements.completionRate.textContent = `${completionRate}%`;
    elements.teamProductivity.textContent = teamProductivity;
    elements.avgCompletionTime.textContent = avgCompletionTime;
}

/**
 * تحديث إحصائيات التقارير
 */
function updateReportStats() {
    updateStats(); // استدعاء نفس الدالة لتحديث الإحصائيات
}

/**
 * تحريك إحصائيات التقارير
 */
function animateReportStats() {
    const statValues = document.querySelectorAll('.stat-large-value');
    statValues.forEach(stat => {
        const target = parseInt(stat.innerText) || 0;
        let current = 0;
        const duration = 2000; // 2 seconds
        const stepTime = 50;
        const increment = target / (duration / stepTime);

        stat.classList.add('progress-animation');

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.innerText = target;
                clearInterval(timer);
                setTimeout(() => {
                    stat.classList.remove('progress-animation');
                }, 500);
            } else {
                stat.innerText = Math.floor(current);
            }
        }, stepTime);
    });
}

/**
 * تحميل أعضاء الفريق
 */
function loadTeamMembers() {
    // مسح المحتوى الحالي
    elements.teamGrid.innerHTML = '';

    // إضافة أعضاء الفريق
    AppState.users.forEach(user => {
        createTeamCard(user);
    });
}

/**
 * إنشاء بطاقة عضو فريق
 */
function createTeamCard(user) {
    const teamCard = document.createElement('div');
    teamCard.className = 'team-card';
    teamCard.setAttribute('data-user-id', user.id);

    // تحديد لون الدور
    let roleClass = '';
    if (user.role === 'general-manager') roleClass = 'role-general-manager';
    else if (user.role === 'product-head') roleClass = 'role-product-head';
    else if (user.role === 'sales-head') roleClass = 'role-sales-head';
    else if (user.role === 'marketing-head') roleClass = 'role-marketing-head';
    else if (user.role === 'developer') roleClass = 'role-developer';
    else if (user.role === 'designer') roleClass = 'role-designer';

    // تحديد نص الدور
    let roleText = '';
    if (user.role === 'general-manager') roleText = 'المدير العام';
    else if (user.role === 'product-head') roleText = 'رئيس قسم تطوير المنتج';
    else if (user.role === 'sales-head') roleText = 'رئيس قسم المبيعات';
    else if (user.role === 'marketing-head') roleText = 'رئيس قسم التسويق';
    else if (user.role === 'developer') roleText = 'مطور ويب';
    else if (user.role === 'designer') roleText = 'مصمم واجهات';

    teamCard.innerHTML = `
                <div class="team-avatar">${user.avatar}</div>
                <h3 class="team-name">${user.name}</h3>
                <div class="team-role ${roleClass}">${roleText}</div>
                <p class="team-info">${user.position}</p>
                <p class="team-email">${user.email}</p>
                <div class="team-stats">
                    <div class="team-stat">
                        <span class="team-stat-value">${user.tasksCompleted}</span>
                        <span class="team-stat-label">مهام مكتملة</span>
                    </div>
                    <div class="team-stat">
                        <span class="team-stat-value">${user.efficiency}%</span>
                        <span class="team-stat-label">كفاءة</span>
                    </div>
                </div>
            `;

    elements.teamGrid.appendChild(teamCard);
}

/**
 * تحديث أعضاء الفريق
 */
function updateTeamMembers() {
    loadTeamMembers();
}

/**
 * تحميل المشاريع
 */
function loadProjects() {
    // مسح المحتوى الحالي
    elements.projectsGrid.innerHTML = '';

    // إضافة بطاقة إنشاء مشروع جديد
    elements.projectsGrid.appendChild(elements.createProjectCard);

    // إضافة المشاريع الحالية
    AppState.projects.forEach(project => {
        createProjectCard(project);
    });
}

/**
 * إنشاء بطاقة مشروع
 */
function createProjectCard(project) {
    const projectCard = document.createElement('div');
    projectCard.className = 'project-card';
    projectCard.setAttribute('data-project-id', project.id);

    projectCard.innerHTML = `
                <div class="project-placeholder">
                    <i class="fas fa-project-diagram"></i>
                </div>
                <h3>${project.name}</h3>
                <p>${project.description}</p>
            `;

    projectCard.addEventListener('click', () => {
        showProjectDetails(project.id);
    });

    // إدراج قبل بطاقة إنشاء المشروع الجديد
    elements.projectsGrid.insertBefore(projectCard, elements.createProjectCard);
}

/**
 * عرض تفاصيل المشروع
 */
function showProjectDetails(projectId) {
    const project = AppState.projects.find(p => p.id === projectId);
    if (!project) return;

    // إخفاء قائمة المشاريع وإظهار تفاصيل المشروع
    elements.projectsGrid.style.display = 'none';
    elements.projectDetailsSection.style.display = 'block';

    elements.projectDetailsSection.innerHTML = `
                <div class="project-details">
                    <div class="project-header">
                        <h2 class="project-title">${project.name}</h2>
                        <button class="btn btn-outline" id="backToProjects">
                            <i class="fas fa-arrow-right"></i>
                            العودة للمشاريع
                        </button>
                    </div>
                    <div class="project-meta">
                        <div class="project-meta-item">
                            <i class="fas fa-calendar-alt"></i>
                            <span>من ${project.startDate} إلى ${project.endDate}</span>
                        </div>
                        <div class="project-meta-item">
                            <i class="fas fa-users"></i>
                            <span>${project.team.length} فريق</span>
                        </div>
                        ${project.budget ? `
                            <div class="project-meta-item">
                                <i class="fas fa-money-bill-wave"></i>
                                <span>${project.budget} ريال</span>
                            </div>
                        ` : ''}
                    </div>
                    <div class="project-description">
                        ${project.description}
                    </div>
                    <div class="project-tasks">
                        <h4>مهام المشروع</h4>
                        <div id="projectTasksList">
                            ${project.tasks && project.tasks.length > 0 ?
            project.tasks.map(task => `
                                    <div style="padding: 1rem; background: var(--bg-secondary); border-radius: var(--radius-lg); margin-bottom: 1rem;">
                                        <div style="display: flex; align-items: center; justify-content: space-between;">
                                            <strong>${task.title}</strong>
                                            <span style="color: ${task.status === 'completed' ? 'var(--success-color)' :
                    task.status === 'in-progress' ? 'var(--primary-color)' : 'var(--warning-color)'}">
                                                ${task.status === 'completed' ? 'مكتمل' :
                    task.status === 'in-progress' ? 'قيد التنفيذ' : 'قيد الانتظار'}
                                            </span>
                                        </div>
                                        <p style="margin-top: 0.5rem; color: var(--text-secondary);">${task.description}</p>
                                    </div>
                                `).join('') :
            '<p style="color: var(--text-light); text-align: center;">لا توجد مهام لهذا المشروع بعد</p>'
        }
                        </div>
                    </div>
                </div>
            `;

    // إضافة فعالية الزر للعودة
    document.getElementById('backToProjects').addEventListener('click', () => {
        elements.projectDetailsSection.style.display = 'none';
        elements.projectsGrid.style.display = 'grid';
    });
}

/**
 * عرض تفاصيل المهمة
 */
function showTaskDetails(taskId) {
    const task = AppState.tasks.find(t => t.id === taskId);
    if (!task) return;

    const dueDate = new Date(task.dueDate).toLocaleDateString('ar-SA');

    // تحديث العنوان
    elements.taskDetailsTitle.textContent = task.title;

    // تحديث المعلومات الأساسية
    elements.taskDetailsInfo.innerHTML = `
                <div class="task-info-item">
                    <div class="task-info-label">الحالة</div>
                    <div class="task-info-value">${task.status === 'completed' ? 'مكتمل' :
            task.status === 'in-progress' ? 'قيد التنفيذ' : 'قيد الانتظار'}</div>
                </div>
                <div class="task-info-item">
                    <div class="task-info-label">الأولوية</div>
                    <div class="task-info-value">${task.priority === 'high' ? 'عالية' :
            task.priority === 'medium' ? 'متوسطة' : 'منخفضة'}</div>
                </div>
                <div class="task-info-item">
                    <div class="task-info-label">تاريخ التسليم</div>
                    <div class="task-info-value">${dueDate}</div>
                </div>
                <div class="task-info-item">
                    <div class="task-info-label">المسؤول</div>
                    <div class="task-info-value">${task.assignee}</div>
                </div>
            `;

    // تحديث الوصف
    elements.taskDetailsDescription.textContent = task.description;

    // تحديث تقدم المهمة (محسوب ديناميكياً من المهام الفرعية)
    const progressPercentage = getTaskProgressFromSubtasks(task);
    const completedSubtasks = task.subtasks ? task.subtasks.filter(st => st.completed).length : 0;
    const totalSubtasks = task.subtasks ? task.subtasks.length : 0;

    elements.taskProgressPercentage.textContent = `${progressPercentage}%`;
    elements.taskProgressBar.style.width = `${progressPercentage}%`;
    elements.completedSubtasksCount.textContent = completedSubtasks;
    elements.totalSubtasksCount.textContent = totalSubtasks;
    elements.subtasksSummary.textContent = `${totalSubtasks} مهام فرعية`;

    // تحديث المهام الفرعية
    elements.subtaskDetailsList.innerHTML = '';
    if (task.subtasks && task.subtasks.length > 0) {
        task.subtasks.forEach(subtask => {
            const subtaskItem = document.createElement('div');
            subtaskItem.className = 'subtask-detail-item';

            subtaskItem.innerHTML = `
                        <div class="subtask-detail-checkbox ${subtask.completed ? 'checked' : ''}" 
                             data-subtask-id="${subtask.id}"></div>
                        <span class="subtask-detail-text">${subtask.text}</span>
                    `;

            // إضافة فعالية النقر على المربع
            const checkbox = subtaskItem.querySelector('.subtask-detail-checkbox');
            checkbox.addEventListener('click', () => {
                subtask.completed = !subtask.completed;
                checkbox.classList.toggle('checked');

                const subtaskText = subtaskItem.querySelector('.subtask-detail-text');
                if (subtask.completed) {
                    subtaskText.style.textDecoration = 'line-through';
                    subtaskText.style.color = 'var(--text-light)';
                } else {
                    subtaskText.style.textDecoration = 'none';
                    subtaskText.style.color = 'var(--text-primary)';
                }

                updateTaskProgress(task);

                // تحديث شريط التقدم والعداد في نافذة التفاصيل
                elements.taskProgressPercentage.textContent = `${task.progress}%`;
                elements.taskProgressBar.style.width = `${task.progress}%`;
                if (elements.completedSubtasksCount) elements.completedSubtasksCount.textContent = task.subtasks.filter(st => st.completed).length;
                if (elements.totalSubtasksCount) elements.totalSubtasksCount.textContent = task.subtasks.length;
                if (elements.subtasksSummary) elements.subtasksSummary.textContent = `${task.subtasks.length} مهام فرعية`;
            });

            elements.subtaskDetailsList.appendChild(subtaskItem);
        });
    }

    // تحديث المرفقات
    if (task.attachments && task.attachments.length > 0) {
        elements.taskDetailsAttachments.style.display = 'block';
        elements.taskAttachmentsList.innerHTML = '';

        task.attachments.forEach((attachment, index) => {
            const attachmentItem = document.createElement('div');
            attachmentItem.className = 'attachment-item';

            attachmentItem.innerHTML = `
                        <i class="fas fa-paperclip attachment-icon"></i>
                        <span class="attachment-name">${attachment}</span>
                    `;

            elements.taskAttachmentsList.appendChild(attachmentItem);
        });
    } else {
        elements.taskDetailsAttachments.style.display = 'none';
    }

    // فتح النافذة المنبثقة
    openModal('taskDetailsModal');
}

// Profile Management - إدارة الملف الشخصي
/**
 * فتح نافذة الملف الشخصي وتعبئة البيانات
 */
function openProfileModal() {
    const user = AppState.currentUser;
    if (!user) return;

    if (elements.profileName) elements.profileName.textContent = user.name;
    if (elements.profileRole) elements.profileRole.textContent = getRoleName(user.role);
    if (elements.editProfileName) elements.editProfileName.value = user.name;
    if (elements.editProfileEmail) elements.editProfileEmail.value = user.email;
    if (elements.editProfilePosition) elements.editProfilePosition.value = user.position || '';
    if (elements.editProfilePhone) elements.editProfilePhone.value = user.phone || '';
    if (elements.editProfileBio) elements.editProfileBio.value = user.bio || '';

    // تحديث الصور
    if (elements.profileAvatarImg) {
        if (user.avatarUrl) {
            elements.profileAvatarImg.src = user.avatarUrl;
        } else {
            elements.profileAvatarImg.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=1e3a8a&color=fff&size=128`;
        }
    }

    openModal('profileModal');
}

/**
 * معالجة رفع صورة الملف الشخصي
 */
function handleProfileImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
        showNotification('يرجى اختيار ملف صورة صالح', 'error');
        return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
        const imageUrl = event.target.result;
        if (elements.profileAvatarImg) elements.profileAvatarImg.src = imageUrl;

        // حفظ الصورة في حالة التطبيق (محاكاة)
        if (AppState.currentUser) {
            AppState.currentUser.avatarUrl = imageUrl;
            updateUI(); // لتحديث الهيدر فوراً
            showNotification('تم تحديث صورة الملف الشخصي بنجاح', 'success');
        }
    };
    reader.readAsDataURL(file);
}

/**
 * حفظ تغييرات الملف الشخصي
 */
function handleProfileUpdate(e) {
    e.preventDefault();
    const user = AppState.currentUser;
    if (!user) return;

    user.name = elements.editProfileName.value;
    user.position = elements.editProfilePosition.value;
    user.phone = elements.editProfilePhone.value;
    user.bio = elements.editProfileBio.value;

    updateUI();
    closeModal('profileModal');
    showNotification('تم تحديث الملف الشخصي بنجاح', 'success');
}

// File Management Improvements - تحسينات إدارة الملفات

/**
 * نظام ذكي لتحميل الملفات
 */
function downloadFile(file) {
    showNotification(`جاري تحضير ملف "${file.name}" للتحميل...`, 'info', 3000);

    // محاكاة تأخير التحميل
    setTimeout(() => {
        // إنشاء رابط تحميل وهمي
        const blob = new Blob([`محتوى تجريبي للملف: ${file.name}\nالوصف: ${file.description}\nالحجم: ${file.size}`], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${file.name}.txt`;
        document.body.appendChild(a);
        a.click();

        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);

        showNotification(`تم تحميل الملف "${file.name}" بنجاح. يمكنك الآن فتحه.`, 'success');
    }, 1500);
}

/**
 * فتح نافذة تعديل المهمة
 */
function openEditTaskModal(task) {
    // تعبئة الحقول بالمعلومات الحالية
    document.getElementById('editTaskId').value = task.id;
    document.getElementById('editTaskTitle').value = task.title;
    document.getElementById('editTaskDescription').value = task.description;
    document.getElementById('editTaskPriority').value = task.priority;
    document.getElementById('editTaskDueDate').value = task.dueDate;
    document.getElementById('editTaskAssignee').value = task.assignee;

    // تعبئة المهام الفرعية
    elements.editSubtasksContainer.innerHTML = '';
    if (task.subtasks && task.subtasks.length > 0) {
        task.subtasks.forEach(subtask => {
            const subtaskItem = document.createElement('div');
            subtaskItem.className = 'subtask-input-group';

            subtaskItem.innerHTML = `
                        <input type="text" class="subtask-input" value="${subtask.text}" data-subtask-id="${subtask.id}">
                        <button type="button" class="btn btn-danger remove-subtask" data-subtask-id="${subtask.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    `;

            elements.editSubtasksContainer.appendChild(subtaskItem);
        });
    }

    // فتح النافذة المنبثقة
    openModal('editTaskModal');
}

/**
 * تهيئة التقويم
 */
function initCalendar() {
    if (elements.calendarEl && !AppState.currentCalendar) {
        AppState.currentCalendar = new FullCalendar.Calendar(elements.calendarEl, {
            locale: 'ar',
            direction: 'rtl',
            initialView: 'dayGridMonth',
            dayMaxEvents: true, // Show "more" link if many events
            height: 'auto',
            headerToolbar: {
                right: 'prev,next today',
                center: 'title',
                left: 'dayGridMonth,timeGridWeek,timeGridDay'
            },
            events: getCalendarEvents(),
            eventClick: function (info) {
                const taskId = info.event.extendedProps.taskId;
                if (taskId) {
                    showTaskDetails(taskId);
                }
            },
            eventContent: function (arg) {
                const priority = arg.event.extendedProps.priority;
                const assignee = arg.event.extendedProps.assignee;
                const status = arg.event.extendedProps.status;

                let priorityIcon = '';
                if (priority === 'high') priorityIcon = 'fa-fire';
                else if (priority === 'medium') priorityIcon = 'fa-bolt';
                else priorityIcon = 'fa-info-circle';

                let statusText = '';
                if (status === 'completed') statusText = 'مكتمل';
                else if (status === 'in-progress') statusText = 'قيد التنفيذ';
                else statusText = 'قيد الانتظار';

                let html = `
                    <div class="fc-event-main-content">
                        <div class="fc-event-top-line">
                            <i class="fas ${priorityIcon} priority-icon-${priority}"></i>
                            <span class="fc-event-title-text">${arg.event.title}</span>
                        </div>
                        <div class="fc-event-sub-line">
                            <span class="fc-event-status"><i class="fas fa-tasks"></i> ${statusText}</span>
                            <span class="fc-event-assignee"><i class="fas fa-user-tag"></i> ${assignee}</span>
                        </div>
                    </div>
                `;
                return { html: html };
            },
            eventDidMount: function (info) {
                // إضافة تولتيب فاخر باستخدام مكتبة بسيطة أو CSS
                const description = info.event.extendedProps.description || 'لا يوجد وصف';
                const status = info.event.extendedProps.status;
                const priority = info.event.extendedProps.priority;

                let statusLabel = '';
                if (status === 'completed') statusLabel = 'مكتمل';
                else if (status === 'in-progress') statusLabel = 'قيد التنفيذ';
                else statusLabel = 'قيد الانتظار';

                // We can use Tippy.js if available, but for now let's use a cleaner custom title or CSS tooltip
                info.el.setAttribute('title', `${info.event.title}\n${description}\nالحالة: ${statusLabel}\nالأولوية: ${priority}`);

                // Add class for custom styling
                info.el.classList.add(`fc-event-priority-${priority}`);
            }
        });

        AppState.currentCalendar.render();
    } else if (AppState.currentCalendar) {
        AppState.currentCalendar.refetchEvents();
    }
}

/**
 * الحصول على أحداث التقويم من المهام
 */
function getCalendarEvents() {
    return AppState.tasks.map(task => {
        let color = '';
        let textColor = '#ffffff';

        switch (task.priority) {
            case 'high':
                color = 'var(--danger-color)';
                break;
            case 'medium':
                color = 'var(--warning-color)';
                break;
            case 'low':
                color = 'var(--success-color)';
                break;
            default:
                color = 'var(--primary-color)';
        }

        return {
            id: task.id,
            title: task.title,
            start: task.dueDate,
            allDay: true,
            backgroundColor: color,
            borderColor: color,
            textColor: textColor,
            extendedProps: {
                taskId: task.id,
                description: task.description,
                priority: task.priority,
                assignee: task.assignee,
                status: task.status
            }
        };
    });
}

/**
 * تحديث التقويم
 */
function updateCalendar() {
    if (AppState.currentCalendar) {
        AppState.currentCalendar.refetchEvents();
    }
}

/**
 * تهيئة المخططات البيانية
 */
function initCharts() {
    // إحصائيات المهام للرسم
    const totalTasks = AppState.tasks.length;
    const completedTasks = AppState.tasks.filter(t => t.status === 'completed').length;
    const inProgressTasks = AppState.tasks.filter(t => t.status === 'in-progress').length;
    const pendingTasks = AppState.tasks.filter(t => t.status === 'pending').length;

    // إعدادات افتراضية للخطوط
    Chart.defaults.font.family = 'Tajawal';
    Chart.defaults.color = 'var(--text-secondary)';

    // مخطط معدل الإنجاز
    const completionCtx = document.getElementById('completionChart')?.getContext('2d');
    if (completionCtx) {
        new Chart(completionCtx, {
            type: 'line',
            data: {
                labels: ['الأسبوع 1', 'الأسبوع 2', 'الأسبوع 3', 'الأسبوع 4'],
                datasets: [{
                    label: 'معدل الإنجاز %',
                    data: [15, 30, 55, 75],
                    borderColor: '#0ea5e9',
                    backgroundColor: 'rgba(14, 165, 233, 0.15)',
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: '#ffffff',
                    pointBorderColor: '#0ea5e9',
                    pointBorderWidth: 2,
                    pointRadius: 4,
                    pointHoverRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'rgba(15, 23, 42, 0.95)',
                        titleFont: { family: 'Tajawal', size: 14, weight: '700' },
                        bodyFont: { family: 'Tajawal', size: 13 },
                        padding: 12,
                        cornerRadius: 10,
                        borderWidth: 1,
                        borderColor: 'rgba(255, 255, 255, 0.1)'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: { color: 'rgba(255, 255, 255, 0.05)' }
                    },
                    x: {
                        grid: { display: false }
                    }
                }
            }
        });
    }

    // مخطط الإنتاجية
    const productivityCtx = document.getElementById('productivityChart')?.getContext('2d');
    if (productivityCtx) {
        new Chart(productivityCtx, {
            type: 'bar',
            data: {
                labels: ['الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت', 'الأحد'],
                datasets: [{
                    label: 'المهام المكتملة',
                    data: [12, 15, 18, 10, 14, 6, 4],
                    backgroundColor: 'rgba(30, 58, 138, 0.8)',
                    hoverBackgroundColor: 'rgba(14, 165, 233, 0.9)',
                    borderRadius: 6,
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'rgba(15, 23, 42, 0.9)',
                        padding: 12,
                        cornerRadius: 8
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(255, 255, 255, 0.05)' }
                    },
                    x: {
                        grid: { display: false }
                    }
                }
            }
        });
    }

    // مخطط حالة المهام
    const taskStatusCtx = document.getElementById('taskStatusChart')?.getContext('2d');
    if (taskStatusCtx) {
        new Chart(taskStatusCtx, {
            type: 'doughnut',
            data: {
                labels: ['مكتمل', 'قيد التنفيذ', 'قيد الانتظار'],
                datasets: [{
                    data: [completedTasks, inProgressTasks, pendingTasks],
                    backgroundColor: ['#10b981', '#3b82f6', '#f59e0b'],
                    borderWidth: 0,
                    hoverOffset: 20
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '80%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true,
                            font: { family: 'Tajawal', size: 13, weight: 'bold' },
                            color: 'var(--text-primary)'
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(15, 23, 42, 0.9)',
                        padding: 12,
                        cornerRadius: 8,
                        titleFont: { family: 'Tajawal', size: 14 },
                        bodyFont: { family: 'Tajawal', size: 13 }
                    }
                }
            }
        });
    }

    // مخطط أداء الفريق
    const teamPerformanceCtx = document.getElementById('teamPerformanceChart')?.getContext('2d');
    if (teamPerformanceCtx) {
        new Chart(teamPerformanceCtx, {
            type: 'radar',
            data: {
                labels: ['الإنتاجية', 'الجودة', 'الالتزام', 'التعاون', 'الإبداع'],
                datasets: [
                    {
                        label: 'متوسط الفريق',
                        data: [85, 90, 80, 75, 88],
                        backgroundColor: 'rgba(14, 165, 233, 0.2)',
                        borderColor: '#0ea5e9',
                        pointBackgroundColor: '#0ea5e9',
                        pointBorderColor: '#fff',
                        pointHoverBackgroundColor: '#fff',
                        pointHoverBorderColor: '#0ea5e9'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        beginAtZero: true,
                        max: 100,
                        pointLabels: {
                            font: { family: 'Tajawal', size: 12 }
                        }
                    }
                },
                plugins: {
                    legend: { display: false }
                }
            }
        });
    }
}


// Event Listeners - مستمعي الأحداث

/**
 * تهيئة جميع مستمعي الأحداث
 */
function initEventListeners() {
    // زر تسجيل الدخول
    elements.loginBtn.addEventListener('click', () => openModal('loginModal'));

    // زر تسجيل الخروج
    if (elements.logoutBtn) {
        elements.logoutBtn.addEventListener('click', () => {
            if (AppState.currentUser) {
                AppState.currentUser.isOnline = false;
            }
            // مسح الجلسة - Clear session
            clearUserSession();
            updateUI();
            showNotification('تم تسجيل الخروج بنجاح. نراك قريباً!', 'success');
        });
    }

    // القائمة المنسدلة للمستخدم
    if (elements.userTrigger) {
        elements.userTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            elements.userDropdownMenu.classList.toggle('active');
        });
    }

    // إغلاق المنيو عند النقر خارجها
    document.addEventListener('click', () => {
        if (elements.userDropdownMenu) elements.userDropdownMenu.classList.remove('active');
    });

    // فتح الملف الشخصي
    if (elements.openProfileBtn) {
        elements.openProfileBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openProfileModal();
        });
    }

    // فتح الإعدادات
    if (elements.openSettingsBtn) {
        elements.openSettingsBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal('settingsModal');
        });
    }

    // أزرار تسجيل الدخول الاجتماعي
    if (elements.googleLoginBtn) {
        elements.googleLoginBtn.addEventListener('click', () => {
            showNotification('تسجيل الدخول عبر Google غير متاح حالياً في النسخة التجريبية', 'info');
        });
    }
    if (elements.githubLoginBtn) {
        elements.githubLoginBtn.addEventListener('click', () => {
            showNotification('تسجيل الدخول عبر GitHub غير متاح حالياً في النسخة التجريبية', 'info');
        });
    }
    if (elements.facebookLoginBtn) {
        elements.facebookLoginBtn.addEventListener('click', () => {
            showNotification('تسجيل الدخول عبر Facebook غير متاح حالياً في النسخة التجريبية', 'info');
        });
    }

    // رفع صورة الملف الشخصي
    if (elements.profileImageInput) {
        elements.profileImageInput.addEventListener('change', handleProfileImageUpload);
    }

    // حفظ الملف الشخصي
    if (elements.profileForm) {
        elements.profileForm.addEventListener('submit', handleProfileUpdate);
    }

    // زر لوحة المشرف
    elements.adminPanelBtn.addEventListener('click', () => {
        renderAdminUsersList();
        elements.adminPanel.classList.add('active');
    });

    // زر إغلاق لوحة المشرف
    elements.adminClose.addEventListener('click', () => {
        elements.adminPanel.classList.remove('active');
    });

    // زر تغيير الثيم
    elements.themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        document.body.classList.toggle('light-mode');

        // تحديث نص النسب المئوية في المهام
        document.querySelectorAll('.task-progress-circle span').forEach(span => {
            updateProgressText(span);
        });

        // تحديث التقويم إذا كان موجوداً
        if (AppState.currentCalendar) {
            AppState.currentCalendar.render();
        }
    });

    // زر تغيير اللغة
    if (elements.languageToggle) {
        elements.languageToggle.addEventListener('click', () => {
            switchLanguage();
        });
    }

    // زر فتح القائمة الجانبية
    elements.sidebarTrigger.addEventListener('click', () => {
        toggleSidebar();
    });

    // زر إغلاق القائمة الجانبية
    elements.sidebarClose.addEventListener('click', () => {
        closeSidebar();
    });

    // إغلاق القائمة عند النقر على الخلفية
    if (elements.sidebarBackdrop) {
        elements.sidebarBackdrop.addEventListener('click', () => {
            closeSidebar();
        });
    }

    // إغلاق القائمة عند الضغط على ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && elements.sidebar.classList.contains('active')) {
            closeSidebar();
        }
    });

    // روابط القائمة الجانبية
    elements.sidebarLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = link.getAttribute('data-page');
            switchPage(pageId);
            // إغلاق القائمة بعد التنقل
            if (window.innerWidth <= 1024) closeSidebar();
        });
    });

    // روابط الفوتر
    document.querySelectorAll('.footer-links a[data-page]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = link.getAttribute('data-page');
            switchPage(pageId);
            // إغلاق القائمة بعد التنقل
            if (window.innerWidth <= 1024) closeSidebar();
        });
    });

    // زر البدء
    elements.getStartedBtn.addEventListener('click', () => {
        if (!AppState.isLoggedIn) {
            openModal('loginModal');
        } else {
            switchPage('tasks');
        }
    });

    // زر مشاهدة العرض التوضيحي
    // يفتح في تبويب جديد مع رابط placeholder (اتركه فارغاً ثم أضف رابط اليوتيوب لاحقاً)
    elements.watchDemoBtn.addEventListener('click', () => {
        const url = CONFIG.DEMO_YOUTUBE_URL;
        window.open(url || '', '_blank', 'noopener,noreferrer');
    });

    // زر النسخة المميزة
    elements.premiumBtn.addEventListener('click', () => {
        switchPage('pricing');
    });

    // زر إضافة مهمة جديدة
    elements.addNewTaskBtn.addEventListener('click', () => openModal('addTaskModal'));

    // زر إضافة مهمة من الأعمدة
    elements.addTodoTask.addEventListener('click', () => {
        openModal('addTaskModal');
        document.getElementById('taskPriority').value = 'medium';
    });

    elements.addInProgressTask.addEventListener('click', () => {
        openModal('addTaskModal');
        document.getElementById('taskPriority').value = 'high';
    });

    elements.addDoneTask.addEventListener('click', () => {
        openModal('addTaskModal');
        document.getElementById('taskPriority').value = 'low';
    });

    // تبديل عرض المهام (لوحة / قائمة)
    if (elements.tasksViewToggle) {
        elements.tasksViewToggle.querySelectorAll('.view-toggle-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const view = btn.getAttribute('data-view');
                setTasksView(view);
                // إعادة بناء القائمة لضمان تزامن البيانات
                renderTasksList(filterTasks(AppState.tasks));
            });
        });
    }

    if (elements.tasksSearchInput) {
        elements.tasksSearchInput.addEventListener('input', () => {
            renderTasksList(filterTasks(AppState.tasks));
        });
    }

    // زر تصفية المهام
    elements.filterTasksBtn.addEventListener('click', () => {
        elements.taskFilters.style.display = elements.taskFilters.style.display === 'none' ? 'block' : 'none';
    });

    // زر التحكم المتقدم
    elements.advancedControlsBtn.addEventListener('click', () => {
        elements.taskManagementPanel.style.display =
            elements.taskManagementPanel.style.display === 'none' ? 'block' : 'none';
    });

    // زر رفع ملف
    elements.uploadFileBtn.addEventListener('click', () => openModal('uploadFileModal'));

    // زر إنشاء مشروع
    elements.createProjectCard.addEventListener('click', () => {
        if (AppState.isLoggedIn && AppState.currentUser &&
            (AppState.currentUser.role === 'general-manager' ||
                AppState.currentUser.role === 'product-head' ||
                AppState.currentUser.role === 'sales-head' ||
                AppState.currentUser.role === 'marketing-head')) {
            openModal('createProjectModal');
        } else {
            showNotification('فقط المديرين يمكنهم إنشاء مشاريع جديدة', 'error');
        }
    });

    // زر الدردشة العائم
    elements.chatFloatBtn.addEventListener('click', () => {
        switchPage('chat');
    });

    // زر إضافة مهمة فرعية
    elements.addSubtaskBtn.addEventListener('click', () => {
        const subtaskInput = document.createElement('div');
        subtaskInput.className = 'form-group';
        subtaskInput.innerHTML = '<input type="text" class="form-control subtask-input" placeholder="أدخل مهمة فرعية">';
        elements.subtasksContainer.appendChild(subtaskInput);
    });

    // زر إضافة مهمة فرعية في التعديل
    elements.editAddSubtaskBtn.addEventListener('click', () => {
        const inputValue = elements.editSubtaskInput.value.trim();
        if (inputValue) {
            const subtaskItem = document.createElement('div');
            subtaskItem.className = 'subtask-input-group';
            subtaskItem.innerHTML = `
                        <input type="text" class="subtask-input" value="${inputValue}">
                        <button type="button" class="btn btn-danger remove-subtask">
                            <i class="fas fa-trash"></i>
                        </button>
                    `;
            elements.editSubtasksContainer.appendChild(subtaskItem);
            elements.editSubtaskInput.value = '';
        }
    });

    // زر تسجيل الدخول من النافذة المنبثقة
    elements.showRegister.addEventListener('click', (e) => {
        e.preventDefault();
        closeModal('loginModal');
        openModal('registerModal');
    });

    // زر إنشاء حساب من النافذة المنبثقة
    elements.showLogin.addEventListener('click', (e) => {
        e.preventDefault();
        closeModal('registerModal');
        openModal('loginModal');
    });

    // أزرار إغلاق النوافذ المنبثقة
    elements.modalCloses.forEach(btn => {
        btn.addEventListener('click', function () {
            const modalId = this.getAttribute('data-modal');
            closeModal(modalId);
        });
    });

    // إغلاق النوافذ المنبثقة بالنقر خارجها
    document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.addEventListener('click', function (e) {
            if (e.target === this) {
                const modalId = this.id;
                closeModal(modalId);
            }
        });
    });

    // فرم تسجيل الدخول
    elements.loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const formData = new FormData(this);
        const email = formData.get('email');
        const password = formData.get('password');

        // البحث عن المستخدم
        const user = AppState.users.find(u => u.email === email && u.password === password);

        if (user) {
            AppState.currentUser = user;
            AppState.isLoggedIn = true;

            // تحديد إذا كان مديراً
            if (user.role === 'general-manager' ||
                user.role === 'product-head' ||
                user.role === 'sales-head' ||
                user.role === 'marketing-head') {
                AppState.isAdmin = true;
                AppState.isManager = true;
            }

            // تحديث حالة الاتصال
            user.isOnline = true;

            // حفظ الجلسة - Save session
            saveUserSession();

            closeModal('loginModal');
            updateUI();
            showNotification(`مرحباً ${user.name}!`, 'success');
        } else {
            showNotification('البريد الإلكتروني أو كلمة المرور غير صحيحة', 'error');
        }
    });

    // فرم إنشاء حساب جديد
    elements.registerForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const formData = new FormData(this);
        const fullname = formData.get('fullname');
        const email = formData.get('email');
        const position = formData.get('position');
        const password = formData.get('password');
        const confirmPassword = formData.get('confirmPassword');

        if (password !== confirmPassword) {
            showNotification('كلمات المرور غير متطابقة', 'error');
            return;
        }

        // التحقق إذا كان البريد الإلكتروني مستخدم مسبقاً
        const existingUser = AppState.users.find(u => u.email === email);
        if (existingUser) {
            showNotification('البريد الإلكتروني مستخدم مسبقاً', 'error');
            return;
        }

        // إنشاء مستخدم جديد
        const newUser = {
            id: AppState.users.length + 1,
            name: fullname,
            email: email,
            role: 'member', // دور افتراضي للموظفين الجدد
            position: 'موظف جديد', // مسمى افتراضي لضمان الأمان
            avatar: fullname.charAt(0).toUpperCase(),
            password: password,
            tasksCompleted: 0,
            efficiency: 85,
            isOnline: true
        };

        AppState.users.push(newUser);
        AppState.currentUser = newUser;
        AppState.isLoggedIn = true;

        // حفظ الجلسة - Save session
        saveUserSession();

        closeModal('registerModal');
        updateUI();
        showNotification(`تم إنشاء حسابك بنجاح! مرحباً ${fullname}`, 'success');
    });

    // فرم إضافة مهمة جديدة
    elements.taskForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const formData = new FormData(this);

        // جمع المهام الفرعية
        const subtaskInputs = elements.subtasksContainer.querySelectorAll('.subtask-input');
        const subtasks = Array.from(subtaskInputs)
            .map(input => input.value.trim())
            .filter(text => text !== '')
            .map((text, index) => ({
                id: index + 1,
                text: text,
                completed: false
            }));

        const newTask = {
            id: AppState.tasks.length + 1,
            title: formData.get('title'),
            description: formData.get('description'),
            priority: formData.get('priority'),
            dueDate: formData.get('dueDate'),
            assignee: formData.get('assignee'),
            requiredPeople: parseInt(formData.get('requiredPeople')),
            estimatedTime: parseInt(formData.get('estimatedTime')),
            status: 'pending',
            progress: 0,
            column: 'todo',
            subtasks: subtasks,
            attachments: [],
            createdBy: AppState.currentUser ? AppState.currentUser.name : 'زائر',
            assignee: formData.get('assignee') === 'me' && AppState.currentUser ? AppState.currentUser.name : formData.get('assignee'),
            createdDate: new Date().toISOString().split('T')[0]
        };
        newTask.progress = getTaskProgressFromSubtasks(newTask);
        if (newTask.progress === 100) { newTask.status = 'completed'; newTask.column = 'done'; }
        else if (newTask.progress > 0) { newTask.status = 'in-progress'; newTask.column = 'in-progress'; }

        AppState.tasks.push(newTask);

        closeModal('addTaskModal');
        displayTasks();
        updateStats();
        updateReportStats();
        updateCalendar();
        showNotification('تم إضافة المهمة بنجاح!', 'success');
    });

    // فرم تعديل المهمة
    elements.editTaskForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const taskId = parseInt(document.getElementById('editTaskId').value);
        const task = AppState.tasks.find(t => t.id === taskId);

        if (!task) return;

        // تحديث معلومات المهمة
        task.title = document.getElementById('editTaskTitle').value;
        task.description = document.getElementById('editTaskDescription').value;
        task.priority = document.getElementById('editTaskPriority').value;
        task.dueDate = document.getElementById('editTaskDueDate').value;
        task.assignee = document.getElementById('editTaskAssignee').value;

        // تحديث المهام الفرعية
        const subtaskInputs = elements.editSubtasksContainer.querySelectorAll('.subtask-input');
        task.subtasks = Array.from(subtaskInputs)
            .map(input => ({
                id: task.subtasks.length + 1,
                text: input.value.trim(),
                completed: false
            }))
            .filter(subtask => subtask.text !== '');

        updateTaskProgress(task);
        closeModal('editTaskModal');
        updateCalendar();

        showNotification('تم تحديث المهمة بنجاح!', 'success');
    });

    // زر حذف المهمة
    elements.deleteTaskBtn.addEventListener('click', function () {
        const taskId = parseInt(document.getElementById('editTaskId').value);
        const task = AppState.tasks.find(t => t.id === taskId);

        if (!task) return;

        if (confirm(`هل أنت متأكد من حذف المهمة: ${task.title}؟`)) {
            const index = AppState.tasks.findIndex(t => t.id === taskId);
            if (index !== -1) {
                AppState.tasks.splice(index, 1);
                closeModal('editTaskModal');
                displayTasks();
                updateStats();
                updateReportStats();
                updateCalendar();
                showNotification('تم حذف المهمة بنجاح!', 'success');
            }
        }
    });

    // فرم إنشاء مشروع
    elements.createProjectForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const formData = new FormData(this);

        const newProject = {
            id: AppState.projects.length + 1,
            name: formData.get('projectName'),
            description: formData.get('projectDescription'),
            startDate: formData.get('startDate'),
            endDate: formData.get('endDate'),
            budget: formData.get('budget') || null,
            team: formData.getAll('projectTeam'),
            tasks: []
        };

        AppState.projects.push(newProject);

        closeModal('createProjectModal');
        loadProjects();

        showNotification('تم إنشاء المشروع بنجاح!', 'success');
    });

    // فرم رفع ملف
    elements.uploadFileForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const formData = new FormData(this);

        const newFile = {
            id: AppState.files.length + 1,
            name: formData.get('fileName'),
            description: formData.get('fileDescription'),
            size: '0 MB',
            date: new Date().toISOString().split('T')[0],
            type: 'file',
            category: formData.get('category'),
            uploadedBy: AppState.currentUser ? AppState.currentUser.name : 'زائر'
        };

        AppState.files.push(newFile);

        closeModal('uploadFileModal');
        loadFiles();

        showNotification('تم رفع الملف بنجاح!', 'success');
    });

    // فرم الدردشة الجماعية
    elements.teamChatForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const messageText = elements.teamChatInput.value.trim();

        if (messageText) {
            // Use current user or Guest
            const user = AppState.currentUser || { id: 999, name: 'زائر', avatar: 'ز' };

            const newMessage = {
                id: Date.now(), // Unique ID
                sender: user.name,
                avatar: user.avatar,
                content: messageText,
                time: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' }),
                senderId: user.id,
                type: 'user' // or 'me' implicitly
            };

            // Add locally
            AppState.chatMessages.push(newMessage);
            addChatMessage(newMessage);

            // Broadcast to others
            chatChannel.postMessage({
                type: 'new_message',
                payload: newMessage
            });

            // Save to LocalStorage (Persistence)
            saveChatToLocalStorage(newMessage);

            elements.teamChatInput.value = '';
        } else if (!AppState.currentUser) {
            showNotification('الرجاء تسجيل الدخول للمشاركة في الدردشة', 'warning');
        }
    });

    // فرم المساعد الذكي
    elements.aiChatForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const question = elements.aiChatInput.value.trim();

        if (question) {
            // إضافة سؤال المستخدم
            const userMessage = {
                sender: 'user',
                content: question,
                time: new Date().toLocaleTimeString('ar-SA')
            };

            AppState.aiChatMessages.push(userMessage);
            addAIMessage(userMessage);

            // إضافة إجابة الذكاء الاصطناعي بعد تأخير قصير
            setTimeout(() => {
                const randomResponse = AppState.aiResponses[Math.floor(Math.random() * AppState.aiResponses.length)];
                const aiMessage = {
                    sender: 'ai',
                    content: randomResponse,
                    time: new Date().toLocaleTimeString('ar-SA')
                };

                AppState.aiChatMessages.push(aiMessage);
                addAIMessage(aiMessage);
            }, 1000);

            elements.aiChatInput.value = '';
        }
    });

    // زر تطبيق فلاتر المهام
    elements.applyFiltersBtn.addEventListener('click', () => {
        AppState.taskFilters = {
            status: elements.filterStatus.value,
            priority: elements.filterPriority.value,
            dueDate: elements.filterDueDate.value,
            assignee: elements.filterAssignee.value
        };

        displayTasks();
        showNotification('تم تطبيق الفلاتر بنجاح', 'success');
    });

    // زر مسح فلاتر المهام
    elements.clearFiltersBtn.addEventListener('click', () => {
        elements.filterStatus.value = 'all';
        elements.filterPriority.value = 'all';
        elements.filterDueDate.value = 'all';
        elements.filterAssignee.value = 'all';

        AppState.taskFilters = {
            status: 'all',
            priority: 'all',
            dueDate: 'all',
            assignee: 'all'
        };

        displayTasks();
        showNotification('تم مسح الفلاتر', 'info');
    });

    // أزرار تصفية التقارير
    elements.dailyReportBtn.addEventListener('click', () => {
        showNotification('جاري تحميل التقرير اليومي...', 'info');
        setTimeout(() => {
            showNotification('تم تحديث التقرير اليومي', 'success');
        }, 1000);
    });

    elements.weeklyReportBtn.addEventListener('click', () => {
        showNotification('جاري تحميل التقرير الأسبوعي...', 'info');
        setTimeout(() => {
            showNotification('تم تحديث التقرير الأسبوعي', 'success');
        }, 1000);
    });

    elements.monthlyReportBtn.addEventListener('click', () => {
        showNotification('جاري تحميل التقرير الشهري...', 'info');
        setTimeout(() => {
            showNotification('تم تحديث التقرير الشهري', 'success');
        }, 1000);
    });

    // أزرار العمليات الجماعية
    elements.executeBulkAction.addEventListener('click', () => {
        const selectedTaskIds = Array.from(elements.bulkTaskSelect.selectedOptions).map(option => parseInt(option.value));
        const action = elements.bulkActionSelect.value;

        if (selectedTaskIds.length === 0) {
            showNotification('لم تقم باختيار أي مهام', 'error');
            return;
        }

        switch (action) {
            case 'complete':
                selectedTaskIds.forEach(taskId => {
                    const task = AppState.tasks.find(t => t.id === taskId);
                    if (task) {
                        task.status = 'completed';
                        task.progress = 100;
                        task.column = 'done';
                    }
                });
                showNotification(`تم إكمال ${selectedTaskIds.length} مهام`, 'success');
                break;

            case 'delete':
                AppState.tasks = AppState.tasks.filter(task => !selectedTaskIds.includes(task.id));
                showNotification(`تم حذف ${selectedTaskIds.length} مهام`, 'success');
                break;

            case 'move':
                // يمكن إضافة نافذة منبثقة لاختيار العمود الهدف
                showNotification('ميزة نقل المهام قيد التطوير', 'info');
                break;

            case 'assign':
                showNotification('ميزة تعيين المسؤول قيد التطوير', 'info');
                break;
        }

        displayTasks();
        updateReportStats();
        updateCalendar();
    });

    // حدث التمرير لتأثير الهيدر
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            elements.header.classList.add('scrolled');
        } else {
            elements.header.classList.remove('scrolled');
        }
    });
}

/* Calendar Functions - دوال التقويم */
function initCalendar() {
    const calendarEl = document.getElementById('calendar');
    if (!calendarEl) return;

    // Destroy existing if any to avoid duplicates
    if (AppState.currentCalendar) {
        AppState.currentCalendar.destroy();
    }

    const lang = AppState.currentLanguage;
    const direction = lang === 'ar' ? 'rtl' : 'ltr';

    try {
        AppState.currentCalendar = new FullCalendar.Calendar(calendarEl, {
            locale: lang === 'ar' ? 'ar' : 'en',
            direction: direction,
            initialView: 'dayGridMonth',
            headerToolbar: {
                left: direction === 'rtl' ? 'next,prev today' : 'prev,next today',
                center: 'title',
                right: 'dayGridMonth,timeGridWeek,timeGridDay'
            },
            themeSystem: 'standard',
            height: 'auto',
            events: getCalendarEvents(),
            eventClick: function (info) {
                const taskId = parseInt(info.event.id);
                if (!isNaN(taskId)) showTaskDetails(taskId);
            },
            eventContent: function (arg) {
                // Ensure title is translated
                const title = t(arg.event.title);
                return {
                    html: `<div class="fc-event-main-frame">
                             <div class="fc-event-title-container">
                               <div class="fc-event-title fc-sticky">${title}</div>
                             </div>
                           </div>`
                };
            }
        });

        AppState.currentCalendar.render();
    } catch (e) {
        console.error('Calendar initialization failed:', e);
    }
}

function updateCalendar() {
    if (AppState.currentCalendar) {
        const lang = AppState.currentLanguage;
        AppState.currentCalendar.setOption('locale', lang === 'ar' ? 'ar' : 'en');
        AppState.currentCalendar.setOption('direction', lang === 'ar' ? 'rtl' : 'ltr');

        // Update Toolbar direction
        AppState.currentCalendar.setOption('headerToolbar', {
            left: lang === 'ar' ? 'next,prev today' : 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek,timeGridDay'
        });

        AppState.currentCalendar.removeAllEvents();
        AppState.currentCalendar.addEventSource(getCalendarEvents());
    } else {
        initCalendar();
    }
}

function getCalendarEvents() {
    if (!AppState.tasks) return [];
    return AppState.tasks.map(task => {
        let color = '#4f46e5'; // Default primary
        if (task.priority === 'high') color = '#ef4444'; // Red
        else if (task.priority === 'medium') color = '#f59e0b'; // Amber

        if (task.status === 'completed') color = '#10b981'; // Green

        return {
            id: task.id,
            title: task.title,
            start: task.dueDate,
            backgroundColor: color,
            borderColor: color,
            allDay: true
        };
    });
}

// Initialize Application - تهيئة التطبيق

/**
 * تهيئة التطبيق
 */
function initApp() {
    // تحميل تفضيلات اللغة - Load language preference
    const savedLang = localStorage.getItem('appLanguage');
    if (savedLang && (savedLang === 'ar' || savedLang === 'en')) {
        AppState.currentLanguage = savedLang;
        const htmlElement = document.documentElement;
        htmlElement.setAttribute('lang', savedLang);
        htmlElement.setAttribute('dir', savedLang === 'ar' ? 'rtl' : 'ltr');
    }

    // تحميل جلسة المستخدم - Load user session first
    loadUserSession();

    // تهيئة مستمعي الأحداث
    initEventListeners();

    // تطبيق الترجمات بناءً على اللغة المحفوظة
    applyTranslations();

    // تحديث نص زر اللغة
    const langText = document.getElementById('currentLangText');
    if (langText) {
        langText.textContent = t('current_lang');
    }

    // تهيئة قناة الدردشة
    chatChannel.onmessage = (event) => {
        if (event.data.type === 'new_message') {
            const msg = event.data.payload;
            // Check if message already exists (to avoiddups if logic overlaps)
            if (!AppState.chatMessages.find(m => m.id === msg.id)) {
                AppState.chatMessages.push(msg);
                addChatMessage(msg);
                // Save incomings to local storage too to keep sync
                saveChatToLocalStorage(msg);
            }
        }
    };

    // Load Chat History
    loadChatHistory();

    // مزامنة الشعارات (الهيدر + الفوتر)
    syncBrandLogos();

    // تحديث واجهة المستخدم
    updateUI();

    // تحميل أعضاء الفريق (يظهرون دائماً)
    updateTeamMembers();

    // تحديث الإحصائيات الأولية
    updateStats();
    updateReportStats();

    // إظهار إشعار ترحيبي
    setTimeout(() => {
        showNotification('مرحباً بك في نظام Al-Qaed لإدارة المهام', 'info', 3000);
    }, 1000);
}

// بدء التطبيق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', initApp);