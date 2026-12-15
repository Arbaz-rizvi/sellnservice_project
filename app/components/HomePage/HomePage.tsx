import React from "react";
// import { Banners } from "../Banners/Banners";
// import { ServiceCard } from "../Services/ServiceCard";
// import { HowSNSWork } from "../SellNServiceWork/HowSNSWork";
import { ExicitingOffers } from "../ExcitingOffers/ExicitingOffers";
// import { WhyChooseUs } from '../WhyChooseUs/WhyChooseUs'
import { Blogs } from "../Blogs/Blogs";
import MemoizedProductSellingDetail from "../ProductSellingDetails/ProductSellingDetails";
// import RemoveLocalStorage from "@/app/CustomHooks/RemoveLocalStorage";
import { WhyChooseUs2 } from "../WhyChooseUs2/WhyChooseUs2";
import { NewServiceCard } from "../NewServiceCard/NewSerivceCard";
import { SelectYourDevice } from "../SelectYourDevice/SelectYourDevice";
import { SellNservicePromise } from "../SellNservicePromise/SellNservicePromise";
import { RecentValuation } from "../RecentValuation/RecentValuation";
import { CtaCard } from "../CtaCard/CtaCard";
import { BlogListState } from "@/app/states/blogState";
import { ExcitingOfferListState } from "@/app/states/offersState";
import { Banner } from "@/app/states/banner";
import { CategoryListState, RepairCategoryListState } from "@/app/states/categoryState";
import { CustomerSupport } from "../CustomerSupport/CustomerSupport";
import RemoveLocalStorage from "@/app/CustomHooks/RemoveLocalStorage";
// import { getCategoryAction, getRepairCategoryAction } from "@/app/api/category/categories";

interface ProductItem {
  id: number;
  name: string;
  slug: string;
  image: string;
  highest_price: number;
  product_brand_slug: string;
  product_category_slug: string;
}

// interface TopAppleProductResponse {
//   results: ProductItem[];
// }


interface HomePageProps {
  blogs: BlogListState;
  exciting_offers: ExcitingOfferListState;
  banners: Banner[];
  categories: CategoryListState;
  repairCategories: RepairCategoryListState;
  topApples: ProductItem[]; // You can replace 'any' with the actual type if you have it defined
}

export const HomePage = ({ blogs, exciting_offers, banners, categories, repairCategories, topApples }: HomePageProps) => {
  // const { categories }: CategoryListState = await getCategoryAction();
  // const { repair_categories }: RepairCategoryListState = await getRepairCategoryAction();

  return (
    <div >
      {/* <FeedBack />
      <Whatsapp /> */}
      <RemoveLocalStorage />
       <CustomerSupport />
      {/* <RemoveLocalStorage /> */}
      <NewServiceCard banners={banners} />
      <SelectYourDevice categories={categories.categories} repair_categories={repairCategories.repair_categories} />
      <SellNservicePromise />
      <RecentValuation topApples={topApples} />
      <CtaCard />
      {/* <Banners />
      <ServiceCard />
      <HowSNSWork /> */}
      <ExicitingOffers exciting_offers={exciting_offers} />
      <WhyChooseUs2 />
      {/* <WhyChooseUs /> */}
      {/* <Testimonials />  */}
      {/* <FooterBanner /> */}
      <Blogs blogs={blogs} />
      <MemoizedProductSellingDetail />
    </div>
  );
};
