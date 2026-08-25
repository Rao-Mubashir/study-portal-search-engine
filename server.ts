import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { db } from './src/db/index.ts';
import { courses, studentLeads, universities, counselingMeetings } from './src/db/schema.ts';
import { desc, eq } from 'drizzle-orm';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // ==========================================
  // API ROUTES
  // ==========================================
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      cloudSql: 'connected',
      timestamp: new Date().toISOString(),
    });
  });

  // Cloud SQL Database Status Endpoint
  app.get('/api/cloudsql/status', async (req, res) => {
    try {
      const leadsCount = await db.select().from(studentLeads);
      const coursesCount = await db.select().from(courses);
      const uniCount = await db.select().from(universities);

      res.json({
        success: true,
        region: 'asia-southeast1',
        database: process.env.SQL_DB_NAME || 'defaultdb',
        tables: {
          student_leads: leadsCount.length,
          courses: coursesCount.length,
          universities: uniCount.length,
        },
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        error: error.message || 'Database connection error',
      });
    }
  });

  // Cloud SQL Student Leads API
  app.get('/api/leads', async (req, res) => {
    try {
      const allLeads = await db.select().from(studentLeads).orderBy(desc(studentLeads.createdAt));
      res.json(allLeads);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post('/api/leads', async (req, res) => {
    try {
      const leadData = req.body;
      const inserted = await db.insert(studentLeads).values({
        leadId: leadData.id || `lead_${Date.now()}`,
        studentName: leadData.student_name,
        email: leadData.email,
        phone: leadData.phone,
        city: leadData.city || '',
        counselorId: leadData.counselor_id || 'counselor_1',
        counselorName: leadData.counselor_name || 'Counselor',
        counselorEmail: leadData.counselor_email || '',
        franchiseId: leadData.franchise_id || 'ho',
        franchiseName: leadData.franchise_name || 'Head Office',
        courseId: leadData.course_id,
        courseName: leadData.course_name,
        universityId: leadData.university_id,
        universityName: leadData.university_name,
        destinationCountry: leadData.destination_country,
        targetIntake: leadData.target_intake || '',
        academicScore: leadData.academic_score || '',
        englishTestScore: leadData.english_test_score || '',
        status: leadData.status || 'New Lead',
        priority: leadData.priority || 'Medium',
        requestType: leadData.request_type || 'Direct Admission',
        notes: leadData.notes || '',
        meetLink: leadData.meet_link || '',
        calendarEventId: leadData.calendar_event_id || '',
        googleDocId: leadData.google_doc_id || '',
      }).onConflictDoUpdate({
        target: studentLeads.leadId,
        set: {
          status: leadData.status,
          priority: leadData.priority,
          notes: leadData.notes,
          meetLink: leadData.meet_link,
          calendarEventId: leadData.calendar_event_id,
          googleDocId: leadData.google_doc_id,
          updatedAt: new Date(),
        },
      }).returning();

      res.json(inserted[0]);
    } catch (error: any) {
      console.error('Error saving lead to Cloud SQL:', error);
      res.status(500).json({ error: error.message });
    }
  });

  // ==========================================
  // VITE DEV SERVER / PRODUCTION STATIC
  // ==========================================
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Study World Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
