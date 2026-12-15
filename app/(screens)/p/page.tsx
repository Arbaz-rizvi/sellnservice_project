import { getDynamicAllPageDataAction } from "@/app/api/blogs/blogs";
import { CitiesPageList } from "@/app/components/CitiesPageList/CitiesPageList";
import { notFound } from "next/navigation";

const DynamicRoutePage = async () => {

  const pageData = await getDynamicAllPageDataAction();


  if (!pageData) {
    notFound();
  }

//   return <CitiesPage data={pageData} />;
return <CitiesPageList pageData={pageData} />
};

export default DynamicRoutePage;