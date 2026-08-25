import {
  University,
  Course,
  CountryMaster,
  ProgramMaster,
  UserAccount,
  ImportHistoryRecord,
  Franchise,
  StudentLeadRequest,
  StudentLeadStatus,
} from '../types';
import {
  INITIAL_UNIVERSITIES,
  INITIAL_COURSES,
  COUNTRIES_MASTER,
  PROGRAMS_MASTER,
  INITIAL_USERS,
  INITIAL_IMPORT_HISTORY,
  INITIAL_FRANCHISES,
  INITIAL_STUDENT_LEADS,
} from '../data/mockData';

const STORAGE_KEYS = {
  UNIVERSITIES: 'swc_universities_v1',
  COURSES: 'swc_courses_v1',
  COUNTRIES: 'swc_countries_v1',
  PROGRAMS: 'swc_programs_v1',
  USERS: 'swc_users_v1',
  FRANCHISES: 'swc_franchises_v1',
  IMPORT_HISTORY: 'swc_import_history_v1',
  ACTIVE_USER: 'swc_active_user_v1',
  STUDENT_LEADS: 'swc_student_leads_v1',
  TASK_LISTS: 'swc_task_lists_v1',
  TASKS: 'swc_tasks_v1',
};

export interface LocalTaskItem {
  id: string;
  title: string;
  notes?: string;
  status: 'needsAction' | 'completed';
  due?: string;
  completed?: string;
  updated?: string;
  listId?: string;
}

export interface LocalTaskList {
  id: string;
  title: string;
  updated?: string;
}

const INITIAL_TASK_LISTS: LocalTaskList[] = [
  { id: '@default', title: 'Default My Tasks' },
  { id: 'list_admissions', title: 'Admissions & University Filing' },
  { id: 'list_visas', title: 'Embassy & Visa Operations' },
];

const INITIAL_TASKS: LocalTaskItem[] = [
  {
    id: 'task_init_1',
    listId: '@default',
    title: "Verify Ali Raza's Bank Statement & 28-day funds for UK CAS",
    notes: 'Audit official bank solvency certificate, sponsor affidavit of support, and ensure funds meet UKVI criteria.\nStudent: Ali Raza (MSc Computer Science, Univ. of Hertfordshire)',
    status: 'needsAction',
    due: new Date(Date.now() + 2 * 86400000).toISOString(),
    updated: new Date().toISOString(),
  },
  {
    id: 'task_init_2',
    listId: '@default',
    title: 'Schedule Embassy Mock Interview for Fatima Noor (Monash Univ)',
    notes: 'Conduct 45-minute comprehensive mock session on genuine temporary entrant (GTE), university choice, and financials.',
    status: 'needsAction',
    due: new Date(Date.now() + 4 * 86400000).toISOString(),
    updated: new Date().toISOString(),
  },
  {
    id: 'task_init_3',
    listId: '@default',
    title: 'Submit University of Melbourne application dossier for Bilal Khan',
    notes: 'Upload certified transcripts, Statement of Purpose (SOP), recommendation letters, and IELTS certificate.',
    status: 'completed',
    due: new Date(Date.now() - 1 * 86400000).toISOString(),
    completed: new Date().toISOString(),
    updated: new Date().toISOString(),
  },
];

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch (err) {
    console.warn(`Failed reading storage key "${key}", using fallback`, err);
    return fallback;
  }
}

function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error(`Failed saving storage key "${key}"`, err);
  }
}

export const StorageService = {
  // Universities
  getUniversities(): University[] {
    return loadFromStorage<University[]>(STORAGE_KEYS.UNIVERSITIES, INITIAL_UNIVERSITIES);
  },
  saveUniversities(unis: University[]): void {
    saveToStorage(STORAGE_KEYS.UNIVERSITIES, unis);
  },
  saveUniversity(uni: University): void {
    const list = this.getUniversities();
    const existingIndex = list.findIndex((u) => u.university_id === uni.university_id);
    if (existingIndex >= 0) {
      list[existingIndex] = { ...uni, last_updated: new Date().toISOString().split('T')[0] };
    } else {
      list.unshift(uni);
    }
    this.saveUniversities(list);
  },
  addUniversity(uni: University): void {
    this.saveUniversity(uni);
  },
  updateUniversity(uni: University): void {
    this.saveUniversity(uni);
  },
  deleteUniversity(universityId: string): void {
    const list = this.getUniversities().filter((u) => u.university_id !== universityId);
    this.saveUniversities(list);
    const courses = this.getCourses().filter((c) => c.university_id !== universityId);
    this.saveCourses(courses);
  },
  deleteUniversities(universityIds: string[]): void {
    const idSet = new Set(universityIds);
    const list = this.getUniversities().filter((u) => !idSet.has(u.university_id));
    this.saveUniversities(list);
    const courses = this.getCourses().filter((c) => !idSet.has(c.university_id));
    this.saveCourses(courses);
  },

  // Courses
  getCourses(): Course[] {
    return loadFromStorage<Course[]>(STORAGE_KEYS.COURSES, INITIAL_COURSES);
  },
  saveCourses(courses: Course[]): void {
    saveToStorage(STORAGE_KEYS.COURSES, courses);
  },
  saveCourse(course: Course): void {
    const list = this.getCourses();
    const existingIndex = list.findIndex((c) => c.course_id === course.course_id);
    if (existingIndex >= 0) {
      list[existingIndex] = { ...course, last_updated: new Date().toISOString().split('T')[0] };
    } else {
      list.unshift(course);
    }
    this.saveCourses(list);
  },
  addCourse(course: Course): void {
    this.saveCourse(course);
  },
  updateCourse(course: Course): void {
    this.saveCourse(course);
  },
  deleteCourse(courseId: string): void {
    const list = this.getCourses().filter((c) => c.course_id !== courseId);
    this.saveCourses(list);
  },
  deleteCourses(courseIds: string[]): void {
    const idSet = new Set(courseIds);
    const list = this.getCourses().filter((c) => !idSet.has(c.course_id));
    this.saveCourses(list);
  },
  deleteCoursesByUniversity(universityId: string): void {
    const list = this.getCourses().filter((c) => c.university_id !== universityId);
    this.saveCourses(list);
  },
  deleteCoursesByCountry(countryName: string): void {
    const list = this.getCourses().filter(
      (c) => c.destination_country.toLowerCase() !== countryName.toLowerCase()
    );
    this.saveCourses(list);
  },

  // Countries
  getCountries(): CountryMaster[] {
    const existing = loadFromStorage<CountryMaster[]>(STORAGE_KEYS.COUNTRIES, COUNTRIES_MASTER);
    if (!existing || existing.length === 0) return COUNTRIES_MASTER;

    // Merge if existing storage has fewer countries than the full global master list
    if (existing.length < COUNTRIES_MASTER.length) {
      const map = new Map<string, CountryMaster>();
      COUNTRIES_MASTER.forEach((c) => map.set(c.code.toUpperCase(), c));
      existing.forEach((c) => map.set(c.code.toUpperCase(), c));
      const merged = Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
      return merged;
    }
    return existing;
  },
  saveCountries(countries: CountryMaster[]): void {
    saveToStorage(STORAGE_KEYS.COUNTRIES, countries);
  },
  saveCountry(country: CountryMaster): void {
    const list = this.getCountries();
    const idx = list.findIndex((c) => c.code.toLowerCase() === country.code.toLowerCase());
    if (idx >= 0) {
      list[idx] = country;
    } else {
      list.push(country);
    }
    this.saveCountries(list);
  },
  updateCountry(country: CountryMaster): void {
    this.saveCountry(country);
  },
  deleteCountry(countryCode: string): void {
    const list = this.getCountries().filter(
      (c) => c.code.toLowerCase() !== countryCode.toLowerCase()
    );
    this.saveCountries(list);
  },

  // Programs
  getPrograms(): ProgramMaster[] {
    return loadFromStorage<ProgramMaster[]>(STORAGE_KEYS.PROGRAMS, PROGRAMS_MASTER);
  },
  savePrograms(programs: ProgramMaster[]): void {
    saveToStorage(STORAGE_KEYS.PROGRAMS, programs);
  },

  // Users
  getUsers(): UserAccount[] {
    return loadFromStorage<UserAccount[]>(STORAGE_KEYS.USERS, INITIAL_USERS);
  },
  saveUsers(users: UserAccount[]): void {
    saveToStorage(STORAGE_KEYS.USERS, users);
  },
  saveUser(user: UserAccount): void {
    const list = this.getUsers();
    const idx = list.findIndex((u) => u.id === user.id);
    if (idx >= 0) {
      list[idx] = user;
    } else {
      list.push(user);
    }
    this.saveUsers(list);
  },
  addUser(user: UserAccount): void {
    this.saveUser(user);
  },
  updateUser(user: UserAccount): void {
    this.saveUser(user);
  },
  deleteUser(userId: string): void {
    const list = this.getUsers().filter((u) => u.id !== userId);
    this.saveUsers(list);
  },

  // Franchises
  getFranchises(): Franchise[] {
    return loadFromStorage<Franchise[]>(STORAGE_KEYS.FRANCHISES, INITIAL_FRANCHISES);
  },
  saveFranchises(franchises: Franchise[]): void {
    saveToStorage(STORAGE_KEYS.FRANCHISES, franchises);
  },
  saveFranchise(franchise: Franchise): void {
    const list = this.getFranchises();
    const idx = list.findIndex((f) => f.id === franchise.id);
    if (idx >= 0) {
      list[idx] = franchise;
    } else {
      list.unshift(franchise);
    }
    this.saveFranchises(list);
  },
  addFranchise(franchise: Franchise): void {
    this.saveFranchise(franchise);
  },
  updateFranchise(franchise: Franchise): void {
    this.saveFranchise(franchise);
  },
  deleteFranchise(franchiseId: string, deleteSubUsers = false): void {
    const list = this.getFranchises().filter((f) => f.id !== franchiseId);
    this.saveFranchises(list);
    if (deleteSubUsers) {
      const users = this.getUsers().filter((u) => u.franchise_id !== franchiseId);
      this.saveUsers(users);
    }
  },

  // Active Session User
  getActiveUser(): UserAccount {
    return loadFromStorage<UserAccount>(STORAGE_KEYS.ACTIVE_USER, INITIAL_USERS[0]);
  },
  getCurrentUser(): UserAccount {
    return this.getActiveUser();
  },
  setActiveUser(user: UserAccount): void {
    saveToStorage(STORAGE_KEYS.ACTIVE_USER, user);
  },
  saveCurrentUser(user: UserAccount): void {
    this.setActiveUser(user);
  },

  // Import History
  getImportHistory(): ImportHistoryRecord[] {
    return loadFromStorage<ImportHistoryRecord[]>(
      STORAGE_KEYS.IMPORT_HISTORY,
      INITIAL_IMPORT_HISTORY
    );
  },
  addImportRecord(record: ImportHistoryRecord): void {
    const list = this.getImportHistory();
    list.unshift(record);
    saveToStorage(STORAGE_KEYS.IMPORT_HISTORY, list);
  },
  addImportHistory(record: ImportHistoryRecord): void {
    this.addImportRecord(record);
  },

  // Student Leads & Course Requests
  getStudentLeads(): StudentLeadRequest[] {
    return loadFromStorage<StudentLeadRequest[]>(
      STORAGE_KEYS.STUDENT_LEADS,
      INITIAL_STUDENT_LEADS
    );
  },
  saveStudentLeads(leads: StudentLeadRequest[]): void {
    saveToStorage(STORAGE_KEYS.STUDENT_LEADS, leads);
  },
  saveStudentLead(lead: StudentLeadRequest): void {
    const list = this.getStudentLeads();
    const idx = list.findIndex((l) => l.id === lead.id);
    if (idx >= 0) {
      list[idx] = { ...lead, updated_at: new Date().toISOString() };
    } else {
      list.unshift(lead);
    }
    this.saveStudentLeads(list);
  },
  addStudentLead(lead: StudentLeadRequest): void {
    this.saveStudentLead(lead);
  },
  updateStudentLead(lead: StudentLeadRequest): void {
    this.saveStudentLead(lead);
  },
  updateLeadStatus(
    leadId: string,
    status: StudentLeadStatus,
    performedBy: string,
    performedByRole: string,
    comment?: string
  ): void {
    const list = this.getStudentLeads();
    const lead = list.find((l) => l.id === leadId);
    if (lead) {
      lead.status = status;
      lead.updated_at = new Date().toISOString();
      lead.timeline.push({
        id: `tl_${Date.now()}`,
        date: new Date().toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        action: `Status changed to ${status}`,
        performed_by: performedBy,
        performed_by_role: performedByRole,
        comment: comment || `Status updated to ${status}`,
      });
      this.saveStudentLeads(list);
    }
  },
  deleteStudentLead(leadId: string): void {
    const list = this.getStudentLeads().filter((l) => l.id !== leadId);
    this.saveStudentLeads(list);
  },
  deleteStudentLeads(leadIds: string[]): void {
    const idSet = new Set(leadIds);
    const list = this.getStudentLeads().filter((l) => !idSet.has(l.id));
    this.saveStudentLeads(list);
  },

  // Google & Local Tasks Service
  getTaskLists(): LocalTaskList[] {
    return loadFromStorage<LocalTaskList[]>(STORAGE_KEYS.TASK_LISTS, INITIAL_TASK_LISTS);
  },
  saveTaskLists(lists: LocalTaskList[]): void {
    saveToStorage(STORAGE_KEYS.TASK_LISTS, lists);
  },
  addTaskList(list: LocalTaskList): void {
    const lists = this.getTaskLists();
    if (!lists.some((l) => l.id === list.id)) {
      lists.push(list);
      this.saveTaskLists(lists);
    }
  },
  getTasks(listId?: string): LocalTaskItem[] {
    const all = loadFromStorage<LocalTaskItem[]>(STORAGE_KEYS.TASKS, INITIAL_TASKS);
    const targetList = listId || '@default';
    return all.filter((t) => (t.listId || '@default') === targetList);
  },
  saveTasks(listId: string | undefined, tasks: LocalTaskItem[]): void {
    const all = loadFromStorage<LocalTaskItem[]>(STORAGE_KEYS.TASKS, INITIAL_TASKS);
    const targetList = listId || '@default';
    const otherTasks = all.filter((t) => (t.listId || '@default') !== targetList);
    const formatted = tasks.map((t) => ({ ...t, listId: targetList }));
    saveToStorage(STORAGE_KEYS.TASKS, [...formatted, ...otherTasks]);
  },
  saveTask(listId: string | undefined, task: LocalTaskItem): void {
    const all = loadFromStorage<LocalTaskItem[]>(STORAGE_KEYS.TASKS, INITIAL_TASKS);
    const targetList = listId || '@default';
    const existingIdx = all.findIndex((t) => t.id === task.id);
    const updated = { ...task, listId: targetList };
    if (existingIdx >= 0) {
      all[existingIdx] = updated;
    } else {
      all.unshift(updated);
    }
    saveToStorage(STORAGE_KEYS.TASKS, all);
  },
  deleteTask(taskId: string): void {
    const all = loadFromStorage<LocalTaskItem[]>(STORAGE_KEYS.TASKS, INITIAL_TASKS);
    const filtered = all.filter((t) => t.id !== taskId);
    saveToStorage(STORAGE_KEYS.TASKS, filtered);
  },

  saveToStorage,

  // Reset entire database to factory sample data
  resetToFactory(): void {
    localStorage.removeItem(STORAGE_KEYS.UNIVERSITIES);
    localStorage.removeItem(STORAGE_KEYS.COURSES);
    localStorage.removeItem(STORAGE_KEYS.COUNTRIES);
    localStorage.removeItem(STORAGE_KEYS.PROGRAMS);
    localStorage.removeItem(STORAGE_KEYS.USERS);
    localStorage.removeItem(STORAGE_KEYS.FRANCHISES);
    localStorage.removeItem(STORAGE_KEYS.IMPORT_HISTORY);
    localStorage.removeItem(STORAGE_KEYS.STUDENT_LEADS);
    localStorage.removeItem(STORAGE_KEYS.TASK_LISTS);
    localStorage.removeItem(STORAGE_KEYS.TASKS);
  },
  resetToDefaults(): void {
    this.resetToFactory();
  },
};
