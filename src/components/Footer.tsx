import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => (
  <footer className="bg-navy-deep text-primary-foreground mt-24">
    <div className="container mx-auto py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
      <div>
        <h3 className="font-heading text-xl font-semibold mb-3">Lineo</h3>
        <p className="text-sm text-primary-foreground/70 leading-relaxed">
          Clean living, free living. We design hygienic care products for prosthetic liner users.
        </p>
      </div>
      <div>
        <h4 className="font-heading text-sm font-semibold mb-4 uppercase tracking-wider">Shop</h4>
        <ul className="space-y-2 text-sm text-primary-foreground/70">
          <li><Link to="/product/uvc-cleaner" className="hover:text-aqua transition-smooth">UVC Cleaner</Link></li>
          <li><Link to="/product/cleaning-wipes" className="hover:text-aqua transition-smooth">Travel Wipes</Link></li>
          <li><Link to="/cart" className="hover:text-aqua transition-smooth">Cart</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-heading text-sm font-semibold mb-4 uppercase tracking-wider">Contact</h4>
        <ul className="space-y-2 text-sm text-primary-foreground/70">
          <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> lineo@lineo.example</li>
          <li className="flex items-center gap-2"><Phone className="w-4 h-4" /> +354 581 2345</li>
          <li className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Reykjavík, Iceland</li>
        </ul>
      </div>
      <div>
        <h4 className="font-heading text-sm font-semibold mb-4 uppercase tracking-wider">Follow</h4>
        <div className="flex gap-3">
          {[Instagram, Facebook, Twitter].map((I, i) => (
            <a key={i} href="#" className="w-9 h-9 rounded-full bg-primary-foreground/10 hover:bg-aqua hover:text-navy-deep flex items-center justify-center transition-smooth">
              <I className="w-4 h-4" />
            </a>
          ))}
        </div>
        <p className="text-xs text-primary-foreground/50 mt-6">
          School project simulation. Not a real store.
        </p>
      </div>
    </div>
    <div className="border-t border-primary-foreground/10">
      <div className="container mx-auto py-5 text-xs text-primary-foreground/50 flex flex-col md:flex-row gap-2 justify-between">
        <span>© {new Date().getFullYear()} Lineo. All rights reserved.</span>
        <span>Privacy · Terms · Cookies</span>
      </div>
    </div>
  </footer>
);
