import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_STUDENTS,
  addStudentRecord,
  deleteStudentRecord,
  filterStudents,
  hasValidationErrors,
  updateStudentRecord,
  validateStudentForm,
} from './studentLogic';

test('validateStudentForm rejects blank fields', () => {
  const errors = validateStudentForm(
    { srn: '   ', name: '', course: '  ' },
    INITIAL_STUDENTS
  );
  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.srn);
  assert.ok(errors.name);
  assert.ok(errors.course);
});

test('validateStudentForm rejects duplicate SRN on add, allows same SRN when editing same record', () => {
  const duplicateErrors = validateStudentForm(
    { srn: 'pes2ug23ca001', name: 'Test Student', course: 'MCA' },
    INITIAL_STUDENTS,
    null
  );
  assert.equal(hasValidationErrors(duplicateErrors), true);
  assert.ok(duplicateErrors.srn);

  const editSelfErrors = validateStudentForm(
    { srn: 'PES2UG23CA001', name: 'Aarav Kulkarni', course: 'MCA Updated' },
    INITIAL_STUDENTS,
    'stu-1'
  );
  assert.equal(hasValidationErrors(editSelfErrors), false);
});

test('addStudentRecord adds a trimmed student record immutably', () => {
  const originalLength = INITIAL_STUDENTS.length;
  const updated = addStudentRecord(
    INITIAL_STUDENTS,
    {
      srn: ' PES2UG23CA099 ',
      name: ' Kabir Sharma ',
      course: ' MCA - Distributed Systems ',
    },
    () => 'stu-test'
  );

  assert.equal(INITIAL_STUDENTS.length, originalLength);
  assert.equal(updated.length, originalLength + 1);
  assert.deepEqual(updated[0], {
    id: 'stu-test',
    srn: 'PES2UG23CA099',
    name: 'Kabir Sharma',
    course: 'MCA - Distributed Systems',
  });
});

test('updateStudentRecord updates only the selected student', () => {
  const updated = updateStudentRecord(INITIAL_STUDENTS, 'stu-2', {
    srn: 'PES2UG23CA014',
    name: 'Diya Menon',
    course: 'MCA - AI Systems',
  });

  assert.equal(updated.length, INITIAL_STUDENTS.length);
  assert.equal(updated[1].name, 'Diya Menon');
  assert.equal(updated[1].course, 'MCA - AI Systems');
  assert.equal(updated[0].name, INITIAL_STUDENTS[0].name);
});

test('deleteStudentRecord removes only the selected student', () => {
  const updated = deleteStudentRecord(INITIAL_STUDENTS, 'stu-2');
  assert.equal(updated.length, INITIAL_STUDENTS.length - 1);
  assert.equal(
    updated.some((s) => s.id === 'stu-2'),
    false
  );
});

test('filterStudents matches partial name, SRN, or course and returns empty on no-match', () => {
  const byName = filterStudents(INITIAL_STUDENTS, 'aarav');
  assert.equal(byName.length, 1);
  assert.equal(byName[0].id, 'stu-1');

  const byId = filterStudents(INITIAL_STUDENTS, 'ca027');
  assert.equal(byId.length, 1);
  assert.equal(byId[0].id, 'stu-3');

  const byCourse = filterStudents(INITIAL_STUDENTS, 'cloud');
  assert.equal(byCourse.length, 1);
  assert.equal(byCourse[0].id, 'stu-2');

  const noMatch = filterStudents(INITIAL_STUDENTS, 'nonexistent-query');
  assert.equal(noMatch.length, 0);
});
