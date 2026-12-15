import "./choosebrand.scss";
import Image from "next/image";
import Link from "next/link";
import { getCategoryBrandAction } from "@/app/api/category/categories";
import { brandListState, Brand } from "@/app/states/brandState";

export const ChooseBrand = async () => {
    const allowedBrands = ["Samsung", "Apple", "OnePlus", "Realme", "Xiaomi"];
    let brands: Brand[] = [];

    try {
        const brandsData: brandListState = await getCategoryBrandAction("sell-phones");
        brands = brandsData?.brands || [];
    } catch (error) {
        console.error("Failed to fetch brands:", error);
    }

    const filteredBrands = brands.filter(
        (brand) => brand.title && allowedBrands.includes(brand.title)
    );

    return (
        <div className="choose-brand-container">
            <h4>--- OR CHOOSE BY BRAND ---</h4>

            <div className="brand-list-container">
                {filteredBrands.map((brand: Brand) => (
                    <Link
                        key={brand.slug}
                        href={`/brand/${brand.slug}`}
                        className="brand-item"
                        title={brand.slug}
                    >
                        <Image
                            src={brand.image || "/images/placeholder-brand.png"}
                            alt={brand.slug}
                            fill
                            priority
                        />
                    </Link>
                ))}

                <Link
                    href="/sell-phones/"
                    className="brand-item more-brands"
                >
                    +{Math.max(brands.length - filteredBrands.length, 0)}
                </Link>
            </div>
        </div>
    );
};