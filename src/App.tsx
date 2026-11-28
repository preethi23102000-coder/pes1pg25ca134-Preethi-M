/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import { StudentForm } from './components/StudentForm';
import { StudentTable } from './components/StudentTable';
import type { Student, StudentFormErrors, StudentFormValues } from './types/student';
import {
  INITIAL_STUDENTS,
  addStudentRecord,
  deleteStudentRecord,
  filterStudents,
  hasValidationErrors,
  updateStudentRecord,
  validateStudentForm,
} from './utils/studentLogic';

const EMPTY_FORM: StudentFormValues = {
  srn: '',
  name: '',
  course: '',
};

export default function App() {
  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);
  const [formValues, setFormValues] = useState<StudentFormValues>(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState<StudentFormErrors>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [feedbackMessage, setFeedbackMessage] = useState<string>('');

  const filteredStudents = filterStudents(students, searchQuery);
  const editingStudent = editingId
    ? students.find((s) => s.id === editingId)
    : undefined;

  function handleFieldChange(field: keyof StudentFormValues, value: string) {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (feedbackMessage) {
      setFeedbackMessage('');
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const errors = validateStudentForm(formValues, students, editingId);
    if (hasValidationErrors(errors)) {
      setFormErrors(errors);
      setFeedbackMessage('');
      return;
    }

    if (editingId) {
      const targetName = formValues.name.trim();
      setStudents((prev) => updateStudentRecord(prev, editingId, formValues));
      setEditingId(null);
      setFormValues(EMPTY_FORM);
      setFormErrors({});
      setFeedbackMessage(`Updated record for ${targetName}.`);
    } else {
      const targetName = formValues.name.trim();
      setStudents((prev) => addStudentRecord(prev, formValues));
      setFormValues(EMPTY_FORM);
      setFormErrors({});
      setFeedbackMessage(`Added ${targetName} to the register.`);
    }
  }

  function handleStartEdit(student: Student) {
    setEditingId(student.id);
    setFormValues({
      srn: student.srn,
      name: student.name,
      course: student.course,
    });
    setFormErrors({});
    setFeedbackMessage('');
  }

  function handleCancelEdit() {
    setEditingId(null);
    setFormValues(EMPTY_FORM);
    setFormErrors({});
  }

  function handleDelete(id: string) {
    const target = students.find((s) => s.id === id);
    setStudents((prev) => deleteStudentRecord(prev, id));
    if (editingId === id) {
      setEditingId(null);
      setFormValues(EMPTY_FORM);
      setFormErrors({});
    }
    if (target) {
      setFeedbackMessage(`Removed ${target.name} from the register.`);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <span className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            Student Profile Management System
          </span>
          <nav
            aria-label="Primary"
            className="hidden sm:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#student-form-heading"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Add Record
            </a>
            <a
              href="#student-directory-heading"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Directory
            </a>
          </nav>
          <div className="text-xs font-medium text-slate-600 tabular-nums whitespace-nowrap shrink-0">
            {students.length} {students.length === 1 ? 'Student' : 'Students'}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Student Register
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Add, update, remove, and search student profiles in active session state.
            </p>
          </div>
          {feedbackMessage && (
            <p
              role="status"
              aria-live="polite"
              className="text-sm font-medium text-emerald-700"
            >
              {feedbackMessage}
            </p>
          )}
        </div>

        <StudentForm
          values={formValues}
          errors={formErrors}
          isEditing={Boolean(editingId)}
          editingStudentName={editingStudent?.name}
          onChange={handleFieldChange}
          onSubmit={handleSubmit}
          onCancelEdit={handleCancelEdit}
        />

        <section
          aria-labelledby="student-directory-heading"
          className="space-y-3"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-baseline gap-2.5">
              <h2
                id="student-directory-heading"
                className="text-base font-semibold text-slate-900"
              >
                Enrolled Students
              </h2>
              <span className="text-xs text-slate-500 tabular-nums">
                Showing {filteredStudents.length} of {students.length}
              </span>
            </div>

            <div className="relative w-full sm:w-80">
              <label htmlFor="student-search" className="sr-only">
                Search students by name, SRN, or course
              </label>
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="student-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, SRN/ID, or course..."
                className="w-full pl-9 pr-9 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-600 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 rounded cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <StudentTable
            students={filteredStudents}
            totalCount={students.length}
            searchQuery={searchQuery}
            editingId={editingId}
            onEdit={handleStartEdit}
            onDelete={handleDelete}
            onClearSearch={() => setSearchQuery('')}
          />
        </section>
      </main>
    </div>
  );
}
