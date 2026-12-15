import Link from "next/link";
import "./citiespagelist.scss";

type PageData = {
  slug: string;
  meta_title: string;
  meta_description: string;
};

type CitiesPageProps = {
  pageData: PageData[];
};

export const CitiesPageList = async ({ pageData }: CitiesPageProps) => {
  return (
    <section className="cities-page">
      <div className="cities-page__container">
        <h2 className="cities-page__heading">
           Discover More
        </h2>

        <div className="cities-page__grid">
          {pageData?.map((page) => (
            <Link
              key={page.slug}
              href={`/p/${page.slug}`}
              className="cities-page__card"
            >
              <h3 className="cities-page__title">
                {page.meta_title}
              </h3>

              <p className="cities-page__description">
                {page.meta_description}
              </p>

              <span className="cities-page__link">
                View Page →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};