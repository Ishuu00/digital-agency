import Link from "next/link";
import Image from "next/image";
import assets from "@/assets/assets";
const Footer = () => {
  return (
    <footer className="bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Top section */}
        <div className="grid gap-12 md:grid-cols-2">
          {/* Left */}
          <div>
            {/* Logo */}
            <div className="flex items-center gap-2">
              <Image src={assets.logo} alt="logo"/>
            </div>

            <p className="mt-6 text-slate-500 max-w-md">
              From strategy to execution, we craft digital solutions that move
              your business forward.
            </p>

            {/* Nav links */}
            <ul className="mt-6 flex gap-6 text-slate-600">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/services">Services</Link>
              </li>
              <li>
                <Link href="/work">Our Work</Link>
              </li>
              <li>
                <Link href="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Right */}
          <div>
            <h4 className="text-lg font-semibold text-slate-800">
              Subscribe to our newsletter
            </h4>
            <p className="mt-2 text-slate-500">
              The latest news, articles, and resources, sent to your inbox
              weekly.
            </p>

            <form className="mt-6 flex flex-wrap gap-3 max-w-md">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-xl border border-slate-300
                focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-indigo-600 text-white
                hover:bg-indigo-700 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-16 border-t border-slate-200 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            Copyright 2025 © GreatStack - All Right Reserved.
          </p>

          {/* Social icons */}
          <div className="flex gap-4 text-slate-500 text-xl">
            <Image src={assets.facebook_icon} alt="facebook" />
            <Image src={assets.instagram_icon} alt="instagram" />
            <Image src={assets.linkedin_icon} alt="linkedin" />
            <Image src={assets.twitter_icon} alt="twitter" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
