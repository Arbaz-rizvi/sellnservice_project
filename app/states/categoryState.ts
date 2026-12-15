export type Category = {
  id: number;
  slug: string;
  title: string;
  image: string;
};

export type CategoryListState = {
  categories: Category[];
  success?: boolean;
  page: number | null;
  pages: number | null;
  error: string | null;
};


export type RepairCategory = {
  id: number;
  slug: string;
  title: string;
  image: string;
};

export type RepairCategoryListState = {
  repair_categories: RepairCategory[];
  success?: boolean;
  page: number | null;
  pages: number | null;
  error: string | null;
};
