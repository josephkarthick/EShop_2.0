
import products from "@/data/products.json";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProductPage({
  params,
}: Props) {

  const { slug } = await params;

  const product = products.find(
    (item) => item.slug === slug
  );

  if (!product) {
    return <h1>Product Not Found</h1>;
  }

  return (
    <>

<section className="section-product padding-tb-50">
  <div className="container">
    <div className="row">
      <div className="col-12">

        <div className="bb-single-pro">

          <div className="row">

            <div className="col-lg-5 col-12 mb-24">

              <div className="single-pro-slider">

                {/* Main Images */}
                <div className="single-product-cover">

                  {product.images.map((image, index) => (

                    <div
                      className="single-slide zoom-image-hover"
                      key={index}
                    >
                      <img
                        className="img-responsive"
                        src={image}
                        alt={product.title}
                      />
                    </div>

                  ))}

                </div>

                {/* Thumbnail Images */}
                <div className="single-nav-thumb">

                  {product.images.map((image, index) => (

                    <div
                      className="single-slide"
                      key={index}
                    >
                      <img
                        className="img-responsive"
                        src={image}
                        alt={product.title}
                      />
                    </div>

                  ))}

                </div>

              </div>

            </div>

            <div className="col-lg-7 col-12 mb-24">

              <div className="bb-single-pro-contact">

                <div className="bb-sub-title">
                  <h4>{product.title}</h4>
                </div>

                <div className="bb-single-rating">
                  <span className="bb-pro-rating">
                    <i className="ri-star-fill" />
                    <i className="ri-star-fill" />
                    <i className="ri-star-fill" />
                    <i className="ri-star-fill" />
                    <i className="ri-star-line" />
                  </span>

                  <span className="bb-read-review">
                    |&nbsp;&nbsp;
                    <a href="#bb-spt-nav-review">
                      992 Ratings
                    </a>
                  </span>
                </div>

                <p>
                  {product.description}
                </p>

                <div className="bb-single-price-wrap">

                  <div className="bb-single-price">

                    <div className="price">
                      <h5>
                        {product.price}
                        <span>{product.discount}</span>
                      </h5>
                    </div>

                    <div className="mrp">
                      <p>
                        M.R.P. :
                        <span>{product.oldPrice}</span>
                      </p>
                    </div>

                  </div>

                  <div className="bb-single-price">

                    <div className="sku">
                      <h5>SKU#: {product.sku}</h5>
                    </div>

                    <div className="stock">
                      <span>{product.stock}</span>
                    </div>

                  </div>

                </div>

                <div className="bb-single-list">
                  <ul>
                    <li>
                      <span>Closure :</span> Hook &amp; Loop
                    </li>
                    <li>
                      <span>Sole :</span> Polyvinyl Chloride
                    </li>
                    <li>
                      <span>Width :</span> Medium
                    </li>
                    <li>
                      <span>Outer Material :</span>
                      A-Grade Standard Quality
                    </li>
                  </ul>
                </div>

                <div className="bb-single-pro-weight">

                  <div className="pro-title">
                    <h4>Weight</h4>
                  </div>

                  <div className="bb-pro-variation-contant">
                    <ul>
                      <li className="active-variation">
                        <span>250g</span>
                      </li>
                      <li>
                        <span>500g</span>
                      </li>
                      <li>
                        <span>1kg</span>
                      </li>
                      <li>
                        <span>2kg</span>
                      </li>
                    </ul>
                  </div>

                </div>

                <div className="bb-single-qty">

                  <div className="qty-plus-minus">
                    <input
                      className="qty-input"
                      type="text"
                      name="bb-qtybtn"
                      defaultValue={1}
                    />
                  </div>

                  <div className="buttons">
                    <a
                      href="javascript:void(0)"
                      className="bb-btn-2"
                    >
                      View Cart
                    </a>
                  </div>

                  <ul className="bb-pro-actions">

                    <li className="bb-btn-group">
                      <a href="javascript:void(0)">
                        <i className="ri-heart-line" />
                      </a>
                    </li>

                    <li className="bb-btn-group">
                      <a
                        href="javascript:void(0)"
                        data-link-action="quickview"
                        title="Quick view"
                        data-bs-toggle="modal"
                        data-bs-target="#bry_quickview_modal"
                      >
                        <i className="ri-eye-line" />
                      </a>
                    </li>

                  </ul>

                </div>

              </div>

            </div>

          </div>

        </div>

        <div className="bb-single-pro-tab">

          <div className="bb-pro-tab">

            <ul className="bb-pro-tab-nav nav">

              <li className="nav-item">
                <a
                  className="nav-link active"
                  data-bs-toggle="tab"
                  href="#detail"
                >
                  Detail
                </a>
              </li>

              <li className="nav-item">
                <a
                  className="nav-link"
                  data-bs-toggle="tab"
                  href="#information"
                >
                  Information
                </a>
              </li>

              <li className="nav-item">
                <a
                  className="nav-link"
                  data-bs-toggle="tab"
                  href="#reviews"
                >
                  Reviews
                </a>
              </li>

            </ul>

          </div>

          <div className="tab-content">

            <div
              className="tab-pane fade show active"
              id="detail"
            >
              <div className="bb-inner-tabs">
                <div className="bb-details">

                  <p>
                    {product.description}
                  </p>

                  <div className="details-info">

                    <ul>
                      <li>
                        Any Product types that You want
                      </li>
                      <li>
                        Downloadable/Digital Products
                      </li>
                      <li>
                        Inventory Management
                      </li>
                      <li>
                        Flatlock seams throughout.
                      </li>
                    </ul>

                    <ul>
                      <li>
                        <span>Highlights</span>
                        Form Factor Whole
                      </li>
                      <li>
                        <span>Seller</span>
                        No Returns Allowed
                      </li>
                      <li>
                        <span>Services</span>
                        Cash on Delivery available
                      </li>
                    </ul>

                  </div>

                </div>
              </div>
            </div>

            <div
              className="tab-pane fade"
              id="information"
            >

              <div className="bb-inner-tabs">

                <div className="information">

                  <ul>
                    <li>
                      <span>Weight</span> 500 g
                    </li>

                    <li>
                      <span>Dimensions</span>
                      17 × 15 × 3 cm
                    </li>

                    <li>
                      <span>Color</span>
                      black,yellow,red
                    </li>

                    <li>
                      <span>Brand</span>
                      Wonder Fort
                    </li>

                    <li>
                      <span>Form Factor</span>
                      Whole
                    </li>

                  </ul>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  </div>
</section>

    </>
  );
}