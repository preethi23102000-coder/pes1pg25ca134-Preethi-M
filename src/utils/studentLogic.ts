import type { Student, StudentFormErrors, StudentFormValues } from '../types/student';

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 'stu-1',
    srn: 'PES2UG23CA001',
    name: 'Aarav Kulkarni',
    course: 'MCA - Web Application Frameworks',
  },
  {
    id: 'stu-2',
    srn: 'PES2UG23CA014',
    name: 'Diya Nair',
    course: 'MCA - Cloud Computing',
  },
  {
    id: 'stu-3',
    srn: 'PES2UG23CA027',
    name: 'Rohan Deshmukh',
    course: 'BCA - Data Structures',
  },
  {
    id: 'stu-4',
    srn: 'PES2UG23CA039',
    name: 'Meera Iyer',
    course: 'MCA - Full Stack Development',
  },
];

export function validateStudentForm(
  values: StudentFormValues,
  existingStudents: Student[],
  editingId: string | null = null
): StudentFormErrors {
  const errors: StudentFormErrors = {};
  const trimmedSrn = values.srn.trim();
  const trimmedName = values.name.trim();
  const trimmedCourse = values.course.trim();

  if (!trimmedSrn) {
    errors.srn = 'SRN / Student ID is required.';
  } else {
    const duplicate = existingStudents.some(
      (student) =>
        student.id !== editingId &&
        student.srn.trim().toLowerCase() === trimmedSrn.toLowerCase()
    );
    if (duplicate) {
      errors.srn = 'A student with this SRN / ID already exists.';
    }
  }

  if (!trimmedName) {
    errors.name = 'Student name is required.';
  }

  if (!trimmedCourse) {
    errors.course = 'Course name is required.';
  }

  return errors;
}

export function hasValidationErrors(errors: StudentFormErrors): boolean {
  return Boolean(errors.srn || errors.name || errors.course);
}

export function addStudentRecord(
  students: Student[],
  values: StudentFormValues,
  idGenerator: () => string = () =>
    `stu-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
): Student[] {
  const nextStudent: Student = {
    id: idGenerator(),
    srn: values.srn.trim(),
    name: values.name.trim(),
    course: values.course.trim(),
  };
  return [nextStudent, ...students];
}

export function updateStudentRecord(
  students: Student[],
  editingId: string,
  values: StudentFormValues
): Student[] {
  return students.map((student) =>
    student.id === editingId
      ? {
          ...student,
          srn: values.srn.trim(),
          name: values.name.trim(),
          course: values.course.trim(),
        }
      : student
  );
}

export function deleteStudentRecord(
  students: Student[],
  targetId: string
): Student[] {
  return students.filter((student) => student.id !== targetId);
}

export function filterStudents(students: Student[], query: string): Student[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return students;
  }

  return students.filter(
    (student) =>
      student.name.toLowerCase().includes(normalized) ||
      student.srn.toLowerCase().includes(normalized) ||
      student.course.toLowerCase().includes(normalized)
  );
}
