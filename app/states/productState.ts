export type Product = {
    id: number;
    highest_price: number;
    name: string;
    image: string;
    slug: string;
};

export type Accessory = {
    id: number;
    parent: string;
    image: string;
    product: string;
    weightage: number;
}

export type Warranty = {
    id: number;
    warranty: string;
    image: string;
    weightage: number;
}


export type ProductColorResult = {
    id: number;
    name: string;
    image: string;
    slug: string;
    cat_title: string,
    brand_title: string,
    cat_slug: string,
    brand_slug: string,
    product_color: ProductColor[] | []
}

export type SearchProduct = {
    id: number,
    name: string,
    slug: string,
    image: string,
    category: string,
    brand: string,
}

export type brandProductList = {
    results: Product[];
    success?: boolean;
    error: string | null;
    count: number | null;
    next: string | null;
    previous: string | null;
    cat_slug: string;
    brand_slug: string;
    brand_title: string;
    cat_title: string;
}

export type SeriesBrand = {
    id: number,
    name: string,
    image?: null;
    slug: string;
}

export type brandSeriesList = {
    id: number;
    series_brand: SeriesBrand[]
}

export type ProductSeries = {
    id: number;
    name: string;
    slug: string;
    image: string;
}

export type brandCategoryList = {
    id: number;
    product_series: ProductSeries[]
}

export type Variant = {
    id: number,
    variant: string,
    product: string,
    slug: string;
    market_retail_price: number,
}

export type newVariant = {
    id: number,
    variant: string,
    product: string,
    slug: string;
    market_retail_price: number,
}

export type Attachedaccessory = {
    id: number,
    parent: string,
    image: string,
    product: string,
    weightage: number
}

export type AttachedService = {
    id: number,
    name: string,
    service_image: string,
    price: number;
    repair_description: string;
}

export type ProductAttachedServiceResult = {
    id: number;
    name: string;
    image: string;
    slug: string;
    attached_repair_service: AttachedService[] | []
}

export type ProductDetail = {
    id: number,
    name: string,
    product_category: string,
    product_series: string,
    cat_title: string,
    brand_title: string,
    cat_slug: string,
    brand_slug: string,
    image: string,
    variants: Variant[],
    attachedaccessory: Attachedaccessory[],
}

export type ProductDetailWarrantyAccessory = {
    accessories: Accessory[] | [],
    warranty: Warranty[] | [],
    error: string | null,
}

export type SearchProductState = {
    results: SearchProduct[] | undefined,
    success?: boolean,
    error: string | null,
    loading: boolean,
    next?: string | null,
    previous?: string | null,
    count?: number | null
}

export type ProductDetailState = {
    results: ProductDetail,
    success?: boolean,
    error: string | null,
}

export type ProductColorState = {
    results: ProductColorResult,
    success?: boolean,
    error: string | null,
}

export type ProductAttachedServiceState = {
    results: ProductAttachedServiceResult,
    success?: boolean,
    error: string | null,
}

export type Brand = {
    slug: string;
    title: string;
};

type BrandResponse = {
    count: number;
    next: string | null;
    previous: string | null;
    type: "brand";
    brand: {
        slug: string;
        title: string;
        cat_title: string;
    };
    products: Product[];
};


export type ProductDetailsResponse = {
  type: "product";
  product: {
    id: number;
    name: string;
    slug: string;
    product_category: string;
    product_series: string;
    cat_title: string;
    brand_title: string;
    cat_slug: string;
    brand_slug: string;
    image: string;
    variants: Variant[];
    attachedaccessory: Accessory[];
  };
};

export type VariantResponse = {
  type: "variant";
  product: {
    id: number;
    name: string;
    slug: string;
    image: string;
    category_id: number;
    brand_id: number;
    brand_slug: string;
    brand_title: string;
    category_slug: string;
    category_title: string;
  };
  variant: {
    id: number;
    name: string;
    price: number;
    slug: string;
  };
};

type RepairBrandResponse = {
  type: "repair_brand";
  count: number;
  next: string | null;
  previous: string | null;
  products: Product[];
  brand_slug: string;
  brand_title: string;
  cat_slug: string;
  cat_title: string;
};

export type ProductColor = {
    id: number;
    title: string;
    product_color_value: string;
    slug: string;
};

export type RepairProduct = {
        id: number;
        name: string;
        image: string;
        slug: string;
        cat_title: string;
        brand_title: string;
        cat_slug: string;
        brand_slug: string;
        product_color: ProductColor[];
};

type RepairProductResponse = {
  type: "repair_product";
  product: RepairProduct;
};



export type ProductPageData =
  | BrandResponse
  | ProductDetailsResponse
  | VariantResponse;

  export type RepairProductPageData =
  | RepairBrandResponse
  | RepairProductResponse;