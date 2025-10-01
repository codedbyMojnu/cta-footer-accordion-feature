// app/components/sections/Footer.jsx
import Icon from "@/components/ui/Icon";

const socialLinks = [
  { name: "facebook", href: "#" },
  { name: "linkedin", href: "#" },
  { name: "twitter", href: "#" },
  { name: "instagram", href: "#" },
];

const services = ["Plumbing", "Drainage", "Bathrooms", "Commercial"];
const usefulLinks = ["Contact Us", "Updates", "About Us", "Rates"];
const customerServices = [
  "Customer Services",
  "Updates",
  "Locations",
  "Sitemap",
];

export default function Footer() {
  return (
    <footer className="bg-white text-[var(--color-text)] py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-12 mb-12">
          {/* Column 1: Logo & Socials */}
          <div className="md:col-span-3 lg:col-span-1">
            <h3
              className="text-3xl font-bold mb-4"
              style={{ color: "var(--color-heading)" }}
            >
              Business Logo
            </h3>
            <div className="flex space-x-4">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-400 hover:text-[var(--color-primary)]"
                >
                  <Icon name={link.name} className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h4
              className="font-semibold mb-4"
              style={{ color: "var(--color-heading)" }}
            >
              Our Services
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <a href="#" className="hover:text-[var(--color-primary)]">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Useful Links */}
          <div>
            <h4
              className="font-semibold mb-4"
              style={{ color: "var(--color-heading)" }}
            >
              Useful Links
            </h4>
            <div className="grid grid-cols-2 gap-8">
              <ul className="space-y-3">
                {usefulLinks.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-[var(--color-primary)]">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
              <ul className="space-y-3">
                {customerServices.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-[var(--color-primary)]">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4
              className="font-semibold mb-4"
              style={{ color: "var(--color-heading)" }}
            >
              Contact Info
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Icon name="location" className="h-6 w-6 mt-1 text-gray-400" />
                <span>1 Sail Street, London, SE11 6NQ</span>
              </li>
              <li className="flex items-start gap-3">
                <Icon name="mail" className="h-6 w-6 mt-1 text-gray-400" />
                <a
                  href="mailto:enquiries@PlumbingPros.com"
                  className="hover:text-[var(--color-primary)]"
                >
                  enquiries@PlumbingPros.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Icon name="phone" className="h-6 w-6 mt-1 text-gray-400" />
                <a
                  href="tel:02045276474"
                  className="hover:text-[var(--color-primary)]"
                >
                  020 4527 6474
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div
          className="border-t pt-8 flex flex-col md:flex-row justify-between text-sm text-gray-500"
          style={{ borderColor: "var(--color-border)" }}
        >
          <p className="mb-4 md:mb-0">
            &copy; Plumbing Pros. All Rights Reserved
          </p>
          <p>Website by IH Adventure And Creative</p>
        </div>
      </div>
    </footer>
  );
}
