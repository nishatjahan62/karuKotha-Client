
import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

const productCategories = [
  { name: "Nakshi Kantha", href: "/categories/nakshi-kantha" },
  { name: "Bamboo & Cane", href: "/categories/bamboo-cane" },
  { name: "Clay & Pottery", href: "/categories/clay-pottery" },
  { name: "Gypsum & Resin", href: "/categories/gypsum-resin" },
];

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Shop Collection", href: "/products" },
  { name: "About Us", href: "/about" },
  { name: "FAQs", href: "/#faq" },
];

export default function Footer() {
  return (
    <footer className="bg-[#292722] text-[#F8F5EF]">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link
              href="/"
              className="text-2xl font-bold tracking-wide text-[#F8F5EF]"
            >
              Karu<span className="text-[#D8B98A]">Kotha</span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-[#F8F5EF]/70">
              Discover traditional crafts and modern handmade creations
              from talented small businesses.
            </p>

            <div className="mt-6 flex items-center gap-4">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F8F5EF]/20 transition hover:border-[#D8B98A] hover:bg-[#D8B98A] hover:text-[#292722]"
              >
                <FaFacebookF size={17} />
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F8F5EF]/20 transition hover:border-[#D8B98A] hover:bg-[#D8B98A] hover:text-[#292722]"
              >
                <FaInstagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-semibold text-[#D8B98A]">
              Quick Links
            </h3>

            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#F8F5EF]/70 transition hover:text-[#D8B98A]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-base font-semibold text-[#D8B98A]">
              Explore Categories
            </h3>

            <ul className="mt-5 space-y-3">
              {productCategories.map((category) => (
                <li key={category.name}>
                  <Link
                    href={category.href}
                    className="text-sm text-[#F8F5EF]/70 transition hover:text-[#D8B98A]"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-base font-semibold text-[#D8B98A]">
              Get in Touch
            </h3>

            <ul className="mt-5 space-y-4">
              <li className="flex items-start gap-3 text-sm text-[#F8F5EF]/70">
                <Mail size={18} className="mt-0.5 shrink-0 text-[#D8B98A]" />
                <a
                  href="mailto:hello@karukotha.com"
                  className="transition hover:text-[#D8B98A]"
                >
                  hello@karukotha.com
                </a>
              </li>

              <li className="flex items-start gap-3 text-sm text-[#F8F5EF]/70">
                <MapPin size={18} className="mt-0.5 shrink-0 text-[#D8B98A]" />
                <span>Bangladesh</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-[#F8F5EF]/15 pt-6 text-center">
          <p className="text-xs text-[#F8F5EF]/50">
            © {new Date().getFullYear()} KaruKotha. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}