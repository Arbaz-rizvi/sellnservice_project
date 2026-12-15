import { getProductVariantNewBySlugAction, getProductWarrantyAccessoriesAction } from '@/app/api/product/products';
import { getQuestionActions } from '@/app/api/questionnaire/questionnaire';
import { NewProductInspection } from '@/app/components/NewProductInspection/NewProductInspection';
// import { PageNotFound } from '@/app/components/PageNotfound/PageNotFound';
// import ProductInspection from '@/app/components/ProductInspection/ProductInspection';
// import { LocationState } from '@/app/states/questionnaireState';
import { notFound } from 'next/navigation';
// import ProductInspection from '@/app/components/ProductInspection/ProductInspection';
// import { redirect } from "next/navigation";
import React from 'react'

type ProductInspectionPageProps = {
  searchParams: Promise<{
    key: string;
  }>;
};

export async function generateMetadata() {
  return {
    alternates: {
      canonical: "https://www.sellnservice.com/sell/product-inspection",
    },
  };
}

const ProductInspectionPage = async ({ searchParams }: ProductInspectionPageProps) => {
  const {
    key
  } = await searchParams;

  if (!key) {
    notFound();
  }


  const [ productRes] = await Promise.all([
    getProductVariantNewBySlugAction(key),
  ]);

  if (!productRes || productRes.error) {
    notFound();
  }

  const { product } = productRes;

  console.log(productRes, "productRes....");

  const [questionRes, warrantyRes] = await Promise.allSettled([
    getQuestionActions(
      String(product.id),
      String(product.category_id),
      String(product.brand_id)
    ),
    getProductWarrantyAccessoriesAction(
      product.category_id,
      product.id
    ),
  ]);

 console.log(warrantyRes, "warrantyRes....");
  const deviceQuestions =
    questionRes.status === "fulfilled"
      ? questionRes.value?.questionnaire
      : null;

  const warrantyAccessories =
    warrantyRes.status === "fulfilled"
      ? warrantyRes.value
      : null;


  return (
    // <ProductInspection
    //   deviceQuestions={deviceQuestions}
    //   warrantyAccessories={warrantyAccessories}
    //   product={productRes}
    // />
    <NewProductInspection
      deviceQuestions={deviceQuestions}
      warrantyAccessories={warrantyAccessories}
      product={productRes}
    />
  );
};

export default ProductInspectionPage;