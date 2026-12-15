export type Variant = {
    id: number,
    variant: string,
    product: string,
    market_retail_price: number,
}

export type Parent = {
    id: number,
    name: string,
    slug: string,
    product_brand_slug: string,
    product_category_slug: string,
    image: string,
    variants: Variant[]
}

export type Result = {
    id: number,
    description: string,
    parent: Parent
}

export type ExcitingOfferListState = {
    results: Result[] | undefined,
    success?: boolean,
    // loading: boolean,
    error: string | null
}
