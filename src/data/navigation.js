// Header + footer menus. Add or rename pages here.

export const navItems = [
  { label: "Home", href: "/" },

  {
    label: "About Us",
    href: "/about-us",
    children: [
      { label: "Overview", href: "/about-us#overview" },
      { label: "Vision & Mission", href: "/about-us#vision-mission" },
      { label: "Our Doctors", href: "/about-us#our-doctors" },
    ],
  },

  { label: "Departments", href: "/departments" },
  { label: "Facilities", href: "/facilities" },
  { label: "Services", href: "/services" },
  { label: "Insurance", href: "/insurance" },

  {
    label: "Gallery",
    href: "/gallery",
    children: [
      {
        label: "Events 2024–2025",
        href: "/gallery#events-2024-2025",
      },
      {
        label: "Biomedical",
        href: "/gallery#biomedical",
      },
      {
        label: "Casualty & Emergency Ward",
        href: "/gallery#casualty-emergency-ward",
      },
      {
        label: "Department",
        href: "/gallery#department",
      },
      {
        label: "Out Patient Hall (OPD)",
        href: "/gallery#out-patient-hall-opd",
      },
      {
        label: "Operation Theatre",
        href: "/gallery#operation-theatre",
      },
      {
        label: "Thiruvarul Pharmacy",
        href: "/gallery#thiruvarul-pharmacy",
      },
    ],
  },

  { label: "Contact Us", href: "/contact-us" },
];

// Footer Navigation Links
export const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Departments", href: "/departments" },
  { label: "Facilities", href: "/facilities" },
  { label: "Services", href: "/services" },
  { label: "Insurance", href: "/insurance" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact-us" },
];