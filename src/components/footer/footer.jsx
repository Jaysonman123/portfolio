import { Paw } from "../Cat/Cat.jsx";
import Button from "../ui/Button.jsx";
import "./footer.css";

function Footer() {
  return (
    <footer className="footer theme-dark">
      <div className="container footer-row">
        <p className="footer-sign">
          <Paw />
          <span>© {new Date().getFullYear()} Mark Jayson Alicman. All Rights Reserved.</span>
        </p>
        <p>Sabang, Naic, Cavite, Philippines</p>
        <Button small href="#hero" icon="up">Back to top</Button>
      </div>
    </footer>
  );
}

export default Footer;
