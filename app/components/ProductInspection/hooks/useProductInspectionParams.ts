import { useSearchParams } from "next/navigation";
import { useMemo } from "react";

export const useProductInspectionParams = () => {
  const searchParams = useSearchParams();

  return useMemo(() => {
    const productId = searchParams.get("p_id");
    const categoryId = searchParams.get("c_id");
    const brandId = searchParams.get("b_id");
    const categorySlug = searchParams.get("c_slug");
    const variantSlug = searchParams.get("v_slug");


    const productIdNum = productId ? Number(productId) : null;
    const categoryIdNum = categoryId ? Number(categoryId) : null;
    const brandIdNum = brandId ? Number(brandId) : null;

    const isValid =
      productIdNum !== null &&
      categoryIdNum !== null &&
      brandIdNum !== null;

    return {
      productId: productIdNum,
      categoryId: categoryIdNum,
      brandId: brandIdNum,
      categorySlug,
      variantSlug,
      isValid,
    };
  }, [searchParams]);
};