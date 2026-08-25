import { relations } from 'drizzle-orm';
import { integer, pgTable, serial, text, timestamp, boolean } from 'drizzle-orm/pg-core';

// Users Table (Cloud SQL)
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(), // Firebase Auth UID
  email: text('email').notNull(),
  name: text('name').notNull().default('Staff Member'),
  role: text('role').notNull().default('counselor'), // admin, head_office, franchise_admin, counselor
  franchiseId: text('franchise_id').default('ho'),
  franchiseName: text('franchise_name').default('Head Office'),
  photoUrl: text('photo_url'),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Universities Table
export const universities = pgTable('universities', {
  id: serial('id').primaryKey(),
  universityId: text('university_id').notNull().unique(),
  name: text('name').notNull(),
  country: text('country').notNull(),
  city: text('city').notNull(),
  campus: text('campus'),
  ranking: integer('ranking'),
  worldRank: integer('world_rank'),
  logoUrl: text('logo_url'),
  websiteUrl: text('website_url'),
  commissionRate: text('commission_rate'),
  status: text('status').default('Active'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Courses Table
export const courses = pgTable('courses', {
  id: serial('id').primaryKey(),
  courseId: text('course_id').notNull().unique(),
  universityId: text('university_id').notNull(),
  universityName: text('university_name').notNull(),
  country: text('country').notNull(),
  city: text('city').notNull(),
  courseName: text('course_name').notNull(),
  discipline: text('discipline').notNull(),
  level: text('level').notNull(),
  durationYears: text('duration_years'),
  annualFee: text('annual_fee'),
  currency: text('currency').default('USD'),
  scholarshipAvailable: text('scholarship_available'),
  ieltsRequirement: text('ielts_requirement'),
  toeflRequirement: text('toefl_requirement'),
  duolingoRequirement: text('duolingo_requirement'),
  pteRequirement: text('pte_requirement'),
  moiAccepted: boolean('moi_accepted').default(false),
  gpaRequirement: text('gpa_requirement'),
  percentageRequirement: text('percentage_requirement'),
  intakes: text('intakes'),
  applicationDeadline: text('application_deadline'),
  status: text('status').default('Active'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Student Leads Table
export const studentLeads = pgTable('student_leads', {
  id: serial('id').primaryKey(),
  leadId: text('lead_id').notNull().unique(),
  studentName: text('student_name').notNull(),
  email: text('email').notNull(),
  phone: text('phone').notNull(),
  city: text('city'),
  counselorId: text('counselor_id').notNull(),
  counselorName: text('counselor_name').notNull(),
  counselorEmail: text('counselor_email'),
  franchiseId: text('franchise_id').notNull(),
  franchiseName: text('franchise_name').notNull(),
  courseId: text('course_id').notNull(),
  courseName: text('course_name').notNull(),
  universityId: text('university_id').notNull(),
  universityName: text('university_name').notNull(),
  destinationCountry: text('destination_country').notNull(),
  targetIntake: text('target_intake'),
  academicScore: text('academic_score'),
  englishTestScore: text('english_test_score'),
  status: text('status').notNull().default('New Lead'),
  priority: text('priority').notNull().default('Medium'),
  requestType: text('request_type').notNull().default('Direct Admission'),
  notes: text('notes'),
  meetLink: text('meet_link'),
  calendarEventId: text('calendar_event_id'),
  googleDocId: text('google_doc_id'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Counseling Meetings (Integrated with Google Calendar & Google Meet)
export const counselingMeetings = pgTable('counseling_meetings', {
  id: serial('id').primaryKey(),
  meetingId: text('meeting_id').notNull().unique(),
  leadId: text('lead_id'),
  studentName: text('student_name').notNull(),
  studentEmail: text('student_email').notNull(),
  counselorEmail: text('counselor_email').notNull(),
  title: text('title').notNull(),
  description: text('description'),
  meetUri: text('meet_uri'),
  calendarEventId: text('calendar_event_id'),
  startTime: timestamp('start_time').notNull(),
  endTime: timestamp('end_time').notNull(),
  status: text('status').default('scheduled'),
  createdAt: timestamp('created_at').defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  leads: many(studentLeads),
}));

export const studentLeadsRelations = relations(studentLeads, ({ one }) => ({
  counselor: one(users, {
    fields: [studentLeads.counselorId],
    references: [users.uid],
  }),
}));
