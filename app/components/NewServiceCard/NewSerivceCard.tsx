import { Banner } from "@/app/states/banner";
import { ChooseBrand } from "../ChooseBrand/ChooseBrand";
import { ClientServiceCard } from "../ClientServiceCard/ClientServiceCard";

interface NewServiceCardProps {
  banners?: Banner[];
}

export const NewServiceCard = async ({ banners }: NewServiceCardProps) => {
  return (
     <ClientServiceCard banners={banners}>
      <ChooseBrand />
    </ClientServiceCard>
  );
};