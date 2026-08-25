import {
  collection,
  doc,
  setDoc,
  getDocs,
  deleteDoc,
  onSnapshot,
  query,
  where,
  orderBy,
  Unsubscribe,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Course, StudentLeadRequest, University } from '../types';

export enum OperationType {
  CREATE = 'create',
  READ = 'read',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path?: string
): never {
  const errObj = error instanceof Error ? error : new Error(String(error));
  console.error(`Firestore ${operationType} failed at [${path || 'unknown'}]:`, errObj);
  throw new Error(`Firestore ${operationType} operation failed on ${path || 'collection'}: ${errObj.message}`);
}

export const FirestoreService = {
  // ==========================================
  // STUDENT LEADS CLOUD REPOSITORY
  // ==========================================
  async saveLead(lead: StudentLeadRequest): Promise<void> {
    try {
      const docRef = doc(db, 'student_leads', lead.id);
      await setDoc(docRef, {
        ...lead,
        updated_at: new Date().toISOString(),
      }, { merge: true });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `student_leads/${lead.id}`);
    }
  },

  async getLeads(): Promise<StudentLeadRequest[]> {
    try {
      const colRef = collection(db, 'student_leads');
      const snap = await getDocs(colRef);
      return snap.docs.map((d) => d.data() as StudentLeadRequest);
    } catch (error) {
      console.warn('Firestore getLeads fallback:', error);
      return [];
    }
  },

  async deleteLead(id: string): Promise<void> {
    try {
      const docRef = doc(db, 'student_leads', id);
      await deleteDoc(docRef);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `student_leads/${id}`);
    }
  },

  subscribeToLeads(
    onData: (leads: StudentLeadRequest[]) => void,
    onError?: (err: Error) => void
  ): Unsubscribe {
    const colRef = collection(db, 'student_leads');
    return onSnapshot(
      colRef,
      (snapshot) => {
        const leads = snapshot.docs.map((d) => d.data() as StudentLeadRequest);
        onData(leads);
      },
      (error) => {
        console.warn('Leads snapshot listener error:', error);
        if (onError) onError(error);
      }
    );
  },

  // ==========================================
  // UNIVERSITIES & COURSES CLOUD REPOSITORY
  // ==========================================
  async syncUniversities(universities: University[]): Promise<void> {
    try {
      for (const uni of universities.slice(0, 50)) {
        const docRef = doc(db, 'universities', uni.university_id);
        await setDoc(docRef, { ...uni, updated_at: new Date().toISOString() }, { merge: true });
      }
    } catch (error) {
      console.warn('syncUniversities warning:', error);
    }
  },

  async syncCourses(courses: Course[]): Promise<void> {
    try {
      for (const course of courses.slice(0, 100)) {
        const docRef = doc(db, 'courses', course.course_id);
        await setDoc(docRef, { ...course, updated_at: new Date().toISOString() }, { merge: true });
      }
    } catch (error) {
      console.warn('syncCourses warning:', error);
    }
  },
};
