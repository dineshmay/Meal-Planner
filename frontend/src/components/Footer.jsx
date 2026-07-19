export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#" className="logo">Tasty Vitality</a>
          <p className="footer__blurb">
            Empowering urban food enthusiasts with fresh-to-table digital
            experiences and precision nutrition.
          </p>
          <p className="footer__copy">© 2024 Tasty Vitality. All rights reserved.</p>
        </div>

        <div className="footer__col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#">Newsletter</a></li>
            <li><a href="#">Ingredients</a></li>
            <li><a href="#">Diet Plans</a></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Support</h4>
          <ul>
            <li><a href="#">Budgeting</a></li>
            <li><a href="#">Shopping List</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
