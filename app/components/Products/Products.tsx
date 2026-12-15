'use client'

import './products.scss'
import { Product } from '@/app/states/productState';
import { useSeriesHandler } from '@/app/hooks/seriesHandler';
import { DeviceCard } from '../DeviceCard/DeviceCard';
import { SeriesSidebarFilter } from '../SeriesSidebarFilter/SeriesSidebarFilter';
import { ModelSeries } from '../ModelSeries/ModelSeries';
import { NeedHelp } from '../NeedHelp/NeedHelp';
import { useEffect, useRef, useState } from 'react';


interface ProductPageProps {
    brandSlug: string;
    categorySlug: string;
    products: Product[];
    nextUrl?: string | null;
}

export const Products = ({ brandSlug, categorySlug, products, nextUrl }: ProductPageProps) => {

    const { showAll, series, productCategory, handleSeriesClick, selectedSeries } = useSeriesHandler({ brandSlug, categorySlug });

    const [allProducts, setAllProducts] = useState(products);
    const [next, setNext] = useState(nextUrl);
    const [loading, setLoading] = useState(false);

    const loadMoreRef = useRef<HTMLDivElement | null>(null);

    const loadMoreProducts = async () => {
        if (!next || loading) return;

        try {
            setLoading(true);

            const response = await fetch(next);

            if (!response.ok) {
                throw new Error("Failed to fetch products");
            }

            const data = await response.json();


            setAllProducts((prev) => [
                ...prev,
                ...data.products, // or data.results depending on API response
            ]);

            // update next page url
            setNext(data.next);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const firstEntry = entries[0];

                if (firstEntry.isIntersecting) {
                    loadMoreProducts();
                }
            },
            {
                rootMargin: "200px",
            }
        );

        const currentRef = loadMoreRef.current;

        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [next]);


    return (
        <>
            <ModelSeries series={series} selectedSeries={selectedSeries} onSeriesChange={handleSeriesClick} />

            <div className='device-selection-container'>
                <div className="device-selection-content">
                    <aside className='sidebar'>
                        <SeriesSidebarFilter
                            series={series}
                            selectedSeries={selectedSeries}
                            onSeriesChange={handleSeriesClick}
                        />
                        <NeedHelp />
                    </aside>

                    <main className="main-content">
                        <div className="devices-grid">
                            {showAll &&
                                allProducts?.map((product) => (
                                    <DeviceCard
                                        device={product}
                                        key={product.id}
                                        categorySlug={categorySlug}
                                        productSlug={product.slug}
                                    />
                                ))}

                            {productCategory?.product_series.map((product) => (
                                <DeviceCard
                                    device={product}
                                    key={product.id}
                                    categorySlug={categorySlug}
                                    productSlug={product.slug}
                                />
                            ))}
                        </div>

                        <div ref={loadMoreRef} />

                        {loading && (
                            <div className="py-4 text-center">
                                Loading more products...
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </>
    )
}