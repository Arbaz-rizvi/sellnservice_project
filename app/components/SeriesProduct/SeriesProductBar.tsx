'use client'
import "./seriesproductbar.scss"
import { brandCategoryList, brandSeriesList, ProductSeries, SeriesBrand } from '@/app/states/productState';
import { getBrandCategoryAction, getBrandSeriesAction } from '@/app/api/brands/brands';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from "react";

interface SeriesSearchPageProps {
    brandSlug: string;
    categorySlug: string;
}


export const SeriesProductBar = ({
    brandSlug,
    categorySlug
}: SeriesSearchPageProps) => {


    const [series, setSeries] = useState<brandSeriesList | null>(null);
    const [productCategory, setProductCategory] = useState<brandCategoryList | null>(null);


    useEffect(() => {
        const fetchSeries = async () => {
            const series: brandSeriesList = await getBrandSeriesAction(brandSlug);
            setSeries(series);

        };

        fetchSeries();
    }, [brandSlug]);


    const handleSeriesClick = async (slug: string) => {
        const productData: brandCategoryList = await getBrandCategoryAction(slug);
        console.log(productData);
        setProductCategory(productData);
    };

    return (
        <>
        <div className="series-container ">

            {series &&
                series.series_brand.map((series: SeriesBrand) => (
                    <div
                        key={series.id}
                        className="series"
                        onClick={() => handleSeriesClick(series.slug)}
                    >
                        <h6 className="series-title">{series.name}</h6>
                    </div>
                ))}

           
        </div>
         <div className='products-container'>
                <div className='inner-products-container'>
                    {productCategory &&
                        productCategory.product_series.map((product: ProductSeries) => (
                            <Link href={`/${categorySlug}/${brandSlug}/${product.slug}`} className='cards-container' key={product.id}>
                                <div className='cards-image-container'>
                                    {product.image ? (
                                        <Image
                                            src={product.image}
                                            alt="Phone images"
                                            fill
                                            priority
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                                        />
                                    ) : (
                                        // Optional: show a fallback or placeholder image
                                        <div className="image-placeholder">No Image</div>
                                    )}
                                </div>
                                <div className='models-container'>
                                    <div className='models-name-container'>{product.name}</div>

                                </div>
                            </Link>
                        ))
                    }
                </div>
            </div>
            </>
    );
};