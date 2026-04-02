export default function Footer() {
  return (
    <>
      <footer>
        <div className="footer-info container">
          <div className="row">
            <div className="first col-4">
              <img src="../pic/Logo footer.png" />
              <p>
                We are a residential interior design firm located in Portland.
                Our boutique-studio offers more than
              </p>

              <div className="footer-links d-flex gap-4">
                <i class="fa-brands fa-twitter"></i>
                <i class="fa-brands fa-facebook-f"></i>
                <i class="fa-brands fa-tiktok"></i>
                <i class="fa-brands fa-instagram"></i>
              </div>
            </div>
            <div className="second col-4 d-flex flex-column gap-1">
              <h4>Services</h4>
              <p>Bonus program</p>
              <p>Gift cards</p>
              <p>Credit and payment</p>
              <p>Service contracts</p>
              <p>Non-cash account</p>
              <p>Payment</p>
            </div>

            <div className="third col-4 d-flex flex-column gap-1">
              <h4>Assistance to the buyer</h4>
              <p>Find an order</p>
              <p>Terms of delivery</p>
              <p>Exchange and return of goods</p>
              <p>Guarantee</p>
              <p>Frequently asked questions</p>
              <p>Terms of use of the site</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
