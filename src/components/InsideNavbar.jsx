import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { ArrowLeft, ChevronDown, ChevronUp, Menu, X } from "lucide-react";

export default function InsideNavbar() {
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const items = [
    { to: "/womens", label: "Womens", menuKey: "womens" },
    { to: "/mens", label: "Mens", menuKey: "mens" },
    { to: "/kids", label: "Kids", menuKey: "kids" },
    { to: "/brands", label: "Brands", menuKey: "brands" },
    { to: "/offers", label: "Offers", menuKey: "offers" },
  ]; 

  const dropdowns = {
    womens: [
      { title: "New Arrivals", links: ["View all"] },
      { title: "Sandals", links: ["View all", "Flat", "Flip Flop", "Slider", "Strappy"] },
      { title: "Trainers", links: ["View all", "Chunky", "Lace Up", "Slip On"] },
      { title: "Canvas", links: ["View all", "Lace Up", "Slip On"] },
      { title: "Shoes", links: ["View all", "Ballerina", "Brogue", "Heel", "Leather", "Party", "School"] },
      { title: "Safety Footwear", links: ["View all"] },
      { title: "Boots", links: ["View all", "Ankle", "Biker", "Heel", "Knee", "Lace up", "Leather"] },
      { title: "Slippers", links: ["View all", "Easy Fasten", "Full", "Moccasin", "Mule", "Slipper Boots"] },
    ], 
    mens: [
      { title: "New Arrivals", links: ["View all"] },
      { title: "Sandals", links: ["View all", "Flip Flop", "Mule", "Slider", "Sport"] },
      { title: "Trainers", links: ["View all", "Easy Fasten"] },
      { title: "Canvas", links: ["View all", "Lace Up", "Slip On"] },
      { title: "Shoes", links: ["View all", "Brogue", "Casual", "Easy Fasten", "Leather", "Loafer", "Oxford"] },
      { title: "Safety Footwear", links: ["View all", "Boots", "Shoes", "Steel toe cap", "Trainers"] },
      { title: "Boots", links: ["View all", "Ankle", "Chelsea", "Desert", "Lace up", "Leather", "Pull on"] },
      { title: "Slippers", links: ["View all", "Full", "Moccasin", "Mule"] },
    ], 
    kids: [
      { title: "Girls", links: ["View all", "Sandals", "Canvas", "Trainers", "Shoes", "Boots", "Wellies", "Slippers"] },
      { title: "Girls Trending", links: ["Save", "New arrivals", "Character footwear", "Online exclusive", "Back to school"] },
      { title: "Back to school", links: ["View all", "Girls school shoes", "Boys school shoes"] },
      { title: "Canvas", links: ["View all", "Lace Up", "Slip On"] },
      { title: "Boys", links: ["View all", "Sandals", "Canvas", "Trainers", "Shoes", "Boots", "Wellies", "Slippers"] },
      { title: "Safety Footwear", links: ["View all"] },
      { title: "Boys Trending", links: ["Save", "New arrivals", "Character exclusive", "Online exclusive", "Back to school"] },
      { title: "Slippers", links: ["Boys slippers", "Girls slippers"] },
    ], 

    brands: [
      { title: "B", links: ["Barbie", "Beckett", "Bluey"] },
      { title: "C", links: ["Comfort Plus", "Comfy steps", "Crocs", "Cushion Walk"] },
      { title: "D", links: ["Disney frozen", "Disney stitch", "Divaz", "Dunlop"] },
      { title: "E", links: ["EarthWorks", "Gabbys Dollhouse"] }, 
      { title: "H", links: ["Heart", "Heavenly feet", "Hobos", "Hush puppies"] },
      { title: "J", links: ["Jo& Joe", "JuJu"] },
      { title: "K", links: ["Kickers", "Krush"] },
      { title: "L", links: ["Lambretta", "Lilley", "LoL", "Lotus", "Lunar"] },
      { title: "M", links: ["Marco", "Lozzi", "Marvel", "Maya", "grace"] },
      { title: "O", links: ["Original penguin", "Osaga"] },
      { title: "P", links: ["Paw patrol", "Pokemon"] },
      { title: "R", links: ["Red fish", "Red level", "Regatta", "Rieker", "Rocket Dog"] },
      { title: "S", links: ["Skechers", "Soft line", "Softlites", "Spider-man", "Stone creek", "Super mario"] },
      { title: "T", links: ["Totes isotner", "Trespass", "Truffle", "Trux"] },
      { title: "U", links: ["Umbro"] },
      { title: "W", links: ["Walkright", "Wednesday", "Wrangler"] },
      { title: "X", links: ["XL"] },
    ], 

    offers: [
      { title: "Offers", links: ["SAVE", "Two pairs for thousand", "Clearance Outlet", "Boots Sale", "View all offers"] },
    ], 
  };

  return (
    <>
      <div className="flex items-center justify-between gap-2 mb-4 px-4">
        <button
          onClick={() => navigate(-1)}
          className="text-xl font-medium flex items-center hover:text-red-500 transition"
        >
          <ArrowLeft className="w-5 h-5 mr-2" /> Back
        </button>

        <p className="text-3xl font-medium text-center flex-1">StepUp.in</p>

        <button
          className="md:hidden text-gray-700"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <div className="border-t-2 border-b-2 border-gray-500 py-3 relative hidden md:block">
        <nav className="max-w-screen-2xl mx-auto px-4 flex gap-x-8 justify-center relative">
          {items.map((it) => (
            <div
              key={it.to}
              className="relative"
              onMouseEnter={() => setOpenMenu(it.menuKey)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <NavLink
                to={it.to}
                className={({ isActive }) =>
                  `text-base font-medium ${isActive ? "text-red-500" : "text-gray-800"}`
                }
              >
                {it.label}
              </NavLink>

              {dropdowns[it.menuKey] && openMenu === it.menuKey && (
                <div className="absolute left-1/2 top-full -translate-x-1/2 mt-2 bg-white shadow-lg border-t border-gray-200 z-50">
                  <div className="max-w-screen-2xl px-8 py-10 flex gap-5 overflow-x-auto">
                    {dropdowns[it.menuKey].map((col, idx) => (
                      <div key={idx} className="min-w-[140px] shrink-0">
                        <h4 className="font-semibold text-gray-900 mb-3">{col.title}</h4>
                        <ul className="space-y-2">
                          {col.links.map((link, i) => (
                            <li key={i}>
                              <NavLink
                                to={`${it.to}/${link.toLowerCase().replace(/\s+/g, "-")}`}
                                className="text-gray-600 hover:text-red-500 text-sm"
                              >
                                {link}
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          ))}
        </nav>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-b border-gray-300">
          <nav className="flex flex-col p-4 space-y-3">
            {items.map((it) => (
              <div key={it.to} className="flex flex-col">
                <div
                  className="flex justify-between items-center"
                  onClick={() =>
                    setOpenMenu(openMenu === it.menuKey ? null : it.menuKey)
                  }
                >
                  <NavLink
                    to={it.to}
                    className={({ isActive }) =>
                      `text-base font-medium ${isActive ? "text-red-500" : "text-gray-800"}`
                    }
                  >
                    {it.label}
                  </NavLink>
                  {dropdowns[it.menuKey] &&
                    (openMenu === it.menuKey ? (
                      <ChevronUp className="w-5 h-5 text-gray-600" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-600" />
                    ))}
                </div>

                {dropdowns[it.menuKey] && openMenu === it.menuKey && (
                  <div className="ml-4 mt-2 space-y-2">
                    {dropdowns[it.menuKey].map((col, idx) => (
                      <div key={idx}>
                        <h4 className="font-semibold text-gray-900">{col.title}</h4>
                        <ul className="ml-3 space-y-1">
                          {col.links.map((link, i) => (
                            <li key={i}>
                              <NavLink
                                to={`${it.to}/${link.toLowerCase().replace(/\s+/g, "-")}`}
                                className="text-gray-600 hover:text-red-500 text-sm"
                              >
                                {link}
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
