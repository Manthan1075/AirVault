const defaultNavigation = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function Footer({
  logo,
  description = "Your trusted source for residential, commercial and industrial HVAC spare parts.",
  navigation = defaultNavigation,
  businessName = "Advanced Air Parts Pty Ltd",
  address = "Guildford, NSW 2161, Australia",
  abn = "47 646 966 967",
  copyrightName = "AirVault",
}) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#14263D] text-white">
      <div className="h-1 w-full bg-[#1766A5]" />

      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="mb-6 inline-flex items-center">
              {logo ? (
                logo
              ) : (
                <div>
                  <h2 className="text-3xl font-bold tracking-[0.12em]">
                    AIRVAULT
                  </h2>
                  <p className="mt-1 text-[10px] font-medium tracking-[0.32em] text-[#8FA9C4]">
                    HVAC SPARE PARTS
                  </p>
                </div>
              )}
            </div>

            <p className="max-w-md text-sm leading-7 text-[#AAB9CA]">
              {description}
            </p>

            <div className="mt-7 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#4CA3DF]" />
              <span className="text-xs font-medium tracking-wide text-[#AAB9CA]">
                Serving HVAC trade professionals
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.16em] text-white">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {navigation.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-[#AAB9CA] transition-colors duration-200 hover:text-white"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#4CA3DF] opacity-0 transition-opacity group-hover:opacity-100" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Details */}
          <div className="lg:col-span-4">
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.16em] text-white">
              Business Information
            </h3>

            <div className="space-y-6">
              <div>
                <p className="mb-2 text-xs font-medium uppercase tracking-wider text-[#6F8AA7]">
                  Registered Business
                </p>
                <p className="text-sm font-medium text-[#E7EEF5]">
                  {businessName}
                </p>
              </div>

              <div>
                <p className="mb-2 text-xs font-medium uppercase tracking-wider text-[#6F8AA7]">
                  Business Location
                </p>
                <p className="text-sm leading-6 text-[#AAB9CA]">{address}</p>
              </div>

              {abn && (
                <div>
                  <p className="mb-2 text-xs font-medium uppercase tracking-wider text-[#6F8AA7]">
                    Australian Business Number
                  </p>
                  <p className="text-sm font-medium tracking-wide text-[#E7EEF5]">
                    {abn}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="my-12 border-t border-white/10" />

        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-[#8498AE]">
            © {currentYear} {copyrightName}. All rights reserved.
          </p>

          <p className="text-xs text-[#8498AE]">
            Operated by{" "}
            <span className="font-medium text-[#B8C8D8]">{businessName}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
