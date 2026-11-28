export interface Student {
  id: string;
  srn: string;
  name: string;
  course: string;
}

export interface StudentFormValues {
  srn: string;
  name: string;
  course: string;
}

export interface StudentFormErrors {
  srn?: string;
  name?: string;
  course?: string;
}
