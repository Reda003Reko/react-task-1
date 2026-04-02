export default function Section1() {
  return (
    <>
      <main className="container ">
        <div className="row py-5">
          <div className="phone-image col-6 ">
            <img src="../pic/phone.png" />
          </div>
          <div className="phone-info col-6">
            <h2>Apple iPhone 14 Pro Max</h2>
            <span className="fs-3 fw-bold me-4">$1399</span>
            <span className="price fs-3 fw-bold">
              <del>$1499</del>
            </span>
            <p>
              Enhanced capabilities thanks toan enlarged display of 6.7
              inchesand work without rechargingthroughout the day. Incredible
              photosas in weak, yesand in bright lightusing the new systemwith
              two cameras
            </p>
            <div className="buttons d-flex gap-3 mb-5">
              <button className="btn col-6 py-3 border">Add To Wishlist</button>
              <button className="btn btn-dark col-6 py-3">Add To Cart</button>
            </div>
            <div className="icon-info row gap-3">
              <div className="box col-3 d-flex align-items-center gap-3">
                <img
                  className="p-3  border rounded-2"
                  src="../pic/delivery.png"
                />
                <div className="box-info">
                  <h4 className="my-h4">Free Delivery</h4>
                  <div className="my-p">1-2 day </div>
                </div>
              </div>
              <div className="box col-3 d-flex align-items-center  gap-3">
                <img className="p-3  border rounded-2" src="../pic/home.png" />
                <div className="box-info">
                  <h4 className="my-h4">In Stock</h4>
                  <div className="my-p">Today </div>
                </div>
              </div>
              <div className="box col-3 d-flex align-items-center  gap-3">
                <img className="p-3 border rounded-2" src="../pic/Vector.png" />
                <div className="box-info">
                  <h4 className="my-h4">Guaranteed</h4>
                  <div className="my-p">1 year </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
