"use client";
import { useEffect, useState } from 'react'
import { brandCategoryList, brandSeriesList } from '../states/productState';
import { getBrandCategoryAction, getBrandSeriesAction } from '../api/brands/brands';

interface SeriesSlugProps {
    brandSlug: string;
    categorySlug?: string;
}

export const useSeriesHandler = ({ brandSlug, categorySlug }: SeriesSlugProps) => {

    const [showAll, setShowAll] = useState(true);
    const [series, setSeries] = useState<brandSeriesList | null>(null);
    const [selectedSeries, setSelectedSeries] = useState<string| null>(null);
    const [productCategory, setProductCategory] = useState<brandCategoryList | null>(null);

    useEffect(() => {
        if (categorySlug?.startsWith("sell-")) {
            const fetchSeries = async () => {
                const series: brandSeriesList = await getBrandSeriesAction(brandSlug);
                setSeries(series);

            };

            fetchSeries();
        }

    }, [brandSlug, categorySlug]);

    const handleSeriesClick = async (slug: string) => {
      
            setSelectedSeries(slug);
            setShowAll(true);
     

        const productData: brandCategoryList = await getBrandCategoryAction(slug);
        setProductCategory(productData);
        setShowAll(false);
        // setShowUpper(true);
        // setShowBottom(false);
    };

    return { showAll, series, productCategory, handleSeriesClick, selectedSeries }
}
