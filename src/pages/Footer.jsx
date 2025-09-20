import React from "react";
import { Link } from "react-router-dom";

import facebookIcon from "../assets/images/facebook.png";
import instagramIcon from "../assets/images/instagram.png";
import twitterIcon from "../assets/images/twitter.png";
import metaIcon from "../assets/images/meta.png";

const Footer = () => {
  return (
    <footer className="bg-[#2F4F4F] text-white py-12 px-6 md:px-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10 text-sm">
        
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
          <p className="mb-1">We’d love to hear from you!</p>
          <p className="mb-1">Landline : XXXXXXXXXXXX</p>
          <p className="mb-1">WhatsApp : +91XXXXXXXXXX</p>
          <p className="mb-1">Email : stepup@gmail.com</p>
          <p>
            Address : 2/38, yyyyyyyyyyy <br />
            Tenkasi, Tamilnadu, India.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Shop</h3>
          <ul className="list-disc list-outside pl-4 space-y-1">
            <li><Link to="/new" className="hover:underline">New in</Link></li>
            <li><Link to="/womens" className="hover:underline">Women</Link></li>
            <li><Link to="/mens" className="hover:underline">Men</Link></li>
            <li><Link to="/accessories" className="hover:underline">Accessories</Link></li>
            <li><Link to="/heels" className="hover:underline">Heels</Link></li>
            <li><Link to="/about" className="hover:underline">About us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Info</h3>
          <ul className="list-disc list-outside pl-4 space-y-1">
            <li><Link to="/search" className="hover:underline">Search</Link></li>
            <li><Link to="/return" className="hover:underline">Return & Exchange Policy</Link></li>
            <li><Link to="/privacy" className="hover:underline">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:underline">Terms of Service</Link></li>
            <li><Link to="/shipping" className="hover:underline">Shipping Policy</Link></li>
            <li><Link to="/blogs" className="hover:underline">Blogs</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Social Media</h3>
          <div className="flex space-x-4">
            <Link to="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <img src={facebookIcon} alt="Facebook" className="w-6 h-6 hover:opacity-80" />
            </Link>
            <Link to="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <img src={instagramIcon} alt="Instagram" className="w-6 h-6 hover:opacity-80" />
            </Link>
            <Link to="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <img src={twitterIcon} alt="Twitter" className="w-6 h-6 hover:opacity-80" />
            </Link>
            <Link to="https://meta.com" target="_blank" rel="noopener noreferrer">
              <img src={metaIcon} alt="Meta" className="w-6 h-6 hover:opacity-80" />
            </Link>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2">Lets stay in touch !</h3>
          <p className="mb-4 text-sm">
            Sign up for exclusive offers, original stories, events and more.
          </p>
          <label className="block mb-2">Email id</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-3 py-2 text-black rounded-sm mb-4"
          />
          <button className="bg-white text-black px-5 py-2 font-bold rounded-sm hover:bg-gray-300">
            Subscribewha
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
