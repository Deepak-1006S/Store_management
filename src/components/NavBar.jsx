import { NavLink } from "react-router-dom";

const NavBar = () => {
  const navItems = [
    { path: "/", label: "Home" },
    { path: "/cart", label: "Cart" },
    { path: "/inventory", label: "Inventory" },
    { path: "/sales", label: "Sales" },
    { path: "/add-product", label: "Add Product" },
  ];

  return (
    <nav className="bg-slate-900 text-slate-100 shadow-lg">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <NavLink to="/" className="flex items-center gap-3 font-semibold text-white">
          <div className="rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 px-3 py-2 text-sm font-bold text-slate-900">
            STORE
          </div>
          <span className="text-xl tracking-wide">Inventory Manager</span>
        </NavLink>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition hover:bg-slate-700 hover:text-white ${
                  isActive ? "bg-emerald-500 text-slate-900" : "bg-slate-800 text-slate-200"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
  