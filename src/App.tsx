import React, { useState, useEffect } from 'react';
import {
  University,
  Course,
  CountryMaster,
  ProgramMaster,
  UserAccount,
  ImportHistoryRecord,
  ImportCategory,
  Franchise,
  StudentLeadRequest,
  StudentProfile,
  StudentLeadStatus,
} from './types';
import { StorageService } from './utils/storage';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { CourseDetailModal } from './components/CourseDetailModal';
import { UniversityDetailModal } from './components/UniversityDetailModal';
import { CourseFormModal } from './components/CourseFormModal';
import { UniversityFormModal } from './components/UniversityFormModal';
import { LoginModal } from './components/LoginModal';
import { CourseComparisonModal } from './components/CourseComparisonModal';
import { StudentLeadModal } from './components/StudentLeadModal';

// Views
import { DashboardView } from './views/DashboardView';
import { SearchCoursesView } from './views/SearchCoursesView';
import { StudentEligibilityChecker } from './views/StudentEligibilityChecker';
import { StudentLeadsView } from './views/StudentLeadsView';
import { UniversitiesView } from './views/UniversitiesView';
import { CoursesView } from './views/CoursesView';
import { DataUploadView } from './views/DataUploadView';
import { ImportHistoryView } from './views/ImportHistoryView';
import { DownloadTemplatesView } from './views/DownloadTemplatesView';
import { CountriesView } from './views/CountriesView';
import { ProgramsView } from './views/ProgramsView';
import { RequirementsView } from './views/RequirementsView';
import { UsersTeamView } from './views/UsersTeamView';
import { FranchisesView } from './views/FranchisesView';
import { SettingsView } from './views/SettingsView';
import { GoogleWorkspaceView } from './views/GoogleWorkspaceView';

export default function App() {
  // Persistence state
  const [universities, setUniversities] = useState<University[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [countries, setCountries] = useState<CountryMaster[]>([]);
  const [programs, setPrograms] = useState<ProgramMaster[]>([]);
  const [users, setUsers] = useState<UserAccount[]>([]);
  const [franchises, setFranchises] = useState<Franchise[]>([]);
  const [studentLeads, setStudentLeads] = useState<StudentLeadRequest[]>([]);
  const [importHistory, setImportHistory] = useState<ImportHistoryRecord[]>([]);
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);

  // Navigation State
  const [currentScreen, setCurrentScreen] = useState<string>('dashboard');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);

  // Modals & Detail Drawers State
  const [selectedCourseDetail, setSelectedCourseDetail] = useState<Course | null>(null);
  const [selectedUniversityDetail, setSelectedUniversityDetail] = useState<University | null>(null);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [showCourseForm, setShowCourseForm] = useState(false);
  const [editingUniversity, setEditingUniversity] = useState<University | null>(null);
  const [showUniversityForm, setShowUniversityForm] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  // Student Lead Request Modal State
  const [showLeadModal, setShowLeadModal] = useState<boolean>(false);
  const [leadModalCourse, setLeadModalCourse] = useState<Course | null>(null);
  const [leadModalStudentProfile, setLeadModalStudentProfile] = useState<Partial<StudentProfile> | null>(null);
  const [editingLead, setEditingLead] = useState<StudentLeadRequest | null>(null);

  // Comparison State
  const [comparisonCourses, setComparisonCourses] = useState<[Course | null, Course | null]>([null, null]);
  const [showComparisonModal, setShowComparisonModal] = useState(false);
  const [eligibilityCheckerInitialCourse, setEligibilityCheckerInitialCourse] = useState<Course | null>(null);

  // Initial Load from StorageService
  useEffect(() => {
    setUniversities(StorageService.getUniversities());
    setCourses(StorageService.getCourses());
    setCountries(StorageService.getCountries());
    setPrograms(StorageService.getPrograms());
    setUsers(StorageService.getUsers());
    setFranchises(StorageService.getFranchises());
    setStudentLeads(StorageService.getStudentLeads());
    setImportHistory(StorageService.getImportHistory());
    setCurrentUser(StorageService.getCurrentUser());
  }, []);

  // Quick switch user role helper
  const handleSwitchUserRole = (role: 'Admin' | 'Office Staff' | 'Franchise Admin' | 'Franchise Staff') => {
    const target = users.find((u) => u.role === role) || users[0];
    if (target) {
      setCurrentUser(target);
      StorageService.saveCurrentUser(target);
    }
  };

  // Login handler
  const handleLoginSuccess = (user: UserAccount) => {
    setCurrentUser(user);
    StorageService.saveCurrentUser(user);
  };

  // Franchise handlers
  const handleSaveFranchise = (savedFranchise: Franchise) => {
    StorageService.saveFranchise(savedFranchise);
    setFranchises(StorageService.getFranchises());
  };

  const handleDeleteFranchise = (franchiseId: string, deleteSubUsers = false) => {
    StorageService.deleteFranchise(franchiseId, deleteSubUsers);
    setFranchises(StorageService.getFranchises());
    if (deleteSubUsers) {
      setUsers(StorageService.getUsers());
    }
  };

  // Course handlers
  const handleSaveCourse = (savedCourse: Course) => {
    StorageService.saveCourse(savedCourse);
    setCourses(StorageService.getCourses());
  };

  const handleDeleteCourse = (courseId: string) => {
    StorageService.deleteCourse(courseId);
    setCourses(StorageService.getCourses());
    if (selectedCourseDetail?.course_id === courseId) {
      setSelectedCourseDetail(null);
    }
  };

  const handleDeleteCourses = (courseIds: string[]) => {
    StorageService.deleteCourses(courseIds);
    setCourses(StorageService.getCourses());
    if (selectedCourseDetail && courseIds.includes(selectedCourseDetail.course_id)) {
      setSelectedCourseDetail(null);
    }
  };

  // University handlers
  const handleSaveUniversity = (savedUni: University) => {
    StorageService.saveUniversity(savedUni);
    setUniversities(StorageService.getUniversities());
  };

  const handleDeleteUniversity = (universityId: string) => {
    StorageService.deleteUniversity(universityId);
    setUniversities(StorageService.getUniversities());
    setCourses(StorageService.getCourses());
    if (selectedUniversityDetail?.university_id === universityId) {
      setSelectedUniversityDetail(null);
    }
  };

  const handleDeleteUniversities = (universityIds: string[]) => {
    StorageService.deleteUniversities(universityIds);
    setUniversities(StorageService.getUniversities());
    setCourses(StorageService.getCourses());
    if (selectedUniversityDetail && universityIds.includes(selectedUniversityDetail.university_id)) {
      setSelectedUniversityDetail(null);
    }
  };

  // Country Master handlers
  const handleSaveCountry = (country: CountryMaster) => {
    StorageService.saveCountry(country);
    setCountries(StorageService.getCountries());
  };

  const handleDeleteCountry = (code: string) => {
    StorageService.deleteCountry(code);
    setCountries(StorageService.getCountries());
  };

  // User accounts handler
  const handleSaveUser = (savedUser: UserAccount) => {
    StorageService.saveUser(savedUser);
    setUsers(StorageService.getUsers());
    setFranchises(StorageService.getFranchises());
    if (currentUser?.id === savedUser.id) {
      setCurrentUser(savedUser);
      StorageService.saveCurrentUser(savedUser);
    }
  };

  const handleDeleteUser = (userId: string) => {
    StorageService.deleteUser(userId);
    setUsers(StorageService.getUsers());
  };

  // Import completion handler
  const handleImportComplete = (
    category: ImportCategory,
    importedData: any,
    historyRecord: ImportHistoryRecord
  ) => {
    if (category === 'Complete Data Import' || category === 'Public Universities') {
      const { courses: newCourses, universities: newUnis, countries: newCountries } = importedData || {};
      
      if (newUnis && newUnis.length > 0) {
        const existingUnis = StorageService.getUniversities();
        const uniMap = new Map<string, University>();
        existingUnis.forEach((u) => uniMap.set(u.name.toLowerCase().trim(), u));
        newUnis.forEach((u: University) => uniMap.set(u.name.toLowerCase().trim(), u));
        const updatedUnis = Array.from(uniMap.values());
        StorageService.saveUniversities(updatedUnis);
        setUniversities(updatedUnis);
      }

      if (newCourses && newCourses.length > 0) {
        const existingCourses = StorageService.getCourses();
        const courseMap = new Map<string, Course>();
        existingCourses.forEach((c) => courseMap.set(`${c.course_name.toLowerCase()}_${c.university_id}`, c));
        newCourses.forEach((c: Course) => courseMap.set(`${c.course_name.toLowerCase()}_${c.university_id}`, c));
        const updatedCourses = Array.from(courseMap.values());
        StorageService.saveCourses(updatedCourses);
        setCourses(updatedCourses);
      }

      if (newCountries && newCountries.length > 0) {
        const existingCountries = StorageService.getCountries();
        const countryMap = new Map<string, CountryMaster>();
        existingCountries.forEach((c) => countryMap.set(c.code.toUpperCase(), c));
        newCountries.forEach((c: CountryMaster) => countryMap.set(c.code.toUpperCase(), c));
        const updatedCountries = Array.from(countryMap.values()).sort((a, b) => a.name.localeCompare(b.name));
        StorageService.saveCountries(updatedCountries);
        setCountries(updatedCountries);
      }
    } else if (category === 'Courses') {
      const existing = StorageService.getCourses();
      const updated = [...(importedData || []), ...existing];
      StorageService.saveCourses(updated);
      setCourses(updated);
    } else if (category === 'Universities') {
      const existing = StorageService.getUniversities();
      const updated = [...(importedData || []), ...existing];
      StorageService.saveUniversities(updated);
      setUniversities(updated);
    } else if (category === 'Countries') {
      const existing = StorageService.getCountries();
      const countryMap = new Map<string, CountryMaster>();
      existing.forEach((c) => countryMap.set(c.code.toUpperCase(), c));
      (importedData || []).forEach((c: CountryMaster) => countryMap.set(c.code.toUpperCase(), c));
      const updated = Array.from(countryMap.values()).sort((a, b) => a.name.localeCompare(b.name));
      StorageService.saveCountries(updated);
      setCountries(updated);
    }

    StorageService.addImportHistory(historyRecord);
    setImportHistory(StorageService.getImportHistory());
  };

  // Reset factory data
  const handleResetFactory = () => {
    StorageService.resetToDefaults();
    setUniversities(StorageService.getUniversities());
    setCourses(StorageService.getCourses());
    setCountries(StorageService.getCountries());
    setPrograms(StorageService.getPrograms());
    setUsers(StorageService.getUsers());
    setFranchises(StorageService.getFranchises());
    setStudentLeads(StorageService.getStudentLeads());
    setImportHistory(StorageService.getImportHistory());
    setCurrentUser(StorageService.getCurrentUser());
  };

  // Student Lead Request Handlers
  const handleSaveStudentLead = (lead: StudentLeadRequest) => {
    StorageService.saveStudentLead(lead);
    setStudentLeads(StorageService.getStudentLeads());
    setShowLeadModal(false);
    setEditingLead(null);
    setLeadModalCourse(null);
    setLeadModalStudentProfile(null);
  };

  const handleDeleteStudentLead = (leadId: string) => {
    StorageService.deleteStudentLead(leadId);
    setStudentLeads(StorageService.getStudentLeads());
  };

  const handleUpdateLeadStatus = (leadId: string, status: StudentLeadStatus, comment?: string) => {
    if (!currentUser) return;
    StorageService.updateLeadStatus(leadId, status, currentUser.name, currentUser.role, comment);
    setStudentLeads(StorageService.getStudentLeads());
  };

  const handleOpenCreateLead = (course?: Course | null, studentProfile?: StudentProfile) => {
    setEditingLead(null);
    setLeadModalCourse(course || null);
    setLeadModalStudentProfile(studentProfile || null);
    setShowLeadModal(true);
  };

  const handleOpenEditLead = (lead: StudentLeadRequest) => {
    setEditingLead(lead);
    const crs = courses.find((c) => c.course_id === lead.course_id) || null;
    setLeadModalCourse(crs);
    setLeadModalStudentProfile(null);
    setShowLeadModal(true);
  };

  // Quick navigation to Eligibility Checker with specific course
  const handleQuickCheckEligibility = (course: Course) => {
    setSelectedCourseDetail(null);
    setShowComparisonModal(false);
    setEligibilityCheckerInitialCourse(course);
    setCurrentScreen('eligibility_checker');
  };

  // Course comparison handlers
  const handleCompareTwoCourses = (c1: Course, c2: Course) => {
    setComparisonCourses([c1, c2]);
    setShowComparisonModal(true);
  };

  const handleStartComparisonFromDetail = (c: Course) => {
    const otherCourse =
      courses.find(
        (item) =>
          item.course_id !== c.course_id &&
          item.destination_country === c.destination_country
      ) ||
      courses.find((item) => item.course_id !== c.course_id) ||
      courses[0];
    setComparisonCourses([c, otherCourse || null]);
    setShowComparisonModal(true);
  };

  // Navigation handler with compare_courses modal hook
  const handleNavigate = (scr: string) => {
    if (scr === 'compare_courses') {
      if (!comparisonCourses[0] && courses.length > 0) {
        setComparisonCourses([courses[0], courses[1] || courses[0]]);
      }
      setShowComparisonModal(true);
      return;
    }
    setCurrentScreen(scr);
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FBF6F1] p-4 text-[#241512]">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-[#A8382C] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="font-display font-bold text-lg text-[#7A2820]">
            Loading Study World Consultant Portal...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FBF6F1] text-[#241512] flex flex-col font-sans selection:bg-[#C9A227] selection:text-stone-900">
      {/* Modals */}
      <StudentLeadModal
        isOpen={showLeadModal}
        onClose={() => {
          setShowLeadModal(false);
          setEditingLead(null);
          setLeadModalCourse(null);
          setLeadModalStudentProfile(null);
        }}
        onSave={handleSaveStudentLead}
        initialLead={editingLead}
        initialCourse={leadModalCourse}
        initialStudentData={leadModalStudentProfile}
        courses={courses}
        universities={universities}
        franchises={franchises}
        users={users}
        currentUser={currentUser}
      />

      <CourseDetailModal
        isOpen={!!selectedCourseDetail}
        onClose={() => setSelectedCourseDetail(null)}
        course={selectedCourseDetail}
        university={
          selectedCourseDetail
            ? universities.find((u) => u.university_id === selectedCourseDetail.university_id)
            : null
        }
        canEdit={currentUser?.role === 'Admin'}
        onEditCourse={(c) => {
          setSelectedCourseDetail(null);
          setEditingCourse(c);
          setShowCourseForm(true);
        }}
        onDeleteCourse={handleDeleteCourse}
        onCheckEligibility={handleQuickCheckEligibility}
        onCompareCourse={handleStartComparisonFromDetail}
        onCreateLead={(c) => handleOpenCreateLead(c)}
      />

      <CourseComparisonModal
        isOpen={showComparisonModal}
        onClose={() => setShowComparisonModal(false)}
        course1={comparisonCourses[0]}
        course2={comparisonCourses[1]}
        allCourses={courses}
        universities={universities}
        countries={countries}
        onChangeCourse1={(c) => setComparisonCourses([c, comparisonCourses[1]])}
        onChangeCourse2={(c) => setComparisonCourses([comparisonCourses[0], c])}
        onCheckEligibility={handleQuickCheckEligibility}
        onViewDetails={(c) => {
          setShowComparisonModal(false);
          setSelectedCourseDetail(c);
        }}
      />

      <UniversityDetailModal
        isOpen={!!selectedUniversityDetail}
        onClose={() => setSelectedUniversityDetail(null)}
        university={selectedUniversityDetail}
        courses={
          selectedUniversityDetail
            ? courses.filter((c) => c.university_id === selectedUniversityDetail.university_id)
            : []
        }
        canEdit={currentUser?.role === 'Admin'}
        onEditUniversity={(u) => {
          setSelectedUniversityDetail(null);
          setEditingUniversity(u);
          setShowUniversityForm(true);
        }}
        onDeleteUniversity={handleDeleteUniversity}
        onSelectCourse={(c) => {
          setSelectedUniversityDetail(null);
          setSelectedCourseDetail(c);
        }}
      />

      <CourseFormModal
        isOpen={showCourseForm}
        onClose={() => {
          setShowCourseForm(false);
          setEditingCourse(null);
        }}
        onSave={handleSaveCourse}
        initialCourse={editingCourse}
        universities={universities}
        countries={countries}
        programs={programs}
      />

      <UniversityFormModal
        isOpen={showUniversityForm}
        onClose={() => {
          setShowUniversityForm(false);
          setEditingUniversity(null);
        }}
        onSave={handleSaveUniversity}
        initialUniversity={editingUniversity}
        countries={countries}
      />

      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLoginSuccess={handleLoginSuccess}
        users={users}
      />

      {/* Main Top Header */}
      <Header
        currentUser={currentUser}
        onSwitchUser={handleSwitchUserRole}
        onNavigate={handleNavigate}
        onOpenLoginModal={() => setShowLoginModal(true)}
        onToggleSidebar={() => setMobileSidebarOpen(!mobileSidebarOpen)}
      />

      {/* App Body Shell with Sidebar and Main Content View */}
      <div className="flex-1 flex overflow-hidden">
        <Sidebar
          currentScreen={currentScreen}
          onNavigate={handleNavigate}
          currentUser={currentUser}
          onLogout={() => setShowLoginModal(true)}
          isOpenMobile={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />

        {/* Content Canvas */}
        <main className="flex-1 lg:pl-64 overflow-y-auto p-4 sm:p-8 max-w-7xl mx-auto w-full">
          {currentScreen === 'dashboard' && (
            <DashboardView
              universities={universities}
              courses={courses}
              importHistory={importHistory}
              leads={studentLeads}
              currentUser={currentUser}
              onNavigate={handleNavigate}
              onSelectCourse={(c) => setSelectedCourseDetail(c)}
              onSelectUniversity={(u) => setSelectedUniversityDetail(u)}
              onCreateLead={() => handleOpenCreateLead(null)}
            />
          )}

          {currentScreen === 'workspace_hub' && (
            <GoogleWorkspaceView
              currentUser={currentUser}
              studentLeads={studentLeads}
              courses={courses}
              universities={universities}
              onUpdateLead={handleSaveStudentLead}
            />
          )}

          {currentScreen === 'student_leads' && (
            <StudentLeadsView
              leads={studentLeads}
              currentUser={currentUser}
              courses={courses}
              universities={universities}
              franchises={franchises}
              users={users}
              onCreateLead={(c) => handleOpenCreateLead(c)}
              onEditLead={(l) => handleOpenEditLead(l)}
              onDeleteLead={handleDeleteStudentLead}
              onUpdateLeadStatus={handleUpdateLeadStatus}
              onSelectCourse={(c) => setSelectedCourseDetail(c)}
              onSwitchUser={(u) => {
                setCurrentUser(u);
                StorageService.saveCurrentUser(u);
              }}
            />
          )}

          {currentScreen === 'search_courses' && (
            <SearchCoursesView
              courses={courses}
              universities={universities}
              currentUser={currentUser}
              onSelectCourse={(c) => setSelectedCourseDetail(c)}
              onCheckEligibility={handleQuickCheckEligibility}
              onCompareCourses={handleCompareTwoCourses}
              onCreateLead={(c) => handleOpenCreateLead(c)}
            />
          )}

          {currentScreen === 'eligibility_checker' && (
            <StudentEligibilityChecker
              courses={courses}
              universities={universities}
              currentUser={currentUser}
              initialCourse={eligibilityCheckerInitialCourse}
              onSelectCourse={(c) => setSelectedCourseDetail(c)}
              onCreateLead={(c, profile) => handleOpenCreateLead(c, profile)}
            />
          )}

          {currentScreen === 'universities' && (
            <UniversitiesView
              universities={universities}
              courses={courses}
              countries={countries}
              currentUser={currentUser}
              onSelectUniversity={(u) => setSelectedUniversityDetail(u)}
              onAddUniversity={() => {
                setEditingUniversity(null);
                setShowUniversityForm(true);
              }}
              onEditUniversity={(u) => {
                setEditingUniversity(u);
                setShowUniversityForm(true);
              }}
              onDeleteUniversity={handleDeleteUniversity}
              onDeleteUniversities={handleDeleteUniversities}
            />
          )}

          {currentScreen === 'courses' && (
            <CoursesView
              courses={courses}
              universities={universities}
              currentUser={currentUser}
              onSelectCourse={(c) => setSelectedCourseDetail(c)}
              onAddCourse={() => {
                setEditingCourse(null);
                setShowCourseForm(true);
              }}
              onEditCourse={(c) => {
                setEditingCourse(c);
                setShowCourseForm(true);
              }}
              onDeleteCourse={handleDeleteCourse}
              onDeleteCourses={handleDeleteCourses}
            />
          )}

          {currentScreen === 'data_upload' && (
            <DataUploadView
              universities={universities}
              courses={courses}
              countries={countries}
              programs={programs}
              currentUser={currentUser}
              onImportComplete={handleImportComplete}
              onNavigate={setCurrentScreen}
            />
          )}

          {currentScreen === 'import_history' && (
            <ImportHistoryView
              importHistory={importHistory}
              onNavigate={setCurrentScreen}
            />
          )}

          {currentScreen === 'download_templates' && (
            <DownloadTemplatesView />
          )}

          {currentScreen === 'countries' && (
            <CountriesView
              countries={countries}
              currentUser={currentUser}
              onSaveCountry={handleSaveCountry}
              onDeleteCountry={handleDeleteCountry}
            />
          )}

          {currentScreen === 'programs' && (
            <ProgramsView
              programs={programs}
              currentUser={currentUser}
            />
          )}

          {currentScreen === 'requirements' && (
            <RequirementsView
              currentUser={currentUser}
            />
          )}

          {currentScreen === 'users_team' && (
            <UsersTeamView
              users={users}
              franchises={franchises}
              currentUser={currentUser}
              onSaveUser={handleSaveUser}
              onDeleteUser={handleDeleteUser}
              onSaveFranchise={handleSaveFranchise}
              onSwitchToUser={(u) => {
                setCurrentUser(u);
                StorageService.saveCurrentUser(u);
              }}
            />
          )}

          {currentScreen === 'franchises' && (
            <FranchisesView
              franchises={franchises}
              users={users}
              currentUser={currentUser}
              onSaveFranchise={handleSaveFranchise}
              onDeleteFranchise={handleDeleteFranchise}
              onSaveUser={handleSaveUser}
              onDeleteUser={handleDeleteUser}
            />
          )}

          {currentScreen === 'settings' && (
            <SettingsView
              currentUser={currentUser}
              onResetFactoryData={handleResetFactory}
              onUpdateCurrentUser={(up) => {
                if (currentUser) {
                  const updated = { ...currentUser, ...up };
                  handleSaveUser(updated);
                }
              }}
            />
          )}
        </main>
      </div>
    </div>
  );
}
