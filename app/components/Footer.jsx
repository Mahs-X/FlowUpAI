export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#0a0a1a] to-[#0a0a0a] border-t border-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="bg-gradient-to-r from-[#00ffcc] to-[#00aaff] w-8 h-8 rounded-lg mr-2"></div>
              <span className="text-xl font-bold bg-gradient-to-r from-[#00ffcc] via-[#00aaff] to-[#00ff88] bg-clip-text text-transparent">
                FlowUp
              </span>
            </div>
            <p className="text-gray-400 text-sm max-w-xs">
              AI-powered productivity that helps you focus on what matters most.
            </p>
            <div className="flex space-x-4 pt-2">
              {['twitter', 'linkedin', 'github'].map((platform) => (
                <a 
                  key={platform}
                  href="#" 
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label={`Follow us on ${platform}`}
                >
                  <div className="bg-gray-800 p-2 rounded-lg hover:bg-gray-700 transition-colors">
                    <div className="w-5 h-5 bg-gray-400 rounded-full"></div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Navigation</h3>
            <ul className="space-y-3">
              {['Features', 'Pricing', 'Testimonials', 'FAQ'].map((item) => (
                <li key={item}>
                  <a 
                    href="#" 
                    className="text-gray-400 hover:text-white transition-colors hover:underline"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Resources</h3>
            <ul className="space-y-3">
              {['Documentation', 'Blog', 'Community', 'Support'].map((item) => (
                <li key={item}>
                  <a 
                    href="#" 
                    className="text-gray-400 hover:text-white transition-colors hover:underline"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Stay Updated</h3>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe to our newsletter for product updates
            </p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-gray-800 text-white px-4 py-2 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-[#00aaff] w-full"
                aria-label="Email for newsletter subscription"
              />
              <button 
                className="bg-gradient-to-r from-[#00aaff] to-[#00ff88] text-white px-4 py-2 rounded-r-lg hover:opacity-90 transition-opacity"
                aria-label="Subscribe to newsletter"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2025 FlowUp AI. All rights reserved.
          </div>
          <div className="flex space-x-6">
            {['Privacy Policy', 'Terms of Service', 'Cookies'].map((item) => (
              <a 
                key={item}
                href="#" 
                className="text-gray-400 hover:text-white text-sm transition-colors hover:underline"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}