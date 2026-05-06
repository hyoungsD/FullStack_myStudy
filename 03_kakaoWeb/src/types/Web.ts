

export type Web = {
  title: string;
  contents: string;
  url: string;
  datetime: string;
}

export type ApiResponse<T> = {
  documents: T[];
  meta: {
    total_count: number;
    pageable_count: number;
    is_end: boolean;
  }
}
