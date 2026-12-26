/** One row of the table: a section of the proposal. */
export interface Section {
  id: number;
  header: string;
  type: string;
  status: string;
  target: string;
  limit: string;
  reviewer: string;
}
