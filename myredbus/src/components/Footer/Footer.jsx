const footerColumns = [
  {
    title: "About redBus",
    links: ["About us", "Contact us", "Offers", "Careers"],
  },
  {
    title: "Popular Routes",
    links: ["Hyderabad to Bangalore", "Bangalore to Chennai", "Delhi to Jaipur", "Mumbai to Pune"],
  },
  {
    title: "Top Bus Operators",
    links: ["SRS Travels", "Orange Travels", "VRL Travels", "KPN Travels"],
  },
  {
    title: "Customer Support",
    links: ["Help Center", "FAQs", "Privacy Policy", "Terms & Conditions"],
  },
];

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="brand-mark">rb</div>
          <div>
            <strong>redBus</strong>
            <p>Travel smarter, safer, and easier.</p>
          </div>
        </div>

        <div className="footer-links-wrap">
          {footerColumns.map((column) => (
            <div key={column.title} className="footer-column">
              <h4>{column.title}</h4>
              <ul>
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 redBus Clone. All rights reserved.</p>
        <div className="footer-badges">
          <span>24/7 Support</span>
          <span>Secure Payments</span>
          <span>Easy Cancellation</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
