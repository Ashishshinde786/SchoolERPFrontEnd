export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface BaseEntity {
  id: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// ─── AUTH ────────────────────────────────────────────

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  role?: string;
  institutionId?: number;
  mobile?: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  userId: number;
  username: string;
  email: string;
  role: string;
  institutionId: number;
}

// ─── MASTER ──────────────────────────────────────────

export interface MasterType extends BaseEntity {
  code: string;
  name: string;
}

export interface MasterData extends BaseEntity {
  code: string;
  value: string;
  masterType: MasterType;
}

export interface MasterTypeRequest {
  code: string;
  name: string;
}

export interface MasterDataRequest {
  code: string;
  value: string;
  masterTypeId: number;
}

// ─── ACADEMIC ────────────────────────────────────────

export interface AcademicYear extends BaseEntity {
  name: string;
  isCurrent: boolean;
}

export interface AcademicYearRequest {
  name: string;
  isCurrent?: boolean;
}

export interface Course extends BaseEntity {
  courseCode: string;
  courseName: string;
  courseType: string;
}

export interface CourseRequest {
  courseCode: string;
  courseName: string;
  courseType?: string;
}

export interface AcademicClass extends BaseEntity {
  className: string;
  course?: Course;
}

export interface ClassRequest {
  className: string;
  courseId: number;
}

export interface Section extends BaseEntity {
  sectionName: string;
  academicClass?: AcademicClass;
}

export interface SectionRequest {
  sectionName: string;
  classId: number;
}

export interface Subject extends BaseEntity {
  subjectCode: string;
  subjectName: string;
  academicClass?: AcademicClass;
}

export interface SubjectRequest {
  subjectCode: string;
  subjectName: string;
  classId: number;
}

// ─── ADMISSION ───────────────────────────────────────

export interface AdmissionApplication extends BaseEntity {
  applicationNo: string;
  studentName: string;
  email: string;
  mobile: string;
  dateOfBirth: string;
  gender: string;
  classId: number;
  academicYear: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
}

export interface AdmissionRequest {
  studentName: string;
  mobile: string;
  email?: string;
  dateOfBirth?: string;
  gender?: string;
  classId?: number;
  academicYear?: string;
}

export interface Student extends BaseEntity {
  admissionNo: string;
  studentName: string;
  email: string;
  mobile: string;
  dateOfBirth: string;
  gender: string;
  classId: number;
  academicYear: string;
  applicationId: number;
}

// ─── FEE ─────────────────────────────────────────────

export interface FeeStructure extends BaseEntity {
  feeCode: string;
  feeName: string;
  amount: number;
  feeType: string;
  classId: number;
}

export interface FeeStructureRequest {
  feeCode: string;
  feeName: string;
  amount: number;
  feeType?: string;
  classId?: number;
}

export interface StudentFee extends BaseEntity {
  studentId: number;
  feeStructure?: FeeStructure;
  totalAmount: number;
  paidAmount: number;
  dueAmount: number;
  status: 'UNPAID' | 'PARTIAL' | 'PAID';
  academicYear: string;
}

export interface AssignFeeRequest {
  studentId: number;
  feeStructureId: number;
  academicYear?: string;
}

export interface Payment extends BaseEntity {
  amount: number;
  paymentMode: string;
  paymentDate: string;
  receiptNo: string;
  studentFee?: StudentFee;
}

export interface PaymentRequest {
  studentFeeId: number;
  amount: number;
  paymentMode?: string;
}

// ─── EXAM ────────────────────────────────────────────

export interface Exam extends BaseEntity {
  examCode: string;
  examName: string;
  examType: string;
  academicYear: string;
  totalMarks: number;
  passingMarks: number;
}

export interface ExamRequest {
  examCode: string;
  examName: string;
  examType?: string;
  academicYear?: string;
  totalMarks?: number;
  passingMarks?: number;
}

export interface StudentMark extends BaseEntity {
  studentId: number;
  subjectId: number;
  marksObtained: number;
  exam?: Exam;
  subjectName: string;
}

export interface StudentMarkRequest {
  studentId: number;
  examId: number;
  subjectId: number;
  subjectName?: string;
  marksObtained: number;
}

export interface Result extends BaseEntity {
  studentId: number;
  percentage: number;
  grade: string;
  totalMarksObtained: number;
  isPassed: boolean;
  exam?: Exam;
}

// ─── UI ──────────────────────────────────────────────

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
}
