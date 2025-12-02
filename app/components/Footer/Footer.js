export default function Footer() {
  return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-5">
      <div className="container">

        {/* Links */}
        <div className="row mb-4">
          <div className="col-md-4 mb-3">
            <h5>MyStore</h5>
            <p>Your one-stop shop for electronics, clothes, and sports.</p>
          </div>

          <div className="col-md-4 mb-3">
            <h6>Quick Links</h6>
            <ul className="list-unstyled">
              <li><a href="/" className="text-light text-decoration-none">Home</a></li>
              <li><a href="/components/productDetails" className="text-light text-decoration-none">Add Product</a></li>
              <li><a href="/contact" className="text-light text-decoration-none">Contact Us</a></li>
            </ul>
          </div>

          <div className="col-md-4 mb-3">
            <h6>Follow Us</h6>
            <div className="d-flex gap-2">
              <a href="#" className="text-light fs-5"><i className="bi bi-facebook"></i></a>
              <a href="#" className="text-light fs-5"><i className="bi bi-twitter"></i></a>
              <a href="#" className="text-light fs-5"><i className="bi bi-instagram"></i></a>
            </div>
          </div>
        </div>

        <hr className="bg-secondary" />

        {/* Copyright */}
        <div className="text-center small">
          &copy; {new Date().getFullYear()} MyStore. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}
