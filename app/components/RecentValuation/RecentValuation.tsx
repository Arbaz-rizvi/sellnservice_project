/* eslint-disable @next/next/no-img-element */
// // import { getTopAppleAction } from "@/app/api/product/products";
// import "./recentvaluation.scss";

// interface ProductItem {
//   id: number;
//   name: string;
//   slug: string;
//   image: string;
//   highest_price: number;
//   product_brand_slug: string;
//   product_category_slug: string;
// }


// // Get cached products

// // Save products to cache



// export const RecentValuation = ({ topApples }: { topApples: ProductItem[] }) => {
//   // const data: TopAppleProductResponse = await getTopAppleAction();

//   return (
//     <div className="recent-valuation-container">
//       <div className="glow-orb glow-orb-1"></div>
//       <div className="glow-orb glow-orb-2"></div>
//       <div className="text-header-container">
//         <h2>Recent Valuations</h2>
//         <span>Real prices paid to real customers this week.</span>
//       </div>
//       <div className="valuation-card-container">
//         {topApples && topApples.map((item: ProductItem) => (
//           <div
//             key={item.id}
//             className="valuation-card"
//             // style={{ animationDelay: `${index * 0.1}s` }}
//           >
//             <div className="card-shine"></div>
//             <div className={`phone-image`}>
//               {/* eslint-disable-next-line @next/next/no-img-element */}
//               <img src={item.image} alt={item.name} />
//             </div>
//             <div className="phone-details">
//               <h3>{item.name}</h3>

//               <h4>₹{item.highest_price}</h4>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };






import "./recentvaluation.scss";

interface ProductItem {
  id: number;
  name: string;
  slug: string;
  image: string;
  highest_price: number;
  product_brand_slug: string;
  product_category_slug: string;
  storage?: string;
}

interface RecentValuationProps {
  topApples: ProductItem[];
  onViewAll?: () => void;
}

export const RecentValuation = ({
  topApples = [],
  onViewAll,
}: RecentValuationProps) => {
  return (
    <section className="recent-valuation-container">
      <div className="valuation-decoration valuation-decoration-1" />
      <div className="valuation-decoration valuation-decoration-2" />

      <div className="valuation-header">
        <div className="valuation-heading">
          <span className="valuation-accent" />

          <h2>
            Recent <span>Valuations</span>
          </h2>

          <p>Real prices paid to real customers this week.</p>
        </div>

        {onViewAll && (
          <button
            type="button"
            className="valuation-view-all"
            onClick={onViewAll}
          >
            View All <span aria-hidden="true">›</span>
          </button>
        )}
      </div>
      {topApples.length > 0 ? (
        <div className="valuation-card-container">
          {topApples.map((item) => (
            <article className="valuation-card" key={item.id}>
              <div className="phone-image">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                />
              </div>

              <div className="phone-details">
                <h5 title={item.name}>{item.name}</h5>

                {item.storage && (
                  <span className="phone-storage">
                    {item.storage}
                  </span>
                )}

                <h4>
                  {/* ₹{Number(item.highest_price).toLocaleString("en-IN")} */}
                  ₹{item.highest_price}
                </h4>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="valuation-empty">
          No recent valuations available.
        </div>
      )}
    </section>
  );
};
