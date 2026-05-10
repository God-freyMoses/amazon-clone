import React from 'react';

const Footer: React.FC = () => {
  const footerSections = [
    {
      title: 'Get to Know Us',
      links: ['Careers', 'Blog', 'About Amazon', 'Investor Relations', 'Amazon Devices', 'Amazon Science'],
    },
    {
      title: 'Make Money with Us',
      links: ['Sell products on Amazon', 'Sell on Amazon Business', 'Sell apps on Amazon', 'Become an Affiliate', 'Advertise Your Products', 'Self-Publish with Us'],
    },
    {
      title: 'Amazon Payment Products',
      links: ['Amazon Business Card', 'Shop with Points', 'Reload Your Balance', 'Amazon Currency Converter'],
    },
    {
      title: 'Let Us Help You',
      links: ['Amazon and COVID-19', 'Your Account', 'Your Orders', 'Shipping Rates & Policies', 'Returns & Replacements', 'Manage Your Devices', 'Amazon Assistant'],
    },
  ];

  return (
    <footer className="mt-8">
      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="w-full bg-[#37475a] hover:bg-[#485769] text-white text-sm py-3 transition-colors"
      >
        Back to top
      </button>

      {/* Main footer */}
      <div className="bg-[#232f3e] dark:bg-gray-900 text-white">
        <div className="max-w-[1500px] mx-auto px-4 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            {footerSections.map(section => (
              <div key={section.title}>
                <h4 className="font-bold text-sm mb-3 text-white">{section.title}</h4>
                <ul className="space-y-2">
                  {section.links.map(link => (
                    <li key={link}>
                      <span className="text-xs text-[#DDD] hover:text-white hover:underline cursor-pointer transition-colors">
                        {link}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Divider */}
          <hr className="border-gray-600 mb-6" />

          {/* Bottom */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <span className="text-lg font-bold tracking-tight text-white">amazon</span>
            <span className="text-xs text-[#DDD]">.in clone — Built with React, Vite & Tailwind CSS</span>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="bg-[#131A22] dark:bg-gray-950 text-[#DDD] text-center py-3 text-xs">
        © {new Date().getFullYear()} Amazon Clone. This is a demo project — not affiliated with Amazon.com, Inc.
      </div>
    </footer>
  );
};

export default Footer;
