export type Brand = {
  id: number;
  title: string | null;
  image: string;
  slug: string;
};

export type brandListState = {
  id?: number | null
  title?: string | null;
  brands: Brand[];
  success?: boolean;
  error: string | null;
};


export type MostSellingBrand = {
  prod_id: string;
  product_name: string;
  prod_image: string;
  brand_image: string;
  brand_slug: string;
  product_slug: string;
}


export type MostSellingBrandList = {
  most_selling_products: MostSellingBrand[] | null,
  success?: boolean,
  loading: boolean;
  error: string | null;
}

export type CategoriesBrand = {
  id: number;
  title: string;
  parent_title: string;
  slug: string;
  image: string;
  category: string;
};

export type WatchBrandListState = {
  brands: CategoriesBrand[];
  success?: boolean;
  loading: boolean;
  error: string | null;
};