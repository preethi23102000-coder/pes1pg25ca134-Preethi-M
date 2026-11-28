import React from 'react';
import { AlertCircle, Check, Plus, X } from 'lucide-react';
import type { StudentFormErrors, StudentFormValues } from '../types/student';

interface StudentFormProps {
  values: StudentFormValues;
  errors: StudentFormErrors;
  isEditing: boolean;
  editingStudentName?: string;
  onChange: (field: keyof StudentFormValues, value: string) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  onCancelEdit: () => void;
}

export function StudentForm({
  values,
  errors,
  isEditing,
  editingStudentName,
  onChange,
  onSubmit,
  onCancelEdit,
}: StudentFormProps) {
  return (
    <section
      aria-labelledby="student-form-heading"
      className="bg-white border border-slate-200 rounded-xl p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
        <div>
          <h2
            id="student-form-heading"
            className="text-base font-semibold text-slate-900"
          >
            {isEditing ? 'Edit Student Record' : 'Add New Student'}
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">
            {isEditing
              ? `Updating profile details for ${editingStudentName ?? 'selected student'}.`
              : 'Enter the student SRN, full name, and enrolled course.'}
          </p>
        </div>
        {isEditing && (
          <span className="text-xs font-medium text-blue-700">
            Editing mode
          </span>
        )}
      </div>

      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="student-srn"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              SRN / Student ID <span className="text-red-600">*</span>
            </label>
            <input
              id="student-srn"
              name="srn"
              type="text"
              value={values.srn}
              onChange={(e) => onChange('srn', e.target.value)}
              placeholder="e.g. PES2UG23CA042"
              aria-invalid={Boolean(errors.srn)}
              aria-describedby={errors.srn ? 'student-srn-error' : undefined}
              className={`w-full px-3.5 py-2 text-sm font-mono bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 placeholder:font-sans focus:outline-none focus:ring-2 transition-colors ${
                errors.srn
                  ? 'border-red-500 focus:ring-red-200 focus:border-red-600'
                  : 'border-slate-300 focus:ring-blue-100 focus:border-blue-600'
              }`}
            />
            {errors.srn && (
              <p
                id="student-srn-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600"
              >
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.srn}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="student-name"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Student Name <span className="text-red-600">*</span>
            </label>
            <input
              id="student-name"
              name="name"
              type="text"
              value={values.name}
              onChange={(e) => onChange('name', e.target.value)}
              placeholder="e.g. Ananya Rao"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'student-name-error' : undefined}
              className={`w-full px-3.5 py-2 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
                errors.name
                  ? 'border-red-500 focus:ring-red-200 focus:border-red-600'
                  : 'border-slate-300 focus:ring-blue-100 focus:border-blue-600'
              }`}
            />
            {errors.name && (
              <p
                id="student-name-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600"
              >
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.name}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="student-course"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Course <span className="text-red-600">*</span>
            </label>
            <input
              id="student-course"
              name="course"
              type="text"
              value={values.course}
              onChange={(e) => onChange('course', e.target.value)}
              placeholder="e.g. MCA - Web Frameworks"
              aria-invalid={Boolean(errors.course)}
              aria-describedby={errors.course ? 'student-course-error' : undefined}
              className={`w-full px-3.5 py-2 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
                errors.course
                  ? 'border-red-500 focus:ring-red-200 focus:border-red-600'
                  : 'border-slate-300 focus:ring-blue-100 focus:border-blue-600'
              }`}
            />
            {errors.course && (
              <p
                id="student-course-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600"
              >
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.course}</span>
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-slate-100">
          {isEditing && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span>Cancel</span>
            </button>
          )}
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-5 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isEditing ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Save Changes</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add Student</span>
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
}
