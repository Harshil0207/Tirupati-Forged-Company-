import React, { useRef } from "react";

// Add CSS for glowing line, entrance, and hover animations
const footerStyle = `
  @keyframes fadeInUp {
    0% { opacity: 0; transform: translateY(50px); }
    100% { opacity: 1; transform: translateY(0); }
  }

  .footer-animate {
    animation: fadeInUp 1s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .glow-line { 
    opacity: 1 !important;
    transform: scaleX(1) !important;
    animation: glowLine 1.5s cubic-bezier(0.22, 1, 0.36, 1);
    box-shadow: 0 0 20px rgba(59, 130, 246, 0.8);
  }

  .footer-link {
    transition: color 0.3s, transform 0.3s;
    color: #9CA3AF;
  }

  .footer-link:hover {
    color: #3B82F6;
    transform: scale(1.05);
  }

  .footer-logo-img {
    transition: transform 0.4s cubic-bezier(0.68, -0.55, 0.27, 1.55), rotate 0.4s;
  }

  .footer-logo-img:hover {
    transform: scale(1.1) rotate(5deg);
  }
`;

if (typeof document !== "undefined") {
  const styleSheet = document.createElement("style");
  styleSheet.textContent = footerStyle;
  document.head.appendChild(styleSheet);
}

function Footer() {
  const footerRef = useRef(null);

  return (
    <footer
      ref={footerRef}
      className="bg-black text-white relative footer-animate"
    >
      {/* Glowing Line Animation */}
      <div className="glow-line absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent origin-left"></div>

      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo Section */}
          <div>
            <img
              src="https://www.tirupatiforge.com/images/logo.png"
              alt="Tirupati Forged Logo"
              className="h-36 w-auto mb-4 "
            />
            <p className="text-gray-400 text-sm leading-relaxed">
              Tirupati Forged: Your trusted partner in forged steel solutions.
              Delivering strength, precision, and quality for industries
              worldwide.
            </p>
            <div className="flex space-x-4 mt-4">
              <a
                href="#"
                className="footer-link text-gray-400 hover:text-blue-400"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 ..." />
                </svg>
              </a>
              <a
                href="#"
                className="footer-link text-gray-400 hover:text-blue-400"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69..." />
                </svg>
              </a>
              <a
                href="#"
                className="footer-link text-gray-400 hover:text-blue-400"
              >
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12.017 0C5.396 0 .029 5.367 ..." />
                </svg>
              </a>
            </div>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-blue-500">
              Contact Us
            </h3>
            <ul className="space-y-4 text-gray-300 text-base">
              <li className="flex items-start space-x-3">
                <span>
                  Tirupati Forge Limited, CIN: L27320GJ2012PLC071594
                  <br />
                  Survey No.92/1, Plot No.1-5, Hadamtala Industrial Area,
                  <br />
                  National Highway 27, Vill.: Hadamtala, Tal.: Kotdasangani,
                  <br />
                  Dist.: Rajkot - 360 030, Gujarat, India
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <span>📞 +91 98250 93907</span>
              </li>
              <li className="flex items-center space-x-3">
                <span>✉️ info@tirupatiforge.com</span>
              </li>
            </ul>
          </div>

          {/* Our Pages */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-blue-500">Our Pages</h3>
            <ul className="space-y-4 text-gray-300 text-base">
              <li>
                <a href="/" className="footer-link">
                  Home
                </a>
              </li>
              <li>
                <a href="/manufacture" className="footer-link">
                  Manufacture
                </a>
              </li>
              <li>
                <a href="/quality-control" className="footer-link">
                  Quality Control
                </a>
              </li>
              <li>
                <a href="/plant-facilities" className="footer-link">
                  Plant Facilities
                </a>
              </li>
              <li>
                <a href="/investor" className="footer-link">
                  Investor
                </a>
              </li>
              <li>
                <a href="/contact-us" className="footer-link">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Working Hours */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-blue-500">
              Working Hours
            </h3>
            <ul className="space-y-3 text-gray-300 text-base">
              <li className="flex justify-between">
                <span>Monday - Friday</span>
                <span className="text-blue-400">8:00 AM - 6:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday</span>
                <span className="text-blue-400">9:00 AM - 2:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span className="text-blue-400">Closed</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-12 pt-6 text-sm flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 mb-4 md:mb-0">
            © 2024 Tirupati Forged. All rights reserved.
          </p>
          <div className="flex space-x-6 text-gray-400">
            <a href="#" className="footer-link">
              Privacy Policy
            </a>
            <a href="#" className="footer-link">
              Terms of Service
            </a>
            <a href="#" className="footer-link">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
