import React from 'react';
import { University, Course, ImportHistoryRecord, UserAccount, StudentLeadRequest, canViewLeadRequest } from '../types';
import {
  Building2,
  BookOpen,
  Globe2,
  Calendar,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Clock,
  ShieldCheck,
  PlusCircle,
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  FileSpreadsheet,
  UserPlus,
  Users,
} from 'lucide-react';

interface DashboardViewProps {
  universities: University[];
  courses: Course[];
  importHistory: ImportHistoryRecord[];
  leads?: StudentLeadRequest[];
  currentUser: UserAccount;
  onNavigate: (screen: string) => void;
  onSelectCourse: (course: Course) => void;
  onSelectUniversity: (university: University) => void;
  onCreateLead?: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  universities,
  courses,
  importHistory,
  leads = [],
  currentUser,
  onNavigate,
  onSelectCourse,
  onSelectUniversity,
  onCreateLead,
}) => {
  const activeCourses = courses.filter((c) => c.status === 'Active');
  const inactiveCourses = courses.filter((c) => c.status !== 'Active');
  const uniqueDestinations = Array.from(new Set(courses.map((c) => c.destination_country)));
  const scholarshipsAvailableCount = courses.filter((c) => c.scholarship_available).length;

  // Filter leads visible to current user
  const visibleLeads = leads.filter((l) => canViewLeadRequest(currentUser, l));
  const recentLeads = [...visibleLeads]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 4);

  const recentCourses = [...courses]
    .sort((a, b) => new Date(b.date_added).getTime() - new Date(a.date_added).getTime())
    .slice(0, 5);

  const recentUniversities = [...universities]
    .sort((a, b) => new Date(b.last_updated).getTime() - new Date(a.last_updated).getTime())
    .slice(0, 4);

  const recentImports = [...importHistory]
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, 3);

  return (
    <div className="space-y-8 animate-fade-in text-[#241512]">
      {/* Welcome Banner */}
      <div className="relative rounded-2xl bg-gradient-to-r from-[#4A140F] via-[#7A2820] to-[#A8382C] text-white p-6 sm:p-8 overflow-hidden shadow-lg border border-[#C9A227]/30">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 rounded-full bg-white/5 pointer-events-none blur-xl" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#C9A227] text-stone-900">
                SWC Search Portal
              </span>
              <span className="text-xs text-stone-200">
                Logged in as <strong className="text-white">{currentUser.name}</strong> ({currentUser.role})
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold leading-tight">
              University & Course Search System
            </h1>
            <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
              Explore international study options, verify real-time admission requirements, and evaluate applicant eligibility across global partner institutions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('search_courses')}
              className="px-4 py-2.5 bg-white text-[#7A2820] hover:bg-[#FBF6F1] font-bold text-xs rounded-xl shadow-md flex items-center gap-2 transition-all"
            >
              <span>Search All Courses</span>
              <ArrowRight className="w-4 h-4 text-[#A8382C]" />
            </button>

            <button
              onClick={() => onNavigate('student_leads')}
              className="px-4 py-2.5 bg-[#C9A227] text-stone-900 hover:bg-[#d8b02f] font-bold text-xs rounded-xl shadow-md flex items-center gap-2 transition-all"
            >
              <UserPlus className="w-4 h-4" />
              <span>Student Leads Portal</span>
            </button>

            <button
              onClick={() => onNavigate('eligibility_checker')}
              className="px-4 py-2.5 bg-white/15 hover:bg-white/25 text-white font-bold text-xs rounded-xl border border-white/20 flex items-center gap-2 transition-all"
            >
              <ShieldCheck className="w-4 h-4 text-[#C9A227]" />
              <span>Quick Match</span>
            </button>
          </div>
        </div>
      </div>

      {/* Key Metric Stats Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* Total Universities */}
        <div
          onClick={() => onNavigate('universities')}
          className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs hover:shadow-md transition-shadow cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Partner Universities
            </span>
            <div className="p-2.5 rounded-xl bg-amber-50 text-[#7A2820] group-hover:bg-[#A8382C] group-hover:text-white transition-colors">
              <Building2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-stone-900">
              {universities.length}
            </h3>
            <p className="text-[11px] text-stone-500 mt-1 flex items-center gap-1">
              <span className="text-emerald-600 font-semibold">100% Active</span> · Worldwide Network
            </p>
          </div>
        </div>

        {/* Total Courses */}
        <div
          onClick={() => onNavigate('courses')}
          className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs hover:shadow-md transition-shadow cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Degree Courses
            </span>
            <div className="p-2.5 rounded-xl bg-rose-50 text-[#A8382C] group-hover:bg-[#A8382C] group-hover:text-white transition-colors">
              <BookOpen className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-stone-900">
              {courses.length}
            </h3>
            <p className="text-[11px] text-stone-500 mt-1">
              <strong className="text-emerald-700 font-semibold">{activeCourses.length} Active</strong> · {inactiveCourses.length} Archived
            </p>
          </div>
        </div>

        {/* Study Destinations */}
        <div
          onClick={() => onNavigate('countries')}
          className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs hover:shadow-md transition-shadow cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Study Destinations
            </span>
            <div className="p-2.5 rounded-xl bg-blue-50 text-blue-800 group-hover:bg-[#7A2820] group-hover:text-white transition-colors">
              <Globe2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-stone-900">
              {uniqueDestinations.length}
            </h3>
            <p className="text-[11px] text-stone-500 mt-1">
              UK, Australia, Canada, USA, Europe & more
            </p>
          </div>
        </div>

        {/* Scholarships Available */}
        <div
          onClick={() => onNavigate('search_courses')}
          className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs hover:shadow-md transition-shadow cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Active Scholarships
            </span>
            <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-800 group-hover:bg-[#C9A227] group-hover:text-stone-900 transition-colors">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-emerald-700">
              {scholarshipsAvailableCount}
            </h3>
            <p className="text-[11px] text-stone-500 mt-1">
              Courses with International Bursaries
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Grid: Recent Courses + Recent Updates & Data Uploads */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Recently Added Courses */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-display font-bold text-[#7A2820]">
                Recently Added Courses
              </h2>
              <p className="text-xs text-stone-500">
                Latest degrees registered with full eligibility rules
              </p>
            </div>
            <button
              onClick={() => onNavigate('search_courses')}
              className="text-xs font-bold text-[#A8382C] hover:text-[#7A2820] flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {recentCourses.map((course) => {
              const uni = universities.find((u) => u.university_id === course.university_id);
              return (
                <div
                  key={course.course_id}
                  onClick={() => onSelectCourse(course)}
                  className="p-4 bg-white rounded-xl border border-stone-200 hover:border-[#A8382C] hover:shadow-md transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-[#FBF6F1] text-stone-700 border border-stone-200">
                        {course.program}
                      </span>
                      <span className="text-xs text-stone-500">
                        {course.duration} {course.duration_unit} ({course.study_mode})
                      </span>
                      {course.scholarship_available && (
                        <span className="px-2 py-0.2 text-[10px] font-semibold rounded-full bg-amber-100 text-amber-800">
                          Scholarship
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm font-bold text-stone-900 group-hover:text-[#A8382C] transition-colors">
                      {course.course_name}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-stone-500">
                      <span className="font-semibold text-stone-700">
                        {uni?.name || course.destination_country}
                      </span>
                      <span>·</span>
                      <span>{course.city}, {course.destination_country}</span>
                      <span>·</span>
                      <span>IELTS {course.eligibility.ielts_overall}</span>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between border-t sm:border-t-0 pt-2 sm:pt-0 border-stone-100">
                    <span className="text-sm font-bold text-[#A8382C]">
                      {course.currency} {course.tuition_fee.toLocaleString()}
                    </span>
                    <span className="text-[11px] text-stone-500">
                      Intake: {course.intake_months[0]}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 1 Col: Partner Universities + Data Uploads Log */}
        <div className="space-y-6">
          {/* Recently Updated Universities */}
          <div className="p-5 bg-white rounded-2xl border border-stone-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h3 className="font-display font-bold text-sm text-[#7A2820] flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#A8382C]" />
                Partner Universities
              </h3>
              <button
                onClick={() => onNavigate('universities')}
                className="text-xs font-semibold text-[#A8382C] hover:underline"
              >
                View
              </button>
            </div>

            <div className="space-y-3">
              {recentUniversities.map((uni) => (
                <div
                  key={uni.university_id}
                  onClick={() => onSelectUniversity(uni)}
                  className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#FBF6F1] transition-colors cursor-pointer"
                >
                  <img
                    src={uni.logo_url}
                    alt={uni.name}
                    className="w-10 h-10 rounded-lg object-cover border border-stone-200 bg-white flex-shrink-0"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-stone-900 truncate">
                      {uni.name}
                    </p>
                    <p className="text-[11px] text-stone-500 truncate">
                      {uni.city}, {uni.country}
                    </p>
                  </div>
                  {uni.ranking && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 bg-stone-100 rounded-full text-stone-600 flex-shrink-0">
                      #{uni.ranking}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Recent Student Leads / Inquiries */}
          <div className="p-5 bg-white rounded-2xl border border-stone-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-[#C9A227]/20 text-[#7A2820]">
                  <UserPlus className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-sm text-[#7A2820]">
                  Recent Student Leads
                </h3>
              </div>
              <button
                onClick={() => onNavigate('student_leads')}
                className="text-xs font-bold text-[#A8382C] hover:underline flex items-center gap-1"
              >
                <span>View ({visibleLeads.length})</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {recentLeads.length === 0 ? (
              <p className="text-xs text-stone-500 py-3 text-center">
                No active student leads under your role scope.
              </p>
            ) : (
              <div className="space-y-2.5 text-xs">
                {recentLeads.map((lead) => (
                  <div
                    key={lead.id}
                    onClick={() => onNavigate('student_leads')}
                    className="p-2.5 rounded-xl bg-stone-50 hover:bg-[#FBF6F1] border border-stone-100 transition-colors cursor-pointer space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <strong className="text-stone-900 truncate max-w-[150px]">
                        {lead.student_name}
                      </strong>
                      <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-white border border-stone-200 text-stone-700">
                        {lead.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-stone-600 truncate">{lead.course_name}</p>
                    <div className="flex items-center justify-between text-[10px] text-stone-400 pt-0.5">
                      <span>{lead.counselor_name}</span>
                      <span>{lead.created_at.slice(0, 10)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Data Uploads / Activity */}
          <div className="p-5 bg-white rounded-2xl border border-stone-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h3 className="font-display font-bold text-sm text-[#7A2820] flex items-center gap-2">
                <UploadCloud className="w-4 h-4 text-[#A8382C]" />
                Recent Data Uploads
              </h3>
              {currentUser.role === 'Admin' && (
                <button
                  onClick={() => onNavigate('data_upload')}
                  className="text-xs font-semibold text-[#A8382C] hover:underline"
                >
                  Import New
                </button>
              )}
            </div>

            <div className="space-y-3 text-xs">
              {recentImports.map((imp) => (
                <div key={imp.id} className="p-2.5 rounded-xl bg-stone-50 border border-stone-100 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-stone-800 truncate max-w-[170px]">
                      {imp.file_name}
                    </span>
                    <span
                      className={`text-[9px] px-1.5 py-0.2 rounded-full font-semibold ${
                        imp.status === 'Completed'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {imp.status}
                    </span>
                  </div>
                  <div className="flex justify-between text-[11px] text-stone-500">
                    <span>{imp.category}</span>
                    <span>{imp.imported} Records</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
