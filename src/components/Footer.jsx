export default function Footer() {
  return (
    <footer className="bg-[#0a0a0f] text-gray-400 pt-16 pb-8 px-6 md:px-10 border-t border-white/10">

      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">

        {/* Company */}
        <div>
          <h2 className="text-white text-2xl font-bold mb-4">
            <span className="text-purple-400">Your</span>Company
          </h2>
          <p>
            Building modern websites, apps, and software solutions for growing businesses.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li className="hover:text-purple-400 cursor-pointer">Home</li>
            <li className="hover:text-purple-400 cursor-pointer">About</li>
            <li className="hover:text-purple-400 cursor-pointer">Services</li>
            <li className="hover:text-purple-400 cursor-pointer">Portfolio</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact</h3>
          <p>Email: your@email.com</p>
          <p>Phone: +91 9876543210</p>
        </div>

      </div>

      {/* Bottom */}
      <div className="text-center mt-10 text-sm border-t border-white/10 pt-6">
        © {new Date().getFullYear()} YourCompany. All rights reserved.
      </div>
    </footer>
  );
}