
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white py-12 px-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Get In Touch */}
        <div>
          <h3 className="text-lg font-bold text-[#252842] mb-3">Get In Touch</h3>
          <p className="text-sm text-gray-600 mb-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>

          <div className="flex items-center gap-4 text-[#252842] text-xl">
            <FaFacebook className="cursor-pointer hover:text-sky-600" />
            <FaInstagram className="cursor-pointer hover:text-sky-600" />
            <FaTwitter className="cursor-pointer hover:text-sky-600" />
          </div>
        </div>

        {/* Company Info */}
        <div>
          <h3 className="text-lg font-bold text-[#252842] mb-3">Company info</h3>
          <ul className="text-sm text-gray-600 space-y-2">
            <li>About Us</li>
            <li>Carrier</li>
            <li>We are hiring</li>
            <li>Blog</li>
          </ul>
        </div>

        {/* Features */}
        <div>
          <h3 className="text-lg font-bold text-[#252842] mb-3">Features</h3>
          <ul className="text-sm text-gray-600 space-y-2">
            <li>Business Marketing</li>
            <li>User Analytic</li>
            <li>Live Chat</li>
            <li>Unlimited Support</li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-lg font-bold text-[#252842] mb-3">Resources</h3>
          <ul className="text-sm text-gray-600 space-y-2">
            <li>IOS & Android</li>
            <li>Watch a Demo</li>
            <li>Customers</li>
            <li>API</li>
          </ul>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
