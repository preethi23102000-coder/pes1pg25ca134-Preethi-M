import { Pencil, SearchX, Trash2, Users } from 'lucide-react';
import type { Student } from '../types/student';

interface StudentTableProps {
  students: Student[];
  totalCount: number;
  searchQuery: string;
  editingId: string | null;
  onEdit: (student: Student) => void;
  onDelete: (id: string) => void;
  onClearSearch: () => void;
}

export function StudentTable({
  students,
  totalCount,
  searchQuery,
  editingId,
  onEdit,
  onDelete,
  onClearSearch,
}: StudentTableProps) {
  if (totalCount === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl px-6 py-14 text-center">
        <div className="mx-auto w-10 h-10 rounded-lg bg-slate-100 text-slate-500 flex items-center justify-center mb-3">
          <Users className="w-5 h-5" aria-hidden="true" />
        </div>
        <h3 className="text-sm font-semibold text-slate-900">
          No student records yet
        </h3>
        <p className="text-sm text-slate-500 mt-1 max-w-sm mx-auto">
          Use the form above to add a student SRN, full name, and course to the
          register.
        </p>
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl px-6 py-14 text-center">
        <div className="mx-auto w-10 h-10 rounded-lg bg-slate-100 text-slate-500 flex items-center justify-center mb-3">
          <SearchX className="w-5 h-5" aria-hidden="true" />
        </div>
        <h3 className="text-sm font-semibold text-slate-900">
          No matching students found
        </h3>
        <p className="text-sm text-slate-500 mt-1">
          No records match <span className="font-medium text-slate-700">&ldquo;{searchQuery}&rdquo;</span> by name, SRN/ID, or course.
        </p>
        <button
          type="button"
          onClick={onClearSearch}
          className="mt-4 inline-flex items-center px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 transition-colors cursor-pointer"
        >
          Clear search
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-600">
              <th scope="col" className="py-3 pl-6 pr-4 whitespace-nowrap">
                ID / SRN
              </th>
              <th scope="col" className="py-3 px-4 whitespace-nowrap">
                Name
              </th>
              <th scope="col" className="py-3 px-4 whitespace-nowrap">
                Course
              </th>
              <th
                scope="col"
                className="py-3 pl-4 pr-6 text-right whitespace-nowrap"
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-sm">
            {students.map((student) => {
              const isRowEditing = student.id === editingId;
              return (
                <tr
                  key={student.id}
                  className={`transition-colors ${
                    isRowEditing
                      ? 'bg-blue-50/60'
                      : 'hover:bg-slate-50/80'
                  }`}
                >
                  <td className="py-3.5 pl-6 pr-4 font-mono text-xs font-medium text-slate-700 tabular-nums whitespace-nowrap">
                    {student.srn}
                  </td>
                  <td className="py-3.5 px-4 font-medium text-slate-900">
                    {student.name}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">
                    {student.course}
                  </td>
                  <td className="py-3.5 pl-4 pr-6 text-right whitespace-nowrap">
                    <div className="inline-flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => onEdit(student)}
                        aria-label={`Edit ${student.name}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(student.id)}
                        aria-label={`Delete ${student.name}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-700 bg-white border border-red-200 rounded-md hover:bg-red-50 hover:border-red-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
