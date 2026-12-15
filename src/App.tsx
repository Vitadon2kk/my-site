import React, { useState, useEffect, useMemo, useRef } from 'react';

// ============================================================================
// 1. КЛЮЧІ СХОВИЩА, СЛОВНИК ПЕРЕКЛАДІВ (UK / EN) ТА ПАЛІТРИ КАРТОК
// ============================================================================
const USERS_KEY = 'tm_users';
const SESSION_KEY = 'tm_current_user';
const REVIEWS_KEY = 'tm_reviews_v1';
const LANG_KEY = 'tm_lang';
const THEME_KEY = 'editorial_task_theme_v1';

const I18N = {
  uk: {
    appTitle: 'Діловодство',
    editionBadge: 'РЕД. 2026',
    themePaper: 'СВІТЛА',
    themeBlueprint: 'ТЕМНА',
    themeToggleTitle: 'Перемкнути світлу або темну тему',
    navTasks: '01. Завдання',
    navKanban: '02. Канбан',
    navAnalytics: '03. Аналітика та Архів',
    navReviews: '04. Відгуки',
    savedStatus: "ЗБЕРЕЖЕНО В ПАМ'ЯТІ",
    updatedStatus: 'ОНОВЛЕНО...',
    logoutBtn: 'Вийти',
    loginHeaderBtn: 'Увійти',
    guestName: 'Гість',
    // Авторизація
    authFormCode: 'ФОРМА ДОПУСКУ // №04-А',
    authMainTitle: 'Особистий кабінет',
    authTabLogin: 'Вхід',
    authTabRegister: 'Реєстрація',
    authLoginLabel: 'Логін або Email *',
    authPassLabel: 'Пароль *',
    authNameLabel: "Ім'я співробітника / Відображуване ім'я *",
    authPassCreateLabel: 'Придумайте пароль (мін. 4 символи) *',
    authSubmitLogin: 'Відкрити журнал →',
    authSubmitRegister: 'Створити обліковий запис →',
    authGuestBtn: 'Продовжити як Гість (Чистий аркуш)',
    authPrivacyNote: 'Облікові записи та завдання зберігаються локально у вашому браузері.',
    authErrEmpty: "Заповніть усі обов'язкові поля",
    authErrNotFound: 'Невірний логін або пароль',
    authErrExists: 'Користувач із таким логіном уже існує',
    authErrShortPass: 'Пароль має містити щонайменше 4 символи',
    toastWelcome: 'Ласкаво просимо, ',
    toastRegistered: 'Акаунт створено! Ласкаво просимо, ',
    toastGuest: 'Вхід виконано в гостьовому режимі',
    toastLoggedOut: 'Ви вийшли з облікового запису',
    // Форма завдань
    newEntryHeading: '+ НОВИЙ ЗАПИС ДО ЖУРНАЛУ',
    enterHint: 'ENTER ДЛЯ ШВИДКОГО ВВЕДЕННЯ',
    labelTaskTitle: 'Суть завдання *',
    placeholderTaskTitle: 'Наприклад: Підготувати звіт за квартал...',
    labelCategory: 'Розділ',
    labelPriority: 'Пріоритет',
    labelDue: 'Термін до',
    labelCardColor: 'Колір картки',
    btnAddTask: 'Внести',
    // Категорії та Пріоритети
    catWork: 'Робота',
    catPersonal: 'Особисте',
    catStudy: 'Навчання',
    catUrgent: 'Терміново',
    prioHighOpt: 'Високий [!]',
    prioMedOpt: 'Середній [•]',
    prioLowOpt: 'Низький [–]',
    prioHighBadge: 'ВИСОКИЙ',
    prioMedBadge: 'СЕРЕДНІЙ',
    prioLowBadge: 'НИЗЬКИЙ',
    prioHighShort: 'Високий',
    prioMedShort: 'Середній',
    prioLowShort: 'Низький',
    // Фільтри та Пошук
    filterPriorityLabel: 'Пріоритет:',
    filterAll: 'Усі',
    placeholderSearch: 'Пошук за текстом...',
    sortManual: 'Сорт: Вручну',
    sortPriority: 'Сорт: За пріоритетом',
    sortDue: 'Сорт: За терміном',
    sortNewest: 'Сорт: Спочатку нові',
    currentTasksHeading: 'Поточні доручення',
    clickPrioHint: 'Натисніть на пріоритет, щоб змінити його',
    reorderHint: 'Перетягуйте картки або використовуйте ↑/↓',
    emptyListTitle: 'Журнал поки порожній',
    emptyListDesc: 'У вас ще немає записаних завдань. Внесіть перше доручення у форму вище.',
    badgeInProgress: 'У РОБОТІ',
    today: 'Сьогодні',
    tomorrow: 'Завтра',
    overdue: 'прострочено',
    // Редагування, закріплення та колір
    btnEditShort: 'Редагувати',
    btnSaveShort: 'Зберегти',
    btnCancelShort: 'Скасувати',
    btnClearDate: 'Очистити',
    editHotkeysHint: 'Enter — зберегти, Esc — скасувати',
    toastUpdated: 'Завдання оновлено ✓',
    pinTaskHint: 'Закріпити завдання зверху',
    unpinTaskHint: 'Відкріпити завдання',
    pinnedBadge: 'ЗАКРІПЛЕНО',
    toastPinned: 'Завдання закріплено зверху 📌',
    toastUnpinned: 'Завдання відкріплено',
    moveUpHint: 'Перемістити вище',
    moveDownHint: 'Перемістити нижче',
    toastReordered: 'Порядок завдань оновлено',
    cardColorHint: 'Змінити колір фону картки',
    toastColorChanged: 'Колір картки оновлено 🎨',
    // Канбан
    kanbanTitle: 'Робоча дошка процесів',
    kanbanSubtitle: 'Перетягуйте картки для зміни статусу чи порядку або використовуйте кнопки',
    kanbanAddBtn: '+ Додати завдання',
    colTodo: 'У черзі',
    colInProgress: 'У роботі',
    colDone: 'Готово',
    kanbanEmpty: 'Порожньо',
    btnDeleteShort: 'Видалити',
    // Аналітика та Архів
    statTotalLabel: 'Усього записів',
    statDoneLabel: 'Виконано',
    statRateLabel: 'Коефіцієнт ККД',
    statUrgentLabel: 'Термінових (Високий)',
    chartPrioTitle: 'Розподіл активних за пріоритетом',
    chartCatTitle: 'Навантаження за розділами (усі завдання)',
    pcsUnit: 'шт.',
    archiveTitle: 'Архів виконаних доручень',
    archiveSubtitle: 'Завершені завдання можна повернути в роботу або видалити назавжди',
    btnClearArchive: 'Очистити архів',
    btnConfirmClear: 'Точно видалити всі?',
    archiveEmpty: 'Архів порожній. Виконані завдання автоматично потраплятимуть сюди.',
    btnRestore: 'Повернути',
    // Відгуки
    reviewFormHeading: '+ КНИГА ВІДГУКІВ ТА ПРОПОЗИЦІЙ',
    reviewFormCode: 'ФОРМА №08-ЗЗ',
    labelReviewAuthor: 'Автор запису *',
    placeholderReviewAuthor: "Ваше ім'я...",
    labelReviewTag: 'Рубрика',
    labelReviewRating: 'Оцінка',
    labelReviewText: 'Текст відгуку або пропозиції *',
    placeholderReviewText: 'Поділіться враженнями про роботу журналу або запропонуйте покращення...',
    btnPublishReview: 'Опублікувати відгук →',
    reviewSummaryTitle: 'ЗВЕДЕНИЙ ІНДЕКС ОЦІНОК',
    reviewsTotalPrefix: 'Усього відгуків:',
    filterReviewTagLabel: 'Рубрика:',
    tagUi: 'Інтерфейс / UI',
    tagUx: 'Зручність',
    tagIdea: 'Ідея',
    tagBug: 'Баг-репорт',
    ratingFilterAll: 'Оцінка: Усі',
    reviewsEmptyTitle: 'Відгуків поки немає',
    reviewsEmptyDesc: 'Залиште перший запис у книзі відгуків за допомогою форми вище.',
    toastReviewAdded: 'Відгук опубліковано в журналі',
    toastReviewDeleted: 'Відгук видалено',
    // Сповіщення та підвал
    toastAdded: 'Запис додано до розділу',
    toastDeleted: 'Завдання видалено',
    toastRestored: 'Завдання повернуто до активних',
    toastDone: 'Завдання позначено як виконане ✓',
    toastMoved: 'Переміщено до',
    toastArchiveAlreadyEmpty: 'Архів уже порожній',
    toastArchiveCleared: 'Архів повністю очищено',
    footerLeft: 'ЛОКАЛЬНЕ СХОВИЩЕ АКТИВНЕ // ДАНІ НЕ ПЕРЕДАЮТЬСЯ В МЕРЕЖУ',
    footerRight: 'СИСТЕМА ОБЛІКУ ЗАВДАНЬ'
  },
  en: {
    appTitle: 'Task Ledger',
    editionBadge: 'ED. 2026',
    themePaper: 'LIGHT',
    themeBlueprint: 'DARK',
    themeToggleTitle: 'Switch light or dark theme',
    navTasks: '01. Tasks',
    navKanban: '02. Kanban',
    navAnalytics: '03. Analytics & Archive',
    navReviews: '04. Reviews',
    savedStatus: 'SAVED IN STORAGE',
    updatedStatus: 'UPDATING...',
    logoutBtn: 'Log out',
    loginHeaderBtn: 'Sign in',
    guestName: 'Guest',
    // Auth
    authFormCode: 'ACCESS FORM // №04-A',
    authMainTitle: 'Account Access',
    authTabLogin: 'Sign In',
    authTabRegister: 'Register',
    authLoginLabel: 'Username or Email *',
    authPassLabel: 'Password *',
    authNameLabel: 'Display Name *',
    authPassCreateLabel: 'Create Password (min. 4 chars) *',
    authSubmitLogin: 'Open Ledger →',
    authSubmitRegister: 'Create Account →',
    authGuestBtn: 'Continue as Guest (Clean Slate)',
    authPrivacyNote: 'Accounts and tasks are stored locally in your browser.',
    authErrEmpty: 'Please fill in all required fields',
    authErrNotFound: 'Invalid username or password',
    authErrExists: 'An account with this username already exists',
    authErrShortPass: 'Password must be at least 4 characters',
    toastWelcome: 'Welcome back, ',
    toastRegistered: 'Account created! Welcome, ',
    toastGuest: 'Signed in using Guest mode',
    toastLoggedOut: 'You have been signed out',
    // Task form
    newEntryHeading: '+ NEW LEDGER ENTRY',
    enterHint: 'PRESS ENTER TO SUBMIT',
    labelTaskTitle: 'Task Description *',
    placeholderTaskTitle: 'E.g., Prepare quarterly financial summary...',
    labelCategory: 'Category',
    labelPriority: 'Priority',
    labelDue: 'Due Date',
    labelCardColor: 'Card Color',
    btnAddTask: 'Add',
    // Categories & Priorities
    catWork: 'Work',
    catPersonal: 'Personal',
    catStudy: 'Study',
    catUrgent: 'Urgent',
    prioHighOpt: 'High [!]',
    prioMedOpt: 'Medium [•]',
    prioLowOpt: 'Low [–]',
    prioHighBadge: 'HIGH',
    prioMedBadge: 'MEDIUM',
    prioLowBadge: 'LOW',
    prioHighShort: 'High',
    prioMedShort: 'Medium',
    prioLowShort: 'Low',
    // Filters & Search
    filterPriorityLabel: 'Priority:',
    filterAll: 'All',
    placeholderSearch: 'Search tasks...',
    sortManual: 'Sort: Manual Order',
    sortPriority: 'Sort: By Priority',
    sortDue: 'Sort: By Due Date',
    sortNewest: 'Sort: Newest First',
    currentTasksHeading: 'Active Assignments',
    clickPrioHint: 'Click priority badge to cycle level',
    reorderHint: 'Drag cards or use ↑/↓ buttons',
    emptyListTitle: 'Ledger is empty',
    emptyListDesc: 'You have no tasks yet. Add your first assignment using the form above.',
    badgeInProgress: 'IN PROGRESS',
    today: 'Today',
    tomorrow: 'Tomorrow',
    overdue: 'overdue',
    // Editing, pinning & color
    btnEditShort: 'Edit',
    btnSaveShort: 'Save',
    btnCancelShort: 'Cancel',
    btnClearDate: 'Clear',
    editHotkeysHint: 'Enter to save, Esc to cancel',
    toastUpdated: 'Task updated ✓',
    pinTaskHint: 'Pin task to top',
    unpinTaskHint: 'Unpin task',
    pinnedBadge: 'PINNED',
    toastPinned: 'Task pinned to top 📌',
    toastUnpinned: 'Task unpinned',
    moveUpHint: 'Move up',
    moveDownHint: 'Move down',
    toastReordered: 'Task order updated',
    cardColorHint: 'Change card background color',
    toastColorChanged: 'Card color updated 🎨',
    // Kanban
    kanbanTitle: 'Workflow Kanban Board',
    kanbanSubtitle: 'Drag cards to change status or order, or use card action buttons',
    kanbanAddBtn: '+ New Task',
    colTodo: 'To Do',
    colInProgress: 'In Progress',
    colDone: 'Done',
    kanbanEmpty: 'Empty',
    btnDeleteShort: 'Delete',
    // Analytics & Archive
    statTotalLabel: 'Total Records',
    statDoneLabel: 'Completed',
    statRateLabel: 'Completion Rate',
    statUrgentLabel: 'Urgent (High)',
    chartPrioTitle: 'Active Workload by Priority',
    chartCatTitle: 'Distribution by Category (All)',
    pcsUnit: 'pcs',
    archiveTitle: 'Completed Tasks Archive',
    archiveSubtitle: 'Restore finished items back to active list or delete permanently',
    btnClearArchive: 'Clear Archive',
    btnConfirmClear: 'Confirm Delete All?',
    archiveEmpty: 'Archive is empty. Completed tasks will automatically appear here.',
    btnRestore: 'Restore',
    // Reviews
    reviewFormHeading: '+ FEEDBACK & REVIEWS LOGBOOK',
    reviewFormCode: 'FORM №08-FB',
    labelReviewAuthor: 'Author Name *',
    placeholderReviewAuthor: 'Your name...',
    labelReviewTag: 'Category',
    labelReviewRating: 'Rating',
    labelReviewText: 'Review or Suggestion *',
    placeholderReviewText: 'Share your thoughts on the task ledger or suggest an improvement...',
    btnPublishReview: 'Publish Review →',
    reviewSummaryTitle: 'RATING SUMMARY INDEX',
    reviewsTotalPrefix: 'Total reviews:',
    filterReviewTagLabel: 'Category:',
    tagUi: 'Interface / UI',
    tagUx: 'Usability',
    tagIdea: 'Idea',
    tagBug: 'Bug Report',
    ratingFilterAll: 'Rating: All',
    reviewsEmptyTitle: 'No reviews yet',
    reviewsEmptyDesc: 'Leave the first entry in the feedback logbook using the form above.',
    toastReviewAdded: 'Review published to logbook',
    toastReviewDeleted: 'Review deleted',
    // Toasts & Footer
    toastAdded: 'Entry added to category',
    toastDeleted: 'Task deleted',
    toastRestored: 'Task restored to active list',
    toastDone: 'Task marked as completed ✓',
    toastMoved: 'Moved to',
    toastArchiveAlreadyEmpty: 'Archive is already empty',
    toastArchiveCleared: 'Archive cleared completely',
    footerLeft: 'LOCAL STORAGE ACTIVE // NO DATA SENT OVER NETWORK',
    footerRight: 'TASK LEDGER SYSTEM'
  }
};

const CATEGORY_KEYS = ['Работа', 'Личное', 'Учёба', 'Срочно'];

const CARD_COLOR_PRESETS = [
  {
    id: 'default',
    swatchLight: '#FAF8F5',
    swatchDark: '#1C1F24',
    bgLight: null,
    bgDark: null
  },
  {
    id: 'ochre',
    swatchLight: '#F7E7B4',
    swatchDark: '#3A3118',
    bgLight: '#FDF4D7',
    bgDark: '#2E2714'
  },
  {
    id: 'sage',
    swatchLight: '#DDF0E2',
    swatchDark: '#1D3324',
    bgLight: '#ECF8EF',
    bgDark: '#182A1E'
  },
  {
    id: 'coral',
    swatchLight: '#FADBD5',
    swatchDark: '#3B1E1A',
    bgLight: '#FDECE8',
    bgDark: '#2E1714'
  },
  {
    id: 'cobalt',
    swatchLight: '#DCE6FA',
    swatchDark: '#1B2842',
    bgLight: '#EDF3FD',
    bgDark: '#152036'
  },
  {
    id: 'lavender',
    swatchLight: '#EAE0FA',
    swatchDark: '#2A203B',
    bgLight: '#F4EEFD',
    bgDark: '#21192E'
  }
];

function getCardBgColor(colorId, isDark, fallbackColor) {
  const found = CARD_COLOR_PRESETS.find((c) => c.id === colorId);
  if (!found || found.id === 'default') return fallbackColor;
  return isDark ? found.bgDark : found.bgLight;
}

const PRIORITY_META = {
  high: {
    weight: 3,
    dotBg: '#D9381E',
    badgeStyle: {
      borderColor: '#D9381E',
      color: '#D9381E',
      backgroundColor: 'rgba(217, 56, 30, 0.12)'
    }
  },
  medium: {
    weight: 2,
    dotBg: '#D9821E',
    badgeStyle: {
      borderColor: '#D9821E',
      color: '#D9821E',
      backgroundColor: 'rgba(217, 130, 30, 0.12)'
    }
  },
  low: {
    weight: 1,
    dotBg: '#2E6F40',
    badgeStyle: {
      borderColor: '#2E6F40',
      color: '#2E6F40',
      backgroundColor: 'rgba(46, 111, 64, 0.12)'
    }
  }
};

function getOffsetDate(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

function normalizeCategory(rawCat) {
  const map = {
    Work: 'Работа',
    Робота: 'Работа',
    Personal: 'Личное',
    Особисте: 'Личное',
    Study: 'Учёба',
    Навчання: 'Учёба',
    Urgent: 'Срочно',
    Терміново: 'Срочно'
  };
  return map[rawCat] || rawCat || 'Работа';
}

function safeParseJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

// ============================================================================
// 2. ГОЛОВНИЙ КОМПОНЕНТ ЗАСТОСУНКУ
// ============================================================================
export default function App() {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === 'en' ? 'en' : 'uk';
  });

  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem(THEME_KEY) === 'dark';
  });

  const [currentUser, setCurrentUser] = useState(() => {
    return safeParseJson(SESSION_KEY, null);
  });

  const [authMode, setAuthMode] = useState('login');
  const [authError, setAuthError] = useState('');
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [regName, setRegName] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regPassword, setRegPassword] = useState('');

  const [tasks, setTasks] = useState([]);
  const [reviews, setReviews] = useState(() => safeParseJson(REVIEWS_KEY, []));
  const [savePulse, setSavePulse] = useState(false);

  const [currentTab, setCurrentTab] = useState('tasks');
  const [filterPriority, setFilterPriority] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('manual');

  // Форма створення завдання
  const [taskTitle, setTaskTitle] = useState('');
  const [taskCategory, setTaskCategory] = useState('Работа');
  const [taskPriority, setTaskPriority] = useState('medium');
  const [taskDue, setTaskDue] = useState(() => getOffsetDate(1));
  const [taskColor, setTaskColor] = useState('default');
  const titleInputRef = useRef(null);

  // Редагування картки завдання
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editCategory, setEditCategory] = useState('Работа');
  const [editPriority, setEditPriority] = useState('medium');
  const [editDue, setEditDue] = useState('');
  const [editColor, setEditColor] = useState('default');

  // Швидкий вибір кольору картки
  const [colorPickerTaskId, setColorPickerTaskId] = useState(null);

  // Drag & Drop стан
  const [draggedTaskId, setDraggedTaskId] = useState(null);
  const [dragOverTaskId, setDragOverTaskId] = useState(null);
  const [dragOverCol, setDragOverCol] = useState(null);

  // Архів
  const [confirmClearArchive, setConfirmClearArchive] = useState(false);

  // Відгуки
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewTag, setReviewTag] = useState('ui');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [reviewTagFilter, setReviewTagFilter] = useState('all');
  const [reviewRatingFilter, setReviewRatingFilter] = useState('all');

  // Годинник і сповіщення
  const [now, setNow] = useState(() => new Date());
  const [toasts, setToasts] = useState([]);

  const t = I18N[lang];

  const palette = useMemo(() => {
    if (isDark) {
      return {
        bg: '#141619',
        card: '#1C1F24',
        surface: '#252930',
        ink: '#ECEAE4',
        muted: '#94928C',
        dotPattern: 'radial-gradient(#383C42 0.75px, transparent 0.75px)',
        shadowHard: '3px 3px 0px 0px #ECEAE4',
        shadowSm: '2px 2px 0px 0px #ECEAE4'
      };
    }
    return {
      bg: '#F4F1EA',
      card: '#FAF8F5',
      surface: '#EAE5D9',
      ink: '#181818',
      muted: '#5C5A55',
      dotPattern: 'radial-gradient(#181818 0.5px, transparent 0.5px)',
      shadowHard: '3px 3px 0px 0px #181818',
      shadowSm: '2px 2px 0px 0px #181818'
    };
  }, [isDark]);

  const showToast = (message) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 2400);
  };

  useEffect(() => {
    localStorage.setItem(LANG_KEY, lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!currentUser) {
      setTasks([]);
      return;
    }
    const storageKey = `tm_tasks_${currentUser.username || 'guest'}`;
    const saved = safeParseJson(storageKey, null);
    if (Array.isArray(saved)) {
      setTasks(
        saved.map((item) => ({
          ...item,
          pinned: Boolean(item.pinned),
          cardColor: item.cardColor || 'default'
        }))
      );
    } else {
      setTasks([]);
      localStorage.setItem(storageKey, JSON.stringify([]));
    }

    if (!currentUser.isGuest && currentUser.name) {
      setReviewAuthor(currentUser.name);
    } else {
      setReviewAuthor('');
    }
  }, [currentUser]);

  const persistTasks = (nextTasks) => {
    setTasks(nextTasks);
    if (currentUser) {
      const storageKey = `tm_tasks_${currentUser.username || 'guest'}`;
      localStorage.setItem(storageKey, JSON.stringify(nextTasks));
      setSavePulse(true);
      setTimeout(() => setSavePulse(false), 500);
    }
  };

  const persistReviews = (nextReviews) => {
    setReviews(nextReviews);
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(nextReviews));
  };

  const getCategoryLabel = (rawCat) => {
    const norm = normalizeCategory(rawCat);
    if (norm === 'Работа') return t.catWork;
    if (norm === 'Личное') return t.catPersonal;
    if (norm === 'Учёба') return t.catStudy;
    if (norm === 'Срочно') return t.catUrgent;
    return rawCat;
  };

  const getPriorityLabel = (prioKey) => {
    if (prioKey === 'high') return t.prioHighBadge;
    if (prioKey === 'medium') return t.prioMedBadge;
    return t.prioLowBadge;
  };

  const getReviewTagLabel = (tagKey) => {
    if (tagKey === 'ui') return t.tagUi;
    if (tagKey === 'ux') return t.tagUx;
    if (tagKey === 'idea') return t.tagIdea;
    if (tagKey === 'bug') return t.tagBug;
    return tagKey;
  };

  const formatDueDate = (dateStr) => {
    if (!dateStr) return null;
    const todayStr = getOffsetDate(0);
    const tomorrowStr = getOffsetDate(1);
    if (dateStr === todayStr) return { text: t.today, isOverdue: false };
    if (dateStr === tomorrowStr) return { text: t.tomorrow, isOverdue: false };
    const isOverdue = dateStr < todayStr;
    const [y, m, d] = dateStr.split('-');
    return {
      text: `${d}.${m}.${(y || '').slice(2)}${isOverdue ? ` (${t.overdue})` : ''}`,
      isOverdue
    };
  };

  // ============================================================================
  // 3. АВТОРИЗАЦІЯ
  // ============================================================================
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const cleanUser = loginUsername.trim().toLowerCase();
    if (!cleanUser || !loginPassword) {
      setAuthError(t.authErrEmpty);
      return;
    }
    const users = safeParseJson(USERS_KEY, []);
    const found = users.find((u) => u.username === cleanUser && u.password === loginPassword);
    if (!found) {
      setAuthError(t.authErrNotFound);
      return;
    }
    const sessionUser = { username: found.username, name: found.name, isGuest: false };
    setCurrentUser(sessionUser);
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
    setAuthError('');
    setLoginPassword('');
    showToast(t.toastWelcome + found.name);
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    const cleanName = regName.trim();
    const cleanUser = regUsername.trim().toLowerCase();
    if (!cleanName || !cleanUser || !regPassword) {
      setAuthError(t.authErrEmpty);
      return;
    }
    if (regPassword.length < 4) {
      setAuthError(t.authErrShortPass);
      return;
    }
    const users = safeParseJson(USERS_KEY, []);
    if (users.some((u) => u.username === cleanUser)) {
      setAuthError(t.authErrExists);
      return;
    }
    const nextUsers = [...users, { name: cleanName, username: cleanUser, password: regPassword }];
    localStorage.setItem(USERS_KEY, JSON.stringify(nextUsers));
    localStorage.setItem(`tm_tasks_${cleanUser}`, JSON.stringify([]));

    const sessionUser = { username: cleanUser, name: cleanName, isGuest: false };
    setCurrentUser(sessionUser);
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
    setAuthError('');
    setRegName('');
    setRegUsername('');
    setRegPassword('');
    showToast(t.toastRegistered + cleanName);
  };

  const handleGuestLogin = () => {
    const sessionUser = { username: 'guest', name: t.guestName, isGuest: true };
    setCurrentUser(sessionUser);
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
    setAuthError('');
    showToast(t.toastGuest);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setEditingTaskId(null);
    setColorPickerTaskId(null);
    localStorage.removeItem(SESSION_KEY);
    showToast(t.toastLoggedOut);
  };

  // ============================================================================
  // 4. ОПЕРАЦІЇ З ЗАВДАННЯМИ (CRUD, ЗАКРІПЛЕННЯ, ПЕРЕСТАНОВКА, КОЛІР)
  // ============================================================================
  const handleAddTask = (e) => {
    e.preventDefault();
    const cleanTitle = taskTitle.trim();
    if (!cleanTitle) return;
    const normCat = normalizeCategory(taskCategory);
    const newTask = {
      id: `tsk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: cleanTitle,
      category: normCat,
      priority: taskPriority || 'medium',
      status: 'todo',
      pinned: false,
      cardColor: taskColor || 'default',
      dueDate: taskDue || '',
      createdAt: Date.now()
    };
    const nextTasks = sortBy === 'manual' ? [newTask, ...tasks] : [...tasks, newTask];
    persistTasks(nextTasks);
    setTaskTitle('');
    setTaskColor('default');
    titleInputRef.current?.focus();
    showToast(`${t.toastAdded} «${getCategoryLabel(normCat)}»`);
  };

  const handleDeleteTask = (id) => {
    if (editingTaskId === id) setEditingTaskId(null);
    if (colorPickerTaskId === id) setColorPickerTaskId(null);
    persistTasks(tasks.filter((item) => item.id !== id));
    showToast(t.toastDeleted);
  };

  const handleToggleDone = (id) => {
    const target = tasks.find((item) => item.id === id);
    if (!target) return;
    const isGoingDone = target.status !== 'done';
    const nextTasks = tasks.map((item) =>
      item.id === id ? { ...item, status: isGoingDone ? 'done' : 'todo' } : item
    );
    persistTasks(nextTasks);
    showToast(isGoingDone ? t.toastDone : t.toastRestored);
  };

  const handleTogglePin = (id) => {
    const target = tasks.find((item) => item.id === id);
    if (!target) return;
    const nextPinned = !target.pinned;
    persistTasks(
      tasks.map((item) => (item.id === id ? { ...item, pinned: nextPinned } : item))
    );
    showToast(nextPinned ? t.toastPinned : t.toastUnpinned);
  };

  const handleCyclePriority = (id) => {
    const order = ['low', 'medium', 'high'];
    persistTasks(
      tasks.map((item) => {
        if (item.id !== id) return item;
        const nextIdx = (order.indexOf(item.priority) + 1) % order.length;
        return { ...item, priority: order[nextIdx] };
      })
    );
  };

  const handleSetStatus = (id, newStatus, toastLabel) => {
    const target = tasks.find((item) => item.id === id);
    if (!target || target.status === newStatus) return;
    persistTasks(
      tasks.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
    if (toastLabel) {
      showToast(`${t.toastMoved} «${toastLabel}»`);
    }
  };

  const handleStartEdit = (task) => {
    setColorPickerTaskId(null);
    setEditingTaskId(task.id);
    setEditTitle(task.title);
    setEditCategory(normalizeCategory(task.category || 'Работа'));
    setEditPriority(task.priority || 'medium');
    setEditDue(task.dueDate || '');
    setEditColor(task.cardColor || 'default');
  };

  const handleCancelEdit = () => {
    setEditingTaskId(null);
    setEditTitle('');
    setEditDue('');
    setEditColor('default');
  };

  const handleSaveEdit = (id) => {
    const cleanTitle = editTitle.trim();
    if (!cleanTitle) return;
    const normCat = normalizeCategory(editCategory || 'Работа');
    persistTasks(
      tasks.map((item) =>
        item.id === id
          ? {
              ...item,
              title: cleanTitle,
              category: normCat,
              priority: editPriority || 'medium',
              dueDate: editDue || '',
              cardColor: editColor || 'default'
            }
          : item
      )
    );
    setEditingTaskId(null);
    showToast(t.toastUpdated);
  };

  const handleChangeTaskColor = (id, nextColor) => {
    persistTasks(
      tasks.map((item) => (item.id === id ? { ...item, cardColor: nextColor || 'default' } : item))
    );
    setColorPickerTaskId(null);
    showToast(t.toastColorChanged);
  };

  const handleEditKeyDown = (e, id) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSaveEdit(id);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      handleCancelEdit();
    }
  };

  const swapTasksInList = (sourceId, targetId, notify = false) => {
    if (!sourceId || !targetId || sourceId === targetId) return;
    const sourceIdx = tasks.findIndex((item) => item.id === sourceId);
    const targetIdx = tasks.findIndex((item) => item.id === targetId);
    if (sourceIdx === -1 || targetIdx === -1) return;

    const updated = [...tasks];
    const [moved] = updated.splice(sourceIdx, 1);
    const nextStatus = updated[targetIdx]?.status || moved.status;
    updated.splice(targetIdx, 0, { ...moved, status: nextStatus });

    setSortBy('manual');
    persistTasks(updated);
    if (notify) showToast(t.toastReordered);
  };

  const handleMoveTaskStep = (orderedSubset, taskId, direction) => {
    const idx = orderedSubset.findIndex((item) => item.id === taskId);
    if (idx === -1) return;
    const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= orderedSubset.length) return;
    const neighbor = orderedSubset[swapIdx];
    swapTasksInList(taskId, neighbor.id, true);
  };

  // ============================================================================
  // 5. ФІЛЬТРАЦІЯ, СОРТУВАННЯ ТА АНАЛІТИКА
  // ============================================================================
  const activeTasks = useMemo(
    () => tasks.filter((item) => item.status !== 'done'),
    [tasks]
  );

  const completedTasks = useMemo(
    () => tasks.filter((item) => item.status === 'done'),
    [tasks]
  );

  const visibleTasks = useMemo(() => {
    let list = [...activeTasks];

    if (filterPriority !== 'all') {
      list = list.filter((item) => item.priority === filterPriority);
    }

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          getCategoryLabel(item.category).toLowerCase().includes(q)
      );
    }

    list.sort((a, b) => {
      const pinDiff = (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0);
      if (pinDiff !== 0) return pinDiff;

      if (sortBy === 'manual') {
        return tasks.findIndex((x) => x.id === a.id) - tasks.findIndex((x) => x.id === b.id);
      }
      if (sortBy === 'priority') {
        const diff =
          (PRIORITY_META[b.priority]?.weight || 0) - (PRIORITY_META[a.priority]?.weight || 0);
        return diff !== 0 ? diff : b.createdAt - a.createdAt;
      }
      if (sortBy === 'due') {
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return a.dueDate.localeCompare(b.dueDate);
      }
      return b.createdAt - a.createdAt;
    });

    return list;
  }, [activeTasks, filterPriority, searchQuery, sortBy, tasks, lang]);

  const kanbanByStatus = useMemo(() => {
    const sortCol = (statusKey) =>
      tasks
        .filter((item) => item.status === statusKey)
        .sort((a, b) => {
          const pinDiff = (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0);
          if (pinDiff !== 0) return pinDiff;
          return tasks.findIndex((x) => x.id === a.id) - tasks.findIndex((x) => x.id === b.id);
        });

    return {
      todo: sortCol('todo'),
      inprogress: sortCol('inprogress'),
      done: sortCol('done')
    };
  }, [tasks]);

  const analytics = useMemo(() => {
    const total = tasks.length;
    const done = completedTasks.length;
    const urgentActive = activeTasks.filter((item) => item.priority === 'high').length;
    const rate = total > 0 ? Math.round((done / total) * 100) : 0;

    const activeTotal = activeTasks.length || 1;
    const byPriority = ['high', 'medium', 'low'].map((key) => {
      const count = activeTasks.filter((item) => item.priority === key).length;
      const pct = activeTasks.length > 0 ? Math.round((count / activeTotal) * 100) : 0;
      return { key, count, pct };
    });

    const safeTotal = total || 1;
    const byCategory = CATEGORY_KEYS.map((catKey) => {
      const count = tasks.filter((item) => normalizeCategory(item.category) === catKey).length;
      const pct = total > 0 ? Math.round((count / safeTotal) * 100) : 0;
      return { catKey, count, pct };
    });

    return { total, done, urgentActive, rate, byPriority, byCategory };
  }, [tasks, activeTasks, completedTasks]);

  // ============================================================================
  // 6. ВІДГУКИ ТА АРХІВ
  // ============================================================================
  const handleAddReview = (e) => {
    e.preventDefault();
    const cleanAuthor = reviewAuthor.trim();
    const cleanText = reviewText.trim();
    if (!cleanAuthor || !cleanText) return;

    const newReview = {
      id: `rev-${Date.now()}`,
      author: cleanAuthor,
      username: currentUser ? currentUser.username : 'guest',
      tag: reviewTag || 'ui',
      rating: Number(reviewRating) || 5,
      text: cleanText,
      createdAt: Date.now()
    };

    persistReviews([newReview, ...reviews]);
    setReviewText('');
    setReviewRating(5);
    showToast(t.toastReviewAdded);
  };

  const handleDeleteReview = (id) => {
    persistReviews(reviews.filter((r) => r.id !== id));
    showToast(t.toastReviewDeleted);
  };

  const reviewSummary = useMemo(() => {
    const total = reviews.length;
    if (total === 0) {
      return {
        total: 0,
        avg: '—',
        rounded: 0,
        breakdown: [5, 4, 3, 2, 1].map((star) => ({ star, count: 0, pct: 0 }))
      };
    }
    const sum = reviews.reduce((acc, r) => acc + Number(r.rating || 0), 0);
    const avg = (sum / total).toFixed(1);
    const rounded = Math.round(sum / total);
    const breakdown = [5, 4, 3, 2, 1].map((star) => {
      const count = reviews.filter((r) => Number(r.rating) === star).length;
      return { star, count, pct: Math.round((count / total) * 100) };
    });
    return { total, avg, rounded, breakdown };
  }, [reviews]);

  const filteredReviews = useMemo(() => {
    return reviews.filter((r) => {
      const matchTag = reviewTagFilter === 'all' || r.tag === reviewTagFilter;
      const matchRating =
        reviewRatingFilter === 'all' || String(r.rating) === String(reviewRatingFilter);
      return matchTag && matchRating;
    });
  }, [reviews, reviewTagFilter, reviewRatingFilter]);

  const handleClearArchiveClick = () => {
    if (completedTasks.length === 0) {
      showToast(t.toastArchiveAlreadyEmpty);
      return;
    }
    if (!confirmClearArchive) {
      setConfirmClearArchive(true);
      setTimeout(() => setConfirmClearArchive(false), 3500);
      return;
    }
    persistTasks(tasks.filter((item) => item.status !== 'done'));
    setConfirmClearArchive(false);
    showToast(t.toastArchiveCleared);
  };

  const timeLocale = lang === 'en' ? 'en-US' : 'uk-UA';
  const formattedTime = now.toLocaleTimeString(timeLocale, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });
  const formattedDate = now.toLocaleDateString(timeLocale, {
    weekday: 'short',
    day: 'numeric',
    month: 'long'
  });

  // ============================================================================
  // 7. РЕНДЕРИНГ ІНТЕРФЕЙСУ
  // ============================================================================
  return (
    <div
      style={{
        backgroundColor: palette.bg,
        color: palette.ink,
        backgroundImage: palette.dotPattern,
        backgroundSize: '20px 20px'
      }}
      className="min-h-screen flex flex-col antialiased transition-colors duration-200"
    >
      <style>{`
        .font-mono-tech { font-family: 'JetBrains Mono', monospace; }
        .btn-tactile { transition: transform 0.1s ease, box-shadow 0.1s ease; }
        .btn-tactile:active { transform: translate(2px, 2px); box-shadow: none !important; }
        .page-view { animation: fadeSlide 0.18s ease-out forwards; }
        @keyframes fadeSlide {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .custom-checkbox {
          appearance: none;
          -webkit-appearance: none;
          width: 22px;
          height: 22px;
          border: 1.5px solid currentColor;
          border-radius: 3px;
          display: grid;
          place-content: center;
          cursor: pointer;
          flex-shrink: 0;
        }
        .custom-checkbox::before {
          content: "";
          width: 12px;
          height: 12px;
          transform: scale(0);
          transition: 120ms transform ease-in-out;
          background-color: currentColor;
          clip-path: polygon(14% 44%, 0 65%, 50% 100%, 100% 16%, 80% 0%, 43% 62%);
        }
        .custom-checkbox:checked::before { transform: scale(1); }
      `}</style>

      {/* ВЕРХНЯ ШАПКА */}
      <header
        style={{ backgroundColor: palette.bg, borderColor: palette.ink }}
        className="sticky top-0 z-40 border-b-[1.5px] backdrop-blur-xs"
      >
        <div className="max-w-6xl mx-auto px-3 sm:px-6">
          <div
            style={{ borderColor: `${palette.ink}33` }}
            className="flex items-center justify-between py-2.5 border-b"
          >
            <div className="flex items-center gap-2.5">
              <div
                style={{ backgroundColor: palette.ink, color: palette.bg }}
                className="w-7 h-7 font-mono-tech font-bold text-sm flex items-center justify-center rounded-[3px]"
              >
                №1
              </div>
              <div>
                <span className="font-extrabold tracking-tight text-base sm:text-lg uppercase">
                  {t.appTitle}
                </span>
                <span
                  style={{ borderColor: palette.ink }}
                  className="hidden sm:inline-block font-mono-tech text-xs ml-2 px-1.5 py-0.5 border rounded-[2px]"
                >
                  {t.editionBadge}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-3">
              <div className="hidden md:block text-right font-mono-tech text-xs leading-tight mr-1">
                <div className="font-bold text-sm tracking-wider">{formattedTime}</div>
                <div style={{ color: palette.muted }} className="text-[11px] uppercase">
                  {formattedDate}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setLang((prev) => (prev === 'uk' ? 'en' : 'uk'))}
                style={{
                  backgroundColor: palette.card,
                  borderColor: palette.ink,
                  boxShadow: palette.shadowSm
                }}
                className="btn-tactile px-2 py-1.5 border-[1.5px] rounded-[4px] font-mono-tech text-xs font-bold cursor-pointer"
              >
                <span className={lang === 'uk' ? 'underline decoration-2' : 'opacity-50'}>UK</span>
                <span className="opacity-40 mx-0.5">|</span>
                <span className={lang === 'en' ? 'underline decoration-2' : 'opacity-50'}>EN</span>
              </button>

              <button
                type="button"
                onClick={() => setIsDark((prev) => !prev)}
                title={t.themeToggleTitle}
                style={{
                  backgroundColor: palette.card,
                  borderColor: palette.ink,
                  boxShadow: palette.shadowSm
                }}
                className="btn-tactile px-2.5 py-1.5 border-[1.5px] rounded-[4px] font-mono-tech text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <span>{isDark ? '☀' : '◐'}</span>
                <span className="hidden sm:inline">{isDark ? t.themePaper : t.themeBlueprint}</span>
              </button>

              {currentUser ? (
                <div
                  style={{ backgroundColor: palette.surface, borderColor: palette.ink }}
                  className="flex items-center gap-1.5 pl-2 pr-1.5 py-1 border-[1.5px] rounded-[4px]"
                >
                  <span
                    style={{
                      backgroundColor: currentUser.isGuest ? '#D9821E' : '#2E6F40'
                    }}
                    className="w-2 h-2 rounded-full shrink-0"
                  />
                  <span className="font-mono-tech text-xs font-bold max-w-[85px] sm:max-w-[130px] truncate">
                    {currentUser.isGuest ? t.guestName : currentUser.name}
                  </span>
                  <button
                    type="button"
                    onClick={handleLogout}
                    style={{ backgroundColor: palette.card, borderColor: palette.muted }}
                    className="ml-1 px-1.5 py-0.5 border hover:border-[#D9381E] hover:bg-[#D9381E] hover:text-white rounded-[2px] font-mono-tech text-[10px] font-bold uppercase cursor-pointer transition-colors"
                  >
                    {t.logoutBtn}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setAuthError('')}
                  style={{
                    backgroundColor: palette.ink,
                    color: palette.bg,
                    borderColor: palette.ink
                  }}
                  className="btn-tactile px-2.5 py-1.5 border-[1.5px] rounded-[4px] font-mono-tech text-xs font-bold uppercase cursor-pointer"
                >
                  {t.loginHeaderBtn}
                </button>
              )}
            </div>
          </div>

          {currentUser && (
            <nav className="flex items-center justify-between py-2 gap-1 sm:gap-2 overflow-x-auto">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() => setCurrentTab('tasks')}
                  style={
                    currentTab === 'tasks'
                      ? {
                          backgroundColor: palette.card,
                          borderColor: palette.ink,
                          boxShadow: palette.shadowSm
                        }
                      : { borderColor: 'transparent' }
                  }
                  className="px-3 sm:px-4 py-2 border-[1.5px] rounded-[4px] font-bold text-xs sm:text-sm uppercase tracking-wide flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span>{t.navTasks}</span>
                  <span
                    style={{ backgroundColor: palette.ink, color: palette.bg }}
                    className="font-mono-tech text-xs px-1.5 py-0.2 rounded-[2px]"
                  >
                    {activeTasks.length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setCurrentTab('kanban')}
                  style={
                    currentTab === 'kanban'
                      ? {
                          backgroundColor: palette.card,
                          borderColor: palette.ink,
                          boxShadow: palette.shadowSm
                        }
                      : { borderColor: 'transparent' }
                  }
                  className="px-3 sm:px-4 py-2 border-[1.5px] rounded-[4px] font-bold text-xs sm:text-sm uppercase tracking-wide flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span>{t.navKanban}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCurrentTab('analytics')}
                  style={
                    currentTab === 'analytics'
                      ? {
                          backgroundColor: palette.card,
                          borderColor: palette.ink,
                          boxShadow: palette.shadowSm
                        }
                      : { borderColor: 'transparent' }
                  }
                  className="px-3 sm:px-4 py-2 border-[1.5px] rounded-[4px] font-bold text-xs sm:text-sm uppercase tracking-wide flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span>{t.navAnalytics}</span>
                  <span
                    style={{ borderColor: 'currentColor' }}
                    className="font-mono-tech text-xs px-1.5 py-0.2 border rounded-[2px]"
                  >
                    {completedTasks.length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setCurrentTab('reviews')}
                  style={
                    currentTab === 'reviews'
                      ? {
                          backgroundColor: palette.card,
                          borderColor: palette.ink,
                          boxShadow: palette.shadowSm
                        }
                      : { borderColor: 'transparent' }
                  }
                  className="px-3 sm:px-4 py-2 border-[1.5px] rounded-[4px] font-bold text-xs sm:text-sm uppercase tracking-wide flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span>{t.navReviews}</span>
                  <span
                    style={{ borderColor: 'currentColor' }}
                    className="font-mono-tech text-xs px-1.5 py-0.2 border rounded-[2px]"
                  >
                    {reviews.length}
                  </span>
                </button>
              </div>

              <div
                style={{ color: palette.muted }}
                className="hidden md:flex items-center gap-1.5 font-mono-tech text-[11px] shrink-0"
              >
                <span
                  style={{ backgroundColor: savePulse ? '#D9821E' : '#2E6F40' }}
                  className="w-2 h-2 rounded-full inline-block"
                />
                <span>{savePulse ? t.updatedStatus : t.savedStatus}</span>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* ЕКРАН АВТОРИЗАЦІЇ */}
      {!currentUser ? (
        <section className="flex-1 flex items-center justify-center px-3 sm:px-6 py-8">
          <div
            style={{
              backgroundColor: palette.card,
              borderColor: palette.ink,
              boxShadow: palette.shadowHard
            }}
            className="w-full max-w-md border-[1.5px] rounded-[4px] p-5 sm:p-7"
          >
            <div
              style={{ borderColor: palette.ink }}
              className="flex items-center justify-between pb-3 mb-5 border-b-[1.5px]"
            >
              <div>
                <div style={{ color: palette.muted }} className="font-mono-tech text-[10px] uppercase tracking-widest">
                  {t.authFormCode}
                </div>
                <h1 className="text-xl font-extrabold uppercase tracking-tight mt-0.5">
                  {t.authMainTitle}
                </h1>
              </div>
              <div
                style={{ borderColor: palette.ink }}
                className="w-9 h-9 border-[1.5px] flex items-center justify-center font-mono-tech font-bold text-xs rounded-[3px]"
              >
                ID
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-5">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('login');
                  setAuthError('');
                }}
                style={
                  authMode === 'login'
                    ? { backgroundColor: palette.ink, color: palette.bg, borderColor: palette.ink }
                    : { borderColor: palette.muted }
                }
                className="py-2 border-[1.5px] rounded-[3px] font-mono-tech text-xs font-bold uppercase cursor-pointer"
              >
                {t.authTabLogin}
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('register');
                  setAuthError('');
                }}
                style={
                  authMode === 'register'
                    ? { backgroundColor: palette.ink, color: palette.bg, borderColor: palette.ink }
                    : { borderColor: palette.muted }
                }
                className="py-2 border-[1.5px] rounded-[3px] font-mono-tech text-xs font-bold uppercase cursor-pointer"
              >
                {t.authTabRegister}
              </button>
            </div>

            {authError && (
              <div className="mb-4 p-2.5 bg-[#D9381E]/15 border border-[#D9381E] text-[#D9381E] font-mono-tech text-xs rounded-[3px]">
                ! {authError}
              </div>
            )}

            {authMode === 'login' ? (
              <form onSubmit={handleLoginSubmit} className="space-y-3.5">
                <div>
                  <label className="block font-mono-tech text-[11px] uppercase font-bold mb-1">
                    {t.authLoginLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={loginUsername}
                    onChange={(e) => setLoginUsername(e.target.value)}
                    style={{ backgroundColor: palette.bg, borderColor: palette.ink }}
                    className="w-full px-3 py-2.5 border-[1.5px] rounded-[4px] text-sm font-mono-tech focus:outline-none focus:ring-2 focus:ring-[#D9381E]"
                  />
                </div>
                <div>
                  <label className="block font-mono-tech text-[11px] uppercase font-bold mb-1">
                    {t.authPassLabel}
                  </label>
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    style={{ backgroundColor: palette.bg, borderColor: palette.ink }}
                    className="w-full px-3 py-2.5 border-[1.5px] rounded-[4px] text-sm font-mono-tech focus:outline-none focus:ring-2 focus:ring-[#D9381E]"
                  />
                </div>
                <button
                  type="submit"
                  style={{
                    backgroundColor: palette.ink,
                    color: palette.bg,
                    borderColor: palette.ink
                  }}
                  className="btn-tactile w-full py-2.5 mt-2 border-[1.5px] rounded-[4px] font-mono-tech text-xs font-bold uppercase tracking-wider cursor-pointer hover:bg-[#D9381E] hover:border-[#D9381E] hover:text-white transition-colors"
                >
                  {t.authSubmitLogin}
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
                <div>
                  <label className="block font-mono-tech text-[11px] uppercase font-bold mb-1">
                    {t.authNameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    style={{ backgroundColor: palette.bg, borderColor: palette.ink }}
                    className="w-full px-3 py-2.5 border-[1.5px] rounded-[4px] text-sm focus:outline-none focus:ring-2 focus:ring-[#D9381E]"
                  />
                </div>
                <div>
                  <label className="block font-mono-tech text-[11px] uppercase font-bold mb-1">
                    {t.authLoginLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={regUsername}
                    onChange={(e) => setRegUsername(e.target.value)}
                    style={{ backgroundColor: palette.bg, borderColor: palette.ink }}
                    className="w-full px-3 py-2.5 border-[1.5px] rounded-[4px] text-sm font-mono-tech focus:outline-none focus:ring-2 focus:ring-[#D9381E]"
                  />
                </div>
                <div>
                  <label className="block font-mono-tech text-[11px] uppercase font-bold mb-1">
                    {t.authPassCreateLabel}
                  </label>
                  <input
                    type="password"
                    required
                    minLength={4}
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    style={{ backgroundColor: palette.bg, borderColor: palette.ink }}
                    className="w-full px-3 py-2.5 border-[1.5px] rounded-[4px] text-sm font-mono-tech focus:outline-none focus:ring-2 focus:ring-[#D9381E]"
                  />
                </div>
                <button
                  type="submit"
                  style={{
                    backgroundColor: palette.ink,
                    color: palette.bg,
                    borderColor: palette.ink
                  }}
                  className="btn-tactile w-full py-2.5 mt-2 border-[1.5px] rounded-[4px] font-mono-tech text-xs font-bold uppercase tracking-wider cursor-pointer hover:bg-[#2E6F40] hover:border-[#2E6F40] hover:text-white transition-colors"
                >
                  {t.authSubmitRegister}
                </button>
              </form>
            )}

            <div
              style={{ borderColor: `${palette.ink}33` }}
              className="mt-5 pt-4 border-t"
            >
              <button
                type="button"
                onClick={handleGuestLogin}
                style={{ backgroundColor: palette.surface, borderColor: palette.ink }}
                className="btn-tactile w-full py-2 border-[1.5px] rounded-[4px] font-mono-tech text-xs font-bold uppercase cursor-pointer"
              >
                {t.authGuestBtn}
              </button>
              <p
                style={{ color: palette.muted }}
                className="font-mono-tech text-[10px] text-center mt-2.5"
              >
                {t.authPrivacyNote}
              </p>
            </div>
          </div>
        </section>
      ) : (
        <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 py-6">
          {/* СТОРІНКА 1: ЗАВДАННЯ */}
          {currentTab === 'tasks' && (
            <section className="page-view space-y-6">
              <div
                style={{
                  backgroundColor: palette.card,
                  borderColor: palette.ink,
                  boxShadow: palette.shadowHard
                }}
                className="border-[1.5px] rounded-[4px] p-4 sm:p-5"
              >
                <div
                  style={{ borderColor: `${palette.ink}33` }}
                  className="flex items-center justify-between mb-3 pb-2 border-b"
                >
                  <h2
                    style={{ color: palette.muted }}
                    className="font-mono-tech text-xs font-bold uppercase tracking-wider"
                  >
                    {t.newEntryHeading}
                  </h2>
                  <span style={{ color: palette.muted }} className="font-mono-tech text-[11px]">
                    {t.enterHint}
                  </span>
                </div>

                <form onSubmit={handleAddTask} className="grid grid-cols-1 md:grid-cols-12 gap-3">
                  <div className="md:col-span-5">
                    <label className="block font-mono-tech text-[11px] uppercase mb-1 font-bold">
                      {t.labelTaskTitle}
                    </label>
                    <input
                      ref={titleInputRef}
                      type="text"
                      required
                      value={taskTitle}
                      onChange={(e) => setTaskTitle(e.target.value)}
                      placeholder={t.placeholderTaskTitle}
                      style={{ backgroundColor: palette.bg, borderColor: palette.ink }}
                      className="w-full px-3 py-2.5 border-[1.5px] rounded-[4px] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#D9381E]"
                    />
                  </div>

                  <div className="sm:col-span-4 md:col-span-2">
                    <label className="block font-mono-tech text-[11px] uppercase mb-1 font-bold">
                      {t.labelCategory}
                    </label>
                    <select
                      value={taskCategory}
                      onChange={(e) => setTaskCategory(e.target.value)}
                      style={{ backgroundColor: palette.bg, borderColor: palette.ink }}
                      className="w-full px-2.5 py-2.5 border-[1.5px] rounded-[4px] text-sm font-mono-tech cursor-pointer focus:outline-none"
                    >
                      <option value="Работа">{t.catWork}</option>
                      <option value="Личное">{t.catPersonal}</option>
                      <option value="Учёба">{t.catStudy}</option>
                      <option value="Срочно">{t.catUrgent}</option>
                    </select>
                  </div>

                  <div className="sm:col-span-4 md:col-span-2">
                    <label className="block font-mono-tech text-[11px] uppercase mb-1 font-bold">
                      {t.labelPriority}
                    </label>
                    <select
                      value={taskPriority}
                      onChange={(e) => setTaskPriority(e.target.value)}
                      style={{ backgroundColor: palette.bg, borderColor: palette.ink }}
                      className="w-full px-2.5 py-2.5 border-[1.5px] rounded-[4px] text-sm font-mono-tech cursor-pointer focus:outline-none"
                    >
                      <option value="high">{t.prioHighOpt}</option>
                      <option value="medium">{t.prioMedOpt}</option>
                      <option value="low">{t.prioLowOpt}</option>
                    </select>
                  </div>

                  <div className="sm:col-span-4 md:col-span-2">
                    <label className="block font-mono-tech text-[11px] uppercase mb-1 font-bold">
                      {t.labelDue}
                    </label>
                    <input
                      type="date"
                      value={taskDue}
                      onChange={(e) => setTaskDue(e.target.value)}
                      style={{ backgroundColor: palette.bg, borderColor: palette.ink }}
                      className="w-full px-2.5 py-2 border-[1.5px] rounded-[4px] text-sm font-mono-tech cursor-pointer focus:outline-none"
                    />
                  </div>

                  <div className="md:col-span-1 flex items-end">
                    <button
                      type="submit"
                      style={{
                        backgroundColor: palette.ink,
                        color: palette.bg,
                        borderColor: palette.ink
                      }}
                      className="btn-tactile w-full py-2.5 px-3 border-[1.5px] rounded-[4px] font-mono-tech font-bold text-sm uppercase tracking-wider cursor-pointer hover:bg-[#D9381E] hover:border-[#D9381E] hover:text-white transition-colors"
                    >
                      {t.btnAddTask}
                    </button>
                  </div>

                  <div className="md:col-span-12 flex flex-wrap items-center gap-2 pt-1">
                    <span className="font-mono-tech text-[10px] uppercase font-bold">
                      {t.labelCardColor}:
                    </span>
                    <div className="flex items-center gap-1.5">
                      {CARD_COLOR_PRESETS.map((preset) => {
                        const selected = taskColor === preset.id;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => setTaskColor(preset.id)}
                            aria-label={`${t.labelCardColor}: ${preset.id}`}
                            style={{
                              backgroundColor: isDark ? preset.swatchDark : preset.swatchLight,
                              borderColor: selected ? '#D9381E' : palette.ink,
                              boxShadow: selected ? '0 0 0 1.5px #D9381E' : 'none'
                            }}
                            className="w-5 h-5 rounded-[3px] border-[1.5px] cursor-pointer transition-transform hover:scale-110"
                          />
                        );
                      })}
                    </div>
                  </div>
                </form>
              </div>

              {/* ФІЛЬТРИ ТА СОРТУВАННЯ */}
              <div
                style={{ backgroundColor: palette.surface, borderColor: palette.ink }}
                className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 p-3 border-[1.5px] rounded-[4px]"
              >
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-mono-tech text-xs uppercase font-bold mr-1">
                    {t.filterPriorityLabel}
                  </span>
                  {[
                    { key: 'all', label: t.filterAll, dot: null },
                    { key: 'high', label: t.prioHighShort, dot: '#D9381E' },
                    { key: 'medium', label: t.prioMedShort, dot: '#D9821E' },
                    { key: 'low', label: t.prioLowShort, dot: '#2E6F40' }
                  ].map((item) => {
                    const active = filterPriority === item.key;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => setFilterPriority(item.key)}
                        style={
                          active
                            ? {
                                backgroundColor: palette.ink,
                                color: palette.bg,
                                borderColor: palette.ink
                              }
                            : { borderColor: palette.muted }
                        }
                        className="px-2.5 py-1 text-xs font-mono-tech font-bold border rounded-[3px] cursor-pointer flex items-center gap-1"
                      >
                        {item.dot && (
                          <span
                            style={{ backgroundColor: item.dot }}
                            className="w-2 h-2 rounded-full"
                          />
                        )}
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <div className="relative flex-1 sm:w-52">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t.placeholderSearch}
                      style={{ backgroundColor: palette.card, borderColor: palette.ink }}
                      className="w-full pl-3 pr-7 py-1.5 border rounded-[3px] text-xs font-mono-tech focus:outline-none"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        className="absolute right-2 top-1/2 -translate-y-1/2 font-mono-tech text-xs font-bold cursor-pointer"
                      >
                        ✕
                      </button>
                    )}
                  </div>

                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    style={{ backgroundColor: palette.card, borderColor: palette.ink }}
                    className="px-2.5 py-1.5 border rounded-[3px] text-xs font-mono-tech cursor-pointer focus:outline-none"
                  >
                    <option value="manual">{t.sortManual}</option>
                    <option value="priority">{t.sortPriority}</option>
                    <option value="due">{t.sortDue}</option>
                    <option value="newest">{t.sortNewest}</option>
                  </select>
                </div>
              </div>

              {/* СПИСОК АКТИВНИХ ЗАВДАНЬ */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2 px-1">
                  <h3 className="font-mono-tech text-xs uppercase font-bold tracking-wider">
                    {t.currentTasksHeading} ({visibleTasks.length})
                  </h3>
                  <span style={{ color: palette.muted }} className="font-mono-tech text-[11px]">
                    {t.reorderHint} · {t.clickPrioHint}
                  </span>
                </div>

                {visibleTasks.length === 0 ? (
                  <div
                    style={{ backgroundColor: palette.card, borderColor: palette.muted }}
                    className="border-[1.5px] border-dashed rounded-[4px] p-8 text-center"
                  >
                    <div className="font-mono-tech text-sm font-bold uppercase mb-1">
                      {t.emptyListTitle}
                    </div>
                    <p style={{ color: palette.muted }} className="text-xs">
                      {t.emptyListDesc}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {visibleTasks.map((task, idx) => {
                      const prio = PRIORITY_META[task.priority] || PRIORITY_META.medium;
                      const dueInfo = formatDueDate(task.dueDate);
                      const isEditing = editingTaskId === task.id;
                      const isDragTarget = dragOverTaskId === task.id;
                      const isColorPickerOpen = colorPickerTaskId === task.id;

                      if (isEditing) {
                        return (
                          <article
                            key={task.id}
                            style={{
                              backgroundColor: palette.card,
                              borderColor: '#D9821E',
                              boxShadow: palette.shadowHard
                            }}
                            className="border-[1.5px] rounded-[4px] p-3.5 sm:p-4 space-y-3"
                          >
                            <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase">
                              <span style={{ color: '#D9821E' }} className="font-bold">
                                ✎ {t.btnEditShort}
                              </span>
                              <span style={{ color: palette.muted }}>{t.editHotkeysHint}</span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                              <div className="sm:col-span-12 md:col-span-5">
                                <input
                                  type="text"
                                  autoFocus
                                  value={editTitle}
                                  onChange={(e) => setEditTitle(e.target.value)}
                                  onKeyDown={(e) => handleEditKeyDown(e, task.id)}
                                  style={{ backgroundColor: palette.bg, borderColor: palette.ink }}
                                  className="w-full px-3 py-1.5 border-[1.5px] rounded-[4px] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#D9821E]"
                                />
                              </div>

                              <div className="sm:col-span-4 md:col-span-2">
                                <select
                                  value={editCategory}
                                  onChange={(e) => setEditCategory(e.target.value)}
                                  onKeyDown={(e) => handleEditKeyDown(e, task.id)}
                                  style={{ backgroundColor: palette.bg, borderColor: palette.ink }}
                                  className="w-full px-2 py-1.5 border-[1.5px] rounded-[4px] text-xs font-mono-tech cursor-pointer"
                                >
                                  <option value="Работа">{t.catWork}</option>
                                  <option value="Личное">{t.catPersonal}</option>
                                  <option value="Учёба">{t.catStudy}</option>
                                  <option value="Срочно">{t.catUrgent}</option>
                                </select>
                              </div>

                              <div className="sm:col-span-4 md:col-span-2">
                                <select
                                  value={editPriority}
                                  onChange={(e) => setEditPriority(e.target.value)}
                                  onKeyDown={(e) => handleEditKeyDown(e, task.id)}
                                  style={{ backgroundColor: palette.bg, borderColor: palette.ink }}
                                  className="w-full px-2 py-1.5 border-[1.5px] rounded-[4px] text-xs font-mono-tech cursor-pointer"
                                >
                                  <option value="high">{t.prioHighOpt}</option>
                                  <option value="medium">{t.prioMedOpt}</option>
                                  <option value="low">{t.prioLowOpt}</option>
                                </select>
                              </div>

                              <div className="sm:col-span-4 md:col-span-3">
                                <div className="flex items-center gap-1.5">
                                  <input
                                    type="date"
                                    value={editDue}
                                    onChange={(e) => setEditDue(e.target.value)}
                                    onKeyDown={(e) => handleEditKeyDown(e, task.id)}
                                    style={{ backgroundColor: palette.bg, borderColor: palette.ink }}
                                    className="flex-1 px-2 py-1.5 border-[1.5px] rounded-[4px] text-xs font-mono-tech cursor-pointer"
                                  />
                                  {editDue && (
                                    <button
                                      type="button"
                                      onClick={() => setEditDue('')}
                                      title={t.btnClearDate}
                                      style={{ borderColor: palette.muted }}
                                      className="px-2 py-1.5 border rounded-[3px] font-mono-tech text-[10px] hover:text-[#D9381E] cursor-pointer"
                                    >
                                      ✕
                                    </button>
                                  )}
                                </div>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                              <div className="flex items-center gap-2">
                                <span className="font-mono-tech text-[10px] uppercase font-bold">
                                  {t.labelCardColor}:
                                </span>
                                <div className="flex items-center gap-1.5">
                                  {CARD_COLOR_PRESETS.map((preset) => {
                                    const selected = editColor === preset.id;
                                    return (
                                      <button
                                        key={preset.id}
                                        type="button"
                                        onClick={() => setEditColor(preset.id)}
                                        aria-label={`${t.labelCardColor}: ${preset.id}`}
                                        style={{
                                          backgroundColor: isDark ? preset.swatchDark : preset.swatchLight,
                                          borderColor: selected ? '#D9381E' : palette.ink,
                                          boxShadow: selected ? '0 0 0 1.5px #D9381E' : 'none'
                                        }}
                                        className="w-5 h-5 rounded-[3px] border-[1.5px] cursor-pointer transition-transform hover:scale-110"
                                      />
                                    );
                                  })}
                                </div>
                              </div>

                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={handleCancelEdit}
                                  style={{ backgroundColor: palette.surface, borderColor: palette.ink }}
                                  className="btn-tactile px-3 py-1.5 border-[1.5px] rounded-[3px] font-mono-tech text-xs font-bold uppercase cursor-pointer"
                                >
                                  {t.btnCancelShort}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleSaveEdit(task.id)}
                                  style={{
                                    backgroundColor: '#2E6F40',
                                    color: '#FFFFFF',
                                    borderColor: palette.ink
                                  }}
                                  className="btn-tactile px-3.5 py-1.5 border-[1.5px] rounded-[3px] font-mono-tech text-xs font-bold uppercase cursor-pointer"
                                >
                                  ✓ {t.btnSaveShort}
                                </button>
                              </div>
                            </div>
                          </article>
                        );
                      }

                      const customCardBg = getCardBgColor(task.cardColor, isDark, palette.card);

                      return (
                        <article
                          key={task.id}
                          draggable
                          onDragStart={(e) => {
                            setDraggedTaskId(task.id);
                            e.dataTransfer.setData('text/plain', task.id);
                          }}
                          onDragOver={(e) => {
                            e.preventDefault();
                            if (draggedTaskId && draggedTaskId !== task.id) {
                              setDragOverTaskId(task.id);
                            }
                          }}
                          onDragLeave={() => {
                            if (dragOverTaskId === task.id) setDragOverTaskId(null);
                          }}
                          onDrop={(e) => {
                            e.preventDefault();
                            const sourceId = e.dataTransfer.getData('text/plain') || draggedTaskId;
                            if (sourceId && sourceId !== task.id) {
                              swapTasksInList(sourceId, task.id, true);
                            }
                            setDraggedTaskId(null);
                            setDragOverTaskId(null);
                          }}
                          onDragEnd={() => {
                            setDraggedTaskId(null);
                            setDragOverTaskId(null);
                          }}
                          style={{
                            backgroundColor: customCardBg,
                            borderColor: isDragTarget
                              ? '#D9821E'
                              : task.pinned
                              ? '#D9381E'
                              : palette.ink,
                            boxShadow: isDragTarget ? '0 0 0 2px #D9821E' : palette.shadowSm,
                            opacity: draggedTaskId === task.id ? 0.5 : 1
                          }}
                          className="relative border-[1.5px] rounded-[4px] p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-transform hover:-translate-y-0.5 cursor-grab active:cursor-grabbing"
                        >
                          <div className="flex items-start gap-3 flex-1 min-w-0">
                            <input
                              type="checkbox"
                              onChange={() => handleToggleDone(task.id)}
                              className="custom-checkbox mt-0.5"
                            />

                            <div className="flex-1 min-w-0">
                              <div className="flex flex-wrap items-center gap-1.5 mb-1">
                                {task.pinned && (
                                  <span
                                    style={{
                                      backgroundColor: 'rgba(217, 56, 30, 0.14)',
                                      borderColor: '#D9381E',
                                      color: '#D9381E'
                                    }}
                                    className="font-mono-tech text-[10px] font-bold uppercase px-1.5 py-0.5 border rounded-[2px]"
                                  >
                                    📌 {t.pinnedBadge}
                                  </span>
                                )}
                                <span
                                  style={{ borderColor: palette.muted }}
                                  className="font-mono-tech text-[11px] font-bold uppercase px-1.5 py-0.5 border rounded-[2px]"
                                >
                                  #{getCategoryLabel(task.category)}
                                </span>
                                {task.status === 'inprogress' && (
                                  <span
                                    style={{
                                      backgroundColor: 'rgba(217, 130, 30, 0.18)',
                                      borderColor: '#D9821E',
                                      color: '#D9821E'
                                    }}
                                    className="font-mono-tech text-[10px] uppercase px-1.5 py-0.5 border rounded-[2px]"
                                  >
                                    {t.badgeInProgress}
                                  </span>
                                )}
                                {dueInfo && (
                                  <span
                                    style={{
                                      color: dueInfo.isOverdue ? '#D9381E' : palette.muted
                                    }}
                                    className={`font-mono-tech text-[11px] ${
                                      dueInfo.isOverdue ? 'font-bold' : ''
                                    }`}
                                  >
                                    ⏱ {dueInfo.text}
                                  </span>
                                )}
                              </div>
                              <h4
                                onDoubleClick={() => handleStartEdit(task)}
                                title={t.btnEditShort}
                                className="font-semibold text-sm sm:text-base leading-snug break-words cursor-text"
                              >
                                {task.title}
                              </h4>
                            </div>
                          </div>

                          <div
                            style={{ borderColor: `${palette.ink}1A` }}
                            className="flex flex-wrap items-center justify-end gap-1.5 pt-2 sm:pt-0 border-t sm:border-t-0"
                          >
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => handleMoveTaskStep(visibleTasks, task.id, 'up')}
                              title={t.moveUpHint}
                              style={{
                                borderColor: palette.muted,
                                opacity: idx === 0 ? 0.35 : 1
                              }}
                              className="btn-tactile px-2 py-1 border rounded-[3px] font-mono-tech text-xs cursor-pointer disabled:cursor-not-allowed"
                            >
                              ↑
                            </button>

                            <button
                              type="button"
                              disabled={idx === visibleTasks.length - 1}
                              onClick={() => handleMoveTaskStep(visibleTasks, task.id, 'down')}
                              title={t.moveDownHint}
                              style={{
                                borderColor: palette.muted,
                                opacity: idx === visibleTasks.length - 1 ? 0.35 : 1
                              }}
                              className="btn-tactile px-2 py-1 border rounded-[3px] font-mono-tech text-xs cursor-pointer disabled:cursor-not-allowed"
                            >
                              ↓
                            </button>

                            <button
                              type="button"
                              onClick={() => handleTogglePin(task.id)}
                              title={task.pinned ? t.unpinTaskHint : t.pinTaskHint}
                              style={{
                                borderColor: task.pinned ? '#D9381E' : palette.muted,
                                backgroundColor: task.pinned
                                  ? 'rgba(217, 56, 30, 0.14)'
                                  : 'transparent',
                                color: task.pinned ? '#D9381E' : 'inherit'
                              }}
                              className="btn-tactile px-2 py-1 border rounded-[3px] font-mono-tech text-xs cursor-pointer transition-colors"
                            >
                              📌
                            </button>

                            <div className="relative">
                              <button
                                type="button"
                                onClick={() =>
                                  setColorPickerTaskId((prev) => (prev === task.id ? null : task.id))
                                }
                                title={t.cardColorHint}
                                style={{ borderColor: palette.muted }}
                                className="btn-tactile px-2 py-1 border hover:border-[#D9821E] rounded-[3px] font-mono-tech text-xs cursor-pointer transition-colors"
                              >
                                🎨
                              </button>

                              {isColorPickerOpen && (
                                <div
                                  style={{
                                    backgroundColor: palette.card,
                                    borderColor: palette.ink,
                                    boxShadow: palette.shadowHard
                                  }}
                                  className="absolute right-0 bottom-full mb-1.5 z-30 p-2 border-[1.5px] rounded-[4px] flex items-center gap-1.5"
                                >
                                  {CARD_COLOR_PRESETS.map((preset) => {
                                    const active = (task.cardColor || 'default') === preset.id;
                                    return (
                                      <button
                                        key={preset.id}
                                        type="button"
                                        onClick={() => handleChangeTaskColor(task.id, preset.id)}
                                        aria-label={`${t.labelCardColor}: ${preset.id}`}
                                        style={{
                                          backgroundColor: isDark
                                            ? preset.swatchDark
                                            : preset.swatchLight,
                                          borderColor: active ? '#D9381E' : palette.ink,
                                          boxShadow: active ? '0 0 0 1.5px #D9381E' : 'none'
                                        }}
                                        className="w-5 h-5 rounded-[3px] border-[1.5px] cursor-pointer transition-transform hover:scale-110"
                                      />
                                    );
                                  })}
                                </div>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => handleStartEdit(task)}
                              title={t.btnEditShort}
                              style={{ borderColor: palette.muted }}
                              className="btn-tactile px-2 py-1 border hover:border-[#D9821E] hover:bg-[#D9821E] hover:text-white rounded-[3px] font-mono-tech text-xs cursor-pointer transition-colors"
                            >
                              ✎
                            </button>

                            <button
                              type="button"
                              onClick={() => handleCyclePriority(task.id)}
                              title={t.clickPrioHint}
                              style={prio.badgeStyle}
                              className="btn-tactile px-2.5 py-1 border-[1.5px] rounded-[3px] font-mono-tech text-[11px] font-bold uppercase flex items-center gap-1.5 cursor-pointer"
                            >
                              <span
                                style={{ backgroundColor: prio.dotBg }}
                                className="w-2 h-2 rounded-full"
                              />
                              <span>{getPriorityLabel(task.priority)}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDeleteTask(task.id)}
                              title={t.btnDeleteShort}
                              style={{ borderColor: palette.muted }}
                              className="btn-tactile px-2 py-1 border hover:border-[#D9381E] hover:bg-[#D9381E] hover:text-white rounded-[3px] font-mono-tech text-xs cursor-pointer transition-colors"
                            >
                              ✕
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            </section>
          )}

          {/* СТОРІНКА 2: КАНБАН */}
          {currentTab === 'kanban' && (
            <section className="page-view space-y-4">
              <div
                style={{ borderColor: palette.ink }}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b-[1.5px]"
              >
                <div>
                  <h2 className="text-xl font-extrabold uppercase tracking-tight">
                    {t.kanbanTitle}
                  </h2>
                  <p style={{ color: palette.muted }} className="font-mono-tech text-xs">
                    {t.kanbanSubtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setCurrentTab('tasks')}
                  style={{
                    backgroundColor: palette.card,
                    borderColor: palette.ink,
                    boxShadow: palette.shadowSm
                  }}
                  className="btn-tactile self-start sm:self-auto px-3 py-1.5 border-[1.5px] rounded-[4px] font-mono-tech text-xs font-bold uppercase cursor-pointer"
                >
                  {t.kanbanAddBtn}
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
                {[
                  { key: 'todo', title: t.colTodo, dotColor: 'transparent', borderedDot: true },
                  { key: 'inprogress', title: t.colInProgress, dotColor: '#D9821E', borderedDot: false },
                  { key: 'done', title: t.colDone, dotColor: '#2E6F40', borderedDot: false }
                ].map((col) => {
                  const colItems = kanbanByStatus[col.key] || [];
                  const isColHover = dragOverCol === col.key;
                  return (
                    <div
                      key={col.key}
                      onDragOver={(e) => {
                        e.preventDefault();
                        if (dragOverCol !== col.key) setDragOverCol(col.key);
                      }}
                      onDragLeave={() => {
                        if (dragOverCol === col.key) setDragOverCol(null);
                      }}
                      onDrop={(e) => {
                        e.preventDefault();
                        const id = e.dataTransfer.getData('text/plain') || draggedTaskId;
                        if (id && !dragOverTaskId) {
                          handleSetStatus(id, col.key, col.title);
                        }
                        setDraggedTaskId(null);
                        setDragOverTaskId(null);
                        setDragOverCol(null);
                      }}
                      style={{
                        backgroundColor: isColHover
                          ? 'rgba(217, 130, 30, 0.12)'
                          : palette.surface,
                        borderColor: isColHover ? '#D9821E' : palette.ink
                      }}
                      className="border-[1.5px] rounded-[4px] p-3 min-h-[380px] transition-colors"
                    >
                      <div
                        style={{ borderColor: palette.ink }}
                        className="flex items-center justify-between pb-2.5 mb-3 border-b-[1.5px]"
                      >
                        <div className="flex items-center gap-2">
                          <span
                            style={{
                              backgroundColor: col.dotColor,
                              borderColor: palette.ink
                            }}
                            className={`w-2.5 h-2.5 inline-block ${
                              col.borderedDot ? 'border-[1.5px]' : 'border'
                            }`}
                          />
                          <h3 className="font-extrabold uppercase text-sm tracking-wide">
                            {col.title}
                          </h3>
                        </div>
                        <span
                          style={{ backgroundColor: palette.card, borderColor: palette.ink }}
                          className="font-mono-tech text-xs font-bold px-2 py-0.5 border rounded-[2px]"
                        >
                          {colItems.length}
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        {colItems.length === 0 ? (
                          <div
                            style={{ borderColor: palette.muted, color: palette.muted }}
                            className="border border-dashed rounded-[3px] p-4 text-center font-mono-tech text-[11px]"
                          >
                            {t.kanbanEmpty}
                          </div>
                        ) : (
                          colItems.map((task, idx) => {
                            const prio = PRIORITY_META[task.priority] || PRIORITY_META.medium;
                            const isDone = task.status === 'done';
                            const isEditingThis = editingTaskId === task.id;
                            const isKanbanDragTarget = dragOverTaskId === task.id;

                            return (
                              <div
                                key={task.id}
                                draggable={!isEditingThis}
                                onDragStart={(e) => {
                                  setDraggedTaskId(task.id);
                                  e.dataTransfer.setData('text/plain', task.id);
                                }}
                                onDragOver={(e) => {
                                  e.preventDefault();
                                  if (draggedTaskId && draggedTaskId !== task.id) {
                                    setDragOverTaskId(task.id);
                                  }
                                }}
                                onDrop={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  const sourceId =
                                    e.dataTransfer.getData('text/plain') || draggedTaskId;
                                  if (sourceId && sourceId !== task.id) {
                                    swapTasksInList(sourceId, task.id, true);
                                  }
                                  setDraggedTaskId(null);
                                  setDragOverTaskId(null);
                                  setDragOverCol(null);
                                }}
                                onDragEnd={() => {
                                  setDraggedTaskId(null);
                                  setDragOverTaskId(null);
                                  setDragOverCol(null);
                                }}
                                style={{
                                  backgroundColor: getCardBgColor(
                                    task.cardColor,
                                    isDark,
                                    palette.card
                                  ),
                                  borderColor: isKanbanDragTarget
                                    ? '#D9821E'
                                    : task.pinned
                                    ? '#D9381E'
                                    : palette.ink,
                                  boxShadow: isKanbanDragTarget
                                    ? '0 0 0 2px #D9821E'
                                    : palette.shadowSm,
                                  opacity: draggedTaskId === task.id ? 0.5 : 1
                                }}
                                className="relative border-[1.5px] rounded-[4px] p-3 cursor-grab active:cursor-grabbing"
                              >
                                <div className="flex items-center justify-between gap-2 mb-1.5">
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    {task.pinned && (
                                      <span className="font-mono-tech text-[10px] font-bold text-[#D9381E]">
                                        📌
                                      </span>
                                    )}
                                    <span
                                      style={prio.badgeStyle}
                                      className="font-mono-tech text-[10px] font-bold uppercase px-1.5 py-0.2 border rounded-[2px]"
                                    >
                                      {getPriorityLabel(task.priority)}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <div className="relative">
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setColorPickerTaskId((prev) =>
                                            prev === task.id ? null : task.id
                                          )
                                        }
                                        title={t.cardColorHint}
                                        className="font-mono-tech text-[11px] hover:scale-110 cursor-pointer"
                                      >
                                        🎨
                                      </button>

                                      {colorPickerTaskId === task.id && (
                                        <div
                                          style={{
                                            backgroundColor: palette.card,
                                            borderColor: palette.ink,
                                            boxShadow: palette.shadowHard
                                          }}
                                          className="absolute right-0 bottom-full mb-1.5 z-30 p-1.5 border-[1.5px] rounded-[4px] flex items-center gap-1"
                                        >
                                          {CARD_COLOR_PRESETS.map((preset) => {
                                            const active = (task.cardColor || 'default') === preset.id;
                                            return (
                                              <button
                                                key={preset.id}
                                                type="button"
                                                onClick={() =>
                                                  handleChangeTaskColor(task.id, preset.id)
                                                }
                                                aria-label={`${t.labelCardColor}: ${preset.id}`}
                                                style={{
                                                  backgroundColor: isDark
                                                    ? preset.swatchDark
                                                    : preset.swatchLight,
                                                  borderColor: active ? '#D9381E' : palette.ink,
                                                  boxShadow: active
                                                    ? '0 0 0 1.5px #D9381E'
                                                    : 'none'
                                                }}
                                                className="w-4 h-4 rounded-[2px] border cursor-pointer"
                                              />
                                            );
                                          })}
                                        </div>
                                      )}
                                    </div>

                                    <button
                                      type="button"
                                      onClick={() => handleTogglePin(task.id)}
                                      title={task.pinned ? t.unpinTaskHint : t.pinTaskHint}
                                      style={{ opacity: task.pinned ? 1 : 0.55 }}
                                      className="font-mono-tech text-[11px] hover:opacity-100 cursor-pointer"
                                    >
                                      📌
                                    </button>
                                    {!isEditingThis && (
                                      <button
                                        type="button"
                                        onClick={() => handleStartEdit(task)}
                                        title={t.btnEditShort}
                                        className="font-mono-tech text-[11px] hover:text-[#D9821E] cursor-pointer"
                                      >
                                        ✎
                                      </button>
                                    )}
                                    <span
                                      style={{ color: palette.muted }}
                                      className="font-mono-tech text-[10px]"
                                    >
                                      #{getCategoryLabel(task.category)}
                                    </span>
                                  </div>
                                </div>

                                {isEditingThis ? (
                                  <div className="space-y-2 mb-2">
                                    <input
                                      type="text"
                                      autoFocus
                                      value={editTitle}
                                      onChange={(e) => setEditTitle(e.target.value)}
                                      onKeyDown={(e) => handleEditKeyDown(e, task.id)}
                                      style={{ backgroundColor: palette.bg, borderColor: palette.ink }}
                                      className="w-full px-2 py-1 border rounded-[3px] text-xs font-medium"
                                    />
                                    <div className="grid grid-cols-2 gap-1.5">
                                      <select
                                        value={editPriority}
                                        onChange={(e) => setEditPriority(e.target.value)}
                                        style={{ backgroundColor: palette.bg, borderColor: palette.ink }}
                                        className="px-1.5 py-1 border rounded-[3px] text-[11px] font-mono-tech"
                                      >
                                        <option value="high">{t.prioHighOpt}</option>
                                        <option value="medium">{t.prioMedOpt}</option>
                                        <option value="low">{t.prioLowOpt}</option>
                                      </select>
                                      <select
                                        value={editCategory}
                                        onChange={(e) => setEditCategory(e.target.value)}
                                        style={{ backgroundColor: palette.bg, borderColor: palette.ink }}
                                        className="px-1.5 py-1 border rounded-[3px] text-[11px] font-mono-tech"
                                      >
                                        <option value="Работа">{t.catWork}</option>
                                        <option value="Личное">{t.catPersonal}</option>
                                        <option value="Учёба">{t.catStudy}</option>
                                        <option value="Срочно">{t.catUrgent}</option>
                                      </select>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                      <input
                                        type="date"
                                        value={editDue}
                                        onChange={(e) => setEditDue(e.target.value)}
                                        style={{ backgroundColor: palette.bg, borderColor: palette.ink }}
                                        className="flex-1 px-2 py-1 border rounded-[3px] text-[11px] font-mono-tech cursor-pointer"
                                      />
                                      {editDue && (
                                        <button
                                          type="button"
                                          onClick={() => setEditDue('')}
                                          title={t.btnClearDate}
                                          style={{ borderColor: palette.muted }}
                                          className="px-2 py-1 border rounded-[3px] font-mono-tech text-[10px] cursor-pointer hover:text-[#D9381E]"
                                        >
                                          ✕
                                        </button>
                                      )}
                                    </div>

                                    <div className="flex items-center gap-1.5">
                                      <span className="font-mono-tech text-[10px] uppercase font-bold">
                                        {t.labelCardColor}:
                                      </span>
                                      <div className="flex items-center gap-1">
                                        {CARD_COLOR_PRESETS.map((preset) => {
                                          const selected = editColor === preset.id;
                                          return (
                                            <button
                                              key={preset.id}
                                              type="button"
                                              onClick={() => setEditColor(preset.id)}
                                              aria-label={`${t.labelCardColor}: ${preset.id}`}
                                              style={{
                                                backgroundColor: isDark
                                                  ? preset.swatchDark
                                                  : preset.swatchLight,
                                                borderColor: selected ? '#D9381E' : palette.ink,
                                                boxShadow: selected ? '0 0 0 1.5px #D9381E' : 'none'
                                              }}
                                              className="w-4 h-4 rounded-[2px] border cursor-pointer"
                                            />
                                          );
                                        })}
                                      </div>
                                    </div>

                                    <div className="flex items-center justify-end gap-1.5 pt-1">
                                      <button
                                        type="button"
                                        onClick={handleCancelEdit}
                                        style={{ borderColor: palette.muted }}
                                        className="px-2 py-0.5 border rounded-[2px] font-mono-tech text-[10px] cursor-pointer"
                                      >
                                        {t.btnCancelShort}
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleSaveEdit(task.id)}
                                        className="px-2 py-0.5 bg-[#2E6F40] text-white rounded-[2px] font-mono-tech text-[10px] font-bold cursor-pointer"
                                      >
                                        ✓ {t.btnSaveShort}
                                      </button>
                                    </div>
                                  </div>
                                ) : (
                                  <p
                                    onDoubleClick={() => handleStartEdit(task)}
                                    className={`text-sm font-semibold leading-snug mb-3 ${
                                      isDone ? 'line-through opacity-60' : ''
                                    }`}
                                  >
                                    {task.title}
                                  </p>
                                )}

                                <div
                                  style={{ borderColor: `${palette.ink}26` }}
                                  className="flex items-center justify-between pt-2 border-t"
                                >
                                  <div className="flex items-center gap-1">
                                    {col.key !== 'todo' && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleSetStatus(
                                            task.id,
                                            col.key === 'done' ? 'inprogress' : 'todo'
                                          )
                                        }
                                        style={{ borderColor: palette.muted }}
                                        className="px-2 py-0.5 border rounded-[2px] font-mono-tech text-[11px] cursor-pointer"
                                      >
                                        ←
                                      </button>
                                    )}
                                    {col.key !== 'done' && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleSetStatus(
                                            task.id,
                                            col.key === 'todo' ? 'inprogress' : 'done'
                                          )
                                        }
                                        style={{ borderColor: palette.muted }}
                                        className="px-2 py-0.5 border rounded-[2px] font-mono-tech text-[11px] cursor-pointer"
                                      >
                                        →
                                      </button>
                                    )}
                                    <button
                                      type="button"
                                      disabled={idx === 0}
                                      onClick={() => handleMoveTaskStep(colItems, task.id, 'up')}
                                      title={t.moveUpHint}
                                      style={{
                                        borderColor: palette.muted,
                                        opacity: idx === 0 ? 0.35 : 1
                                      }}
                                      className="px-1.5 py-0.5 border rounded-[2px] font-mono-tech text-[10px] cursor-pointer disabled:cursor-not-allowed"
                                    >
                                      ↑
                                    </button>
                                    <button
                                      type="button"
                                      disabled={idx === colItems.length - 1}
                                      onClick={() => handleMoveTaskStep(colItems, task.id, 'down')}
                                      title={t.moveDownHint}
                                      style={{
                                        borderColor: palette.muted,
                                        opacity: idx === colItems.length - 1 ? 0.35 : 1
                                      }}
                                      className="px-1.5 py-0.5 border rounded-[2px] font-mono-tech text-[10px] cursor-pointer disabled:cursor-not-allowed"
                                    >
                                      ↓
                                    </button>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteTask(task.id)}
                                    style={{ color: palette.muted }}
                                    className="font-mono-tech text-[11px] hover:text-[#D9381E] cursor-pointer"
                                  >
                                    {t.btnDeleteShort}
                                  </button>
                                </div>
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* СТОРІНКА 3: АНАЛІТИКА ТА АРХІВ */}
          {currentTab === 'analytics' && (
            <section className="page-view space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                <div
                  style={{
                    backgroundColor: palette.card,
                    borderColor: palette.ink,
                    boxShadow: palette.shadowSm
                  }}
                  className="border-[1.5px] p-4 rounded-[4px]"
                >
                  <div style={{ color: palette.muted }} className="font-mono-tech text-[11px] uppercase">
                    {t.statTotalLabel}
                  </div>
                  <div className="font-mono-tech text-3xl font-bold mt-1">{analytics.total}</div>
                </div>
                <div
                  style={{
                    backgroundColor: palette.card,
                    borderColor: palette.ink,
                    boxShadow: palette.shadowSm
                  }}
                  className="border-[1.5px] p-4 rounded-[4px]"
                >
                  <div style={{ color: palette.muted }} className="font-mono-tech text-[11px] uppercase">
                    {t.statDoneLabel}
                  </div>
                  <div className="font-mono-tech text-3xl font-bold mt-1 text-[#2E6F40]">
                    {analytics.done}
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: palette.card,
                    borderColor: palette.ink,
                    boxShadow: palette.shadowSm
                  }}
                  className="border-[1.5px] p-4 rounded-[4px]"
                >
                  <div style={{ color: palette.muted }} className="font-mono-tech text-[11px] uppercase">
                    {t.statRateLabel}
                  </div>
                  <div className="font-mono-tech text-3xl font-bold mt-1">{analytics.rate}%</div>
                </div>
                <div
                  style={{
                    backgroundColor: palette.card,
                    borderColor: palette.ink,
                    boxShadow: palette.shadowSm
                  }}
                  className="border-[1.5px] p-4 rounded-[4px]"
                >
                  <div style={{ color: palette.muted }} className="font-mono-tech text-[11px] uppercase">
                    {t.statUrgentLabel}
                  </div>
                  <div className="font-mono-tech text-3xl font-bold mt-1 text-[#D9381E]">
                    {analytics.urgentActive}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div
                  style={{ backgroundColor: palette.card, borderColor: palette.ink }}
                  className="border-[1.5px] p-4 sm:p-5 rounded-[4px]"
                >
                  <h3
                    style={{ borderColor: `${palette.ink}33` }}
                    className="font-mono-tech text-xs font-bold uppercase tracking-wider pb-2 mb-4 border-b"
                  >
                    {t.chartPrioTitle}
                  </h3>
                  <div className="space-y-4">
                    {analytics.byPriority.map((row) => (
                      <div key={row.key}>
                        <div className="flex justify-between font-mono-tech text-xs mb-1">
                          <span className="font-bold">{getPriorityLabel(row.key)}</span>
                          <span>
                            {row.count} {t.pcsUnit} ({row.pct}%)
                          </span>
                        </div>
                        <div
                          style={{ backgroundColor: palette.bg, borderColor: palette.ink }}
                          className="w-full h-3.5 border rounded-[2px] overflow-hidden"
                        >
                          <div
                            style={{
                              width: `${row.pct}%`,
                              backgroundColor: PRIORITY_META[row.key].dotBg
                            }}
                            className="h-full transition-all duration-300"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  style={{ backgroundColor: palette.card, borderColor: palette.ink }}
                  className="border-[1.5px] p-4 sm:p-5 rounded-[4px]"
                >
                  <h3
                    style={{ borderColor: `${palette.ink}33` }}
                    className="font-mono-tech text-xs font-bold uppercase tracking-wider pb-2 mb-4 border-b"
                  >
                    {t.chartCatTitle}
                  </h3>
                  <div className="space-y-4">
                    {analytics.byCategory.map((row) => (
                      <div key={row.catKey}>
                        <div className="flex justify-between font-mono-tech text-xs mb-1">
                          <span className="font-bold">#{getCategoryLabel(row.catKey)}</span>
                          <span>
                            {row.count} {t.pcsUnit} ({row.pct}%)
                          </span>
                        </div>
                        <div
                          style={{ backgroundColor: palette.bg, borderColor: palette.ink }}
                          className="w-full h-3.5 border rounded-[2px] overflow-hidden"
                        >
                          <div
                            style={{ width: `${row.pct}%`, backgroundColor: palette.ink }}
                            className="h-full transition-all duration-300"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div
                style={{ backgroundColor: palette.card, borderColor: palette.ink }}
                className="border-[1.5px] p-4 sm:p-5 rounded-[4px]"
              >
                <div
                  style={{ borderColor: palette.ink }}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 mb-4 border-b-[1.5px]"
                >
                  <div>
                    <h3 className="font-extrabold uppercase text-base">{t.archiveTitle}</h3>
                    <p style={{ color: palette.muted }} className="font-mono-tech text-xs">
                      {t.archiveSubtitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleClearArchiveClick}
                    style={{ borderColor: palette.ink }}
                    className="btn-tactile self-start sm:self-auto px-3 py-1.5 bg-[#D9381E] text-white border rounded-[3px] font-mono-tech text-xs font-bold cursor-pointer"
                  >
                    {confirmClearArchive ? t.btnConfirmClear : t.btnClearArchive}
                  </button>
                </div>

                {completedTasks.length === 0 ? (
                  <div
                    style={{ borderColor: palette.muted, color: palette.muted }}
                    className="p-6 text-center font-mono-tech text-xs border border-dashed rounded-[3px]"
                  >
                    {t.archiveEmpty}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {completedTasks.map((task) => (
                      <div
                        key={task.id}
                        style={{ backgroundColor: palette.bg, borderColor: palette.muted }}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 border rounded-[3px]"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="font-mono-tech text-xs text-[#2E6F40] font-bold">
                            [✓]
                          </span>
                          <span className="font-mono-tech text-[11px] px-1.5 py-0.2 border border-current/30 rounded-[2px]">
                            {getCategoryLabel(task.category)}
                          </span>
                          <span className="text-sm line-through opacity-75 truncate">
                            {task.title}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                          <button
                            type="button"
                            onClick={() => handleToggleDone(task.id)}
                            style={{ borderColor: palette.ink }}
                            className="px-2.5 py-1 border rounded-[3px] font-mono-tech text-[11px] font-bold cursor-pointer"
                          >
                            {t.btnRestore}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteTask(task.id)}
                            className="px-2.5 py-1 border border-[#D9381E] text-[#D9381E] rounded-[3px] font-mono-tech text-[11px] font-bold hover:bg-[#D9381E] hover:text-white cursor-pointer"
                          >
                            {t.btnDeleteShort}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          )}

          {/* СТОРІНКА 4: ВІДГУКИ */}
          {currentTab === 'reviews' && (
            <section className="page-view space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div
                  style={{
                    backgroundColor: palette.card,
                    borderColor: palette.ink,
                    boxShadow: palette.shadowHard
                  }}
                  className="lg:col-span-8 border-[1.5px] rounded-[4px] p-4 sm:p-5"
                >
                  <div
                    style={{ borderColor: `${palette.ink}33` }}
                    className="flex items-center justify-between mb-3 pb-2 border-b"
                  >
                    <h2
                      style={{ color: palette.muted }}
                      className="font-mono-tech text-xs font-bold uppercase tracking-wider"
                    >
                      {t.reviewFormHeading}
                    </h2>
                    <span style={{ color: palette.muted }} className="font-mono-tech text-[11px]">
                      {t.reviewFormCode}
                    </span>
                  </div>

                  <form onSubmit={handleAddReview} className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                      <div className="sm:col-span-5">
                        <label className="block font-mono-tech text-[11px] uppercase mb-1 font-bold">
                          {t.labelReviewAuthor}
                        </label>
                        <input
                          type="text"
                          required
                          value={reviewAuthor}
                          onChange={(e) => setReviewAuthor(e.target.value)}
                          placeholder={t.placeholderReviewAuthor}
                          style={{ backgroundColor: palette.bg, borderColor: palette.ink }}
                          className="w-full px-3 py-2 border-[1.5px] rounded-[4px] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#D9381E]"
                        />
                      </div>

                      <div className="sm:col-span-4">
                        <label className="block font-mono-tech text-[11px] uppercase mb-1 font-bold">
                          {t.labelReviewTag}
                        </label>
                        <select
                          value={reviewTag}
                          onChange={(e) => setReviewTag(e.target.value)}
                          style={{ backgroundColor: palette.bg, borderColor: palette.ink }}
                          className="w-full px-2.5 py-2 border-[1.5px] rounded-[4px] text-sm font-mono-tech cursor-pointer focus:outline-none"
                        >
                          <option value="ui">{t.tagUi}</option>
                          <option value="ux">{t.tagUx}</option>
                          <option value="idea">{t.tagIdea}</option>
                          <option value="bug">{t.tagBug}</option>
                        </select>
                      </div>

                      <div className="sm:col-span-3">
                        <label className="block font-mono-tech text-[11px] uppercase mb-1 font-bold">
                          {t.labelReviewRating}
                        </label>
                        <div className="grid grid-cols-5 gap-1">
                          {[1, 2, 3, 4, 5].map((star) => {
                            const active = star <= reviewRating;
                            return (
                              <button
                                key={star}
                                type="button"
                                onClick={() => setReviewRating(star)}
                                style={
                                  active
                                    ? {
                                        backgroundColor: palette.ink,
                                        color: palette.bg,
                                        borderColor: palette.ink
                                      }
                                    : { borderColor: palette.ink }
                                }
                                className="py-2 border-[1.5px] rounded-[3px] font-mono-tech text-xs font-bold cursor-pointer"
                              >
                                {star}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono-tech text-[11px] uppercase mb-1 font-bold">
                        {t.labelReviewText}
                      </label>
                      <textarea
                        rows={2}
                        required
                        value={reviewText}
                        onChange={(e) => setReviewText(e.target.value)}
                        placeholder={t.placeholderReviewText}
                        style={{ backgroundColor: palette.bg, borderColor: palette.ink }}
                        className="w-full px-3 py-2 border-[1.5px] rounded-[4px] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#D9381E]"
                      />
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        style={{
                          backgroundColor: palette.ink,
                          color: palette.bg,
                          borderColor: palette.ink
                        }}
                        className="btn-tactile px-4 py-2 border-[1.5px] rounded-[4px] font-mono-tech text-xs font-bold uppercase tracking-wider cursor-pointer hover:bg-[#D9381E] hover:border-[#D9381E] hover:text-white transition-colors"
                      >
                        {t.btnPublishReview}
                      </button>
                    </div>
                  </form>
                </div>

                <div
                  style={{
                    backgroundColor: palette.card,
                    borderColor: palette.ink,
                    boxShadow: palette.shadowHard
                  }}
                  className="lg:col-span-4 border-[1.5px] rounded-[4px] p-4 sm:p-5 flex flex-col justify-between"
                >
                  <div>
                    <div
                      style={{ color: palette.muted, borderColor: `${palette.ink}33` }}
                      className="font-mono-tech text-xs font-bold uppercase tracking-wider pb-2 mb-3 border-b"
                    >
                      {t.reviewSummaryTitle}
                    </div>
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono-tech text-5xl font-extrabold tracking-tight">
                        {reviewSummary.avg}
                      </span>
                      <div>
                        <div className="font-mono-tech text-sm tracking-widest text-[#D9821E]">
                          {'★'.repeat(reviewSummary.rounded) +
                            '☆'.repeat(5 - reviewSummary.rounded)}
                        </div>
                        <div
                          style={{ color: palette.muted }}
                          className="font-mono-tech text-xs mt-0.5"
                        >
                          {t.reviewsTotalPrefix} <strong>{reviewSummary.total}</strong>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div
                    style={{ borderColor: `${palette.ink}26` }}
                    className="space-y-1.5 mt-4 pt-3 border-t"
                  >
                    {reviewSummary.breakdown.map((b) => (
                      <div key={b.star} className="flex items-center gap-2 font-mono-tech text-[11px]">
                        <span className="w-6 font-bold">{b.star}★</span>
                        <div
                          style={{ backgroundColor: palette.bg, borderColor: palette.muted }}
                          className="flex-1 h-2 border rounded-[2px] overflow-hidden"
                        >
                          <div
                            style={{ width: `${b.pct}%`, backgroundColor: '#D9821E' }}
                            className="h-full transition-all duration-300"
                          />
                        </div>
                        <span style={{ color: palette.muted }} className="w-6 text-right">
                          {b.count}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div
                style={{ backgroundColor: palette.surface, borderColor: palette.ink }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 border-[1.5px] rounded-[4px]"
              >
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-mono-tech text-xs uppercase font-bold mr-1">
                    {t.filterReviewTagLabel}
                  </span>
                  {[
                    { key: 'all', label: t.filterAll },
                    { key: 'ui', label: t.tagUi },
                    { key: 'ux', label: t.tagUx },
                    { key: 'idea', label: t.tagIdea },
                    { key: 'bug', label: t.tagBug }
                  ].map((item) => {
                    const active = reviewTagFilter === item.key;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => setReviewTagFilter(item.key)}
                        style={
                          active
                            ? {
                                backgroundColor: palette.ink,
                                color: palette.bg,
                                borderColor: palette.ink
                              }
                            : { borderColor: palette.muted }
                        }
                        className="px-2.5 py-1 text-xs font-mono-tech font-bold border rounded-[3px] cursor-pointer"
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                <select
                  value={reviewRatingFilter}
                  onChange={(e) => setReviewRatingFilter(e.target.value)}
                  style={{ backgroundColor: palette.card, borderColor: palette.ink }}
                  className="w-full sm:w-auto px-2.5 py-1.5 border rounded-[3px] text-xs font-mono-tech cursor-pointer focus:outline-none"
                >
                  <option value="all">{t.ratingFilterAll}</option>
                  <option value="5">★★★★★ (5)</option>
                  <option value="4">★★★★☆ (4)</option>
                  <option value="3">★★★☆☆ (3)</option>
                  <option value="2">★★☆☆☆ (2)</option>
                  <option value="1">★☆☆☆☆ (1)</option>
                </select>
              </div>

              {filteredReviews.length === 0 ? (
                <div
                  style={{ backgroundColor: palette.card, borderColor: palette.muted }}
                  className="border-[1.5px] border-dashed rounded-[4px] p-8 text-center"
                >
                  <div className="font-mono-tech text-sm font-bold uppercase mb-1">
                    {t.reviewsEmptyTitle}
                  </div>
                  <p style={{ color: palette.muted }} className="text-xs">
                    {t.reviewsEmptyDesc}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {filteredReviews.map((rev) => {
                    const dateStr = new Date(rev.createdAt).toLocaleDateString(timeLocale, {
                      day: '2-digit',
                      month: '2-digit',
                      year: '2-digit',
                      hour: '2-digit',
                      minute: '2-digit'
                    });
                    const canDelete = rev.username === (currentUser ? currentUser.username : 'guest');

                    return (
                      <article
                        key={rev.id}
                        style={{
                          backgroundColor: palette.card,
                          borderColor: palette.ink,
                          boxShadow: palette.shadowSm
                        }}
                        className="border-[1.5px] rounded-[4px] p-4 flex flex-col justify-between gap-3"
                      >
                        <div>
                          <div
                            style={{ borderColor: `${palette.ink}26` }}
                            className="flex items-center justify-between gap-2 pb-2 mb-2.5 border-b"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span
                                style={{ borderColor: palette.muted }}
                                className="font-mono-tech text-[11px] font-bold uppercase px-1.5 py-0.5 border rounded-[2px]"
                              >
                                #{getReviewTagLabel(rev.tag)}
                              </span>
                              <span className="font-mono-tech text-xs tracking-wider text-[#D9821E] font-bold">
                                {'★'.repeat(rev.rating) + '☆'.repeat(5 - rev.rating)}
                              </span>
                            </div>
                            {canDelete && (
                              <button
                                type="button"
                                onClick={() => handleDeleteReview(rev.id)}
                                title={t.btnDeleteShort}
                                style={{ borderColor: palette.muted }}
                                className="px-1.5 py-0.5 border hover:border-[#D9381E] hover:bg-[#D9381E] hover:text-white rounded-[2px] font-mono-tech text-[11px] cursor-pointer transition-colors"
                              >
                                ✕
                              </button>
                            )}
                          </div>
                          <p className="text-sm leading-relaxed break-words whitespace-pre-line">
                            {rev.text}
                          </p>
                        </div>

                        <div
                          style={{ color: palette.muted, borderColor: `${palette.ink}1A` }}
                          className="flex items-center justify-between pt-2 border-t font-mono-tech text-[11px]"
                        >
                          <span style={{ color: palette.ink }} className="font-bold truncate max-w-[60%]">
                            @ {rev.author}
                          </span>
                          <span>{dateStr}</span>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          )}
        </main>
      )}

      {/* ПІДВАЛ */}
      <footer
        style={{ color: palette.muted, borderColor: `${palette.ink}33` }}
        className="border-t py-4 mt-8"
      >
        <div className="max-w-6xl mx-auto px-3 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono-tech text-xs">
          <div>{t.footerLeft}</div>
          <div>{t.footerRight}</div>
        </div>
      </footer>

      {/* СПЛИВАЮЧІ СПОВІЩЕННЯ */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
        {toasts.map((item) => (
          <div
            key={item.id}
            style={{
              backgroundColor: palette.ink,
              color: palette.bg,
              borderColor: palette.ink,
              boxShadow: palette.shadowHard
            }}
            className="border-[1.5px] px-3.5 py-2 rounded-[4px] font-mono-tech text-xs transition-all duration-200"
          >
            {item.message}
          </div>
        ))}
      </div>
    </div>
  );
}