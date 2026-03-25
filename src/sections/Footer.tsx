import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

const footerLinks = {
  product: {
    title: 'Product',
    links: [
      'Smart Hub',
      'Smart Switch',
      'Smart Thermostat',
      'DIY Module',
      'Smart Sensor',
      'Smart Socket',
    ],
  },
  matter: {
    title: 'Matter Product',
    links: [
      'Gateway',
      'Smart Switch',
      'Smart Thermostat',
      'Smart Socket',
    ],
  },
  homeAssistant: {
    title: 'Home Assistant Product',
    links: [
      'HA Control Box',
      'Dongle',
      'Zigbee Sub-device',
    ],
  },
  about: {
    title: 'About Us',
    links: [
      'Security Check',
      'Contact Us',
      'News',
      'Support',
    ],
  },
};

const additionalLinks = [
  'What is Matter',
  'What is Home Assistant',
  'Dongle Flasher',
];

export default function Footer() {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  return (
    <footer className="bg-gray-50 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Main footer links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {Object.entries(footerLinks).map(([key, section]) => (
            <div key={key}>
              <h3 className="font-semibold text-dark mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-500 hover:text-orange-500 transition-colors duration-200 text-sm flex items-center gap-1 group"
                      onMouseEnter={() => setHoveredLink(link)}
                      onMouseLeave={() => setHoveredLink(null)}
                    >
                      {link}
                      <ChevronRight 
                        className={`w-3 h-3 transition-all duration-200 ${
                          hoveredLink === link ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
                        }`}
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Additional links */}
        <div className="flex flex-wrap gap-x-8 gap-y-2 mb-12 pb-8 border-b border-gray-200">
          {additionalLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-dark font-medium hover:text-orange-500 transition-colors duration-200"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-1">
            <span className="text-xl font-bold tracking-tight text-dark">
              SMART
            </span>
            <span className="text-xl font-light tracking-tight text-dark">
              HOME
            </span>
            <span className="w-2.5 h-2.5 bg-orange-500 rounded-full ml-0.5"></span>
          </div>

          {/* Legal links */}
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-gray-500 hover:text-orange-500 transition-colors">
              Privacy policy
            </a>
            <a href="#" className="text-sm text-gray-500 hover:text-orange-500 transition-colors">
              Term of Use
            </a>
          </div>

          {/* Copyright */}
          <p className="text-sm text-gray-400">
            Copyright © 2026 SMARTHOME. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
