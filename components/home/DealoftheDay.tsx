"use client";

import ProductCard from "@/components/product/ProductCard";
import products from "@/data/products.json";

export default function DealoftheDay() {

  const newArrivalProducts = products.filter(
    (product: any) => product.day_of_the_deal === true
  );

  return (
    <section className="section-product padding-tb-50">
      <div className="container">

        <div className="section-title mb-30">
          <h2>Deal Of The Day</h2>
        </div>

        <div className="row">

          {newArrivalProducts.length > 0 ? (
            newArrivalProducts.map((product: any) => (
              <div
                className="col-xl-3 col-md-4 col-6 mb-24 bb-product-box"
                key={product.slug}
              >
                <ProductCard product={product} />
              </div>
            ))
          ) : (
            <div className="col-12 text-center">
              <p>No New Arrivals Found</p>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}