import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-dark text-light py-3 mt-5 border-top border-secondary">
      <div className="container d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-2">
          <span className="badge bg-secondary text-dark fw-bold">B</span>
          <small>© 2025 ConsulteJá</small>
        </div>

        <div className="d-flex gap-3">
          <a
            href="https://www.instagram.com/seu_instagram_aqui"
            target="_blank"
            rel="noopener noreferrer"
            className="text-light fs-5"
          >
            <FaInstagram />
          </a>
          <a
            href="https://wa.me/SEU_NUMERO?text=Olá!%20Quero%20saber%20mais%20sobre%20o%20ConsulteJá"
            target="_blank"
            rel="noopener noreferrer"
            className="text-light fs-5"
          >
            <FaWhatsapp />
          </a>
          <a
            href="https://www.facebook.com/seu_facebook_aqui"
            target="_blank"
            rel="noopener noreferrer"
            className="text-light fs-5"
          >
            <FaFacebookF />
          </a>
        </div>
      </div>
    </footer>
  );
}
