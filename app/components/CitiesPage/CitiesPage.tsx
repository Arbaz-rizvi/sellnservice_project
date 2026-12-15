

interface citiesData {
    meta_title: string;
    meta_description: string;
    page_content_2: string;
    slug: string;
}

type CitiesPageProps = {
    data: citiesData;
};

export const CitiesPage = async ({ data }: CitiesPageProps) => {

    return (
        <div className="blog-details-container">
            <div className="inner-blog-details-container">
                <div className="blog-artical-container">

                    <div className="articals-container">
                        <div
                            dangerouslySetInnerHTML={{
                                __html: data?.page_content_2 ?? "",
                            }}
                        />
                    </div>

                </div>
            </div>
        </div>
        // </div>

    );
};