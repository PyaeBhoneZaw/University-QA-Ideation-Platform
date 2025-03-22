export interface Department {
    id: number;
    name: string;
  }

export interface DeaprtmentState {
  categories: Department[];
  loading: boolean;
  error: string | null;
}