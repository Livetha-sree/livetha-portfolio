import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { navigation } from "../../data/navigation";
import { profile } from "../../data/profile";

function linkClass(isActive, mobile = false) {
  if (mobile) {
    return `flex min-h-11 items-center rounded-lg px-3 text-sm ${
      isActive ? "bg-white/10 font-medium text-white" : "text-white/75 hover:bg-white/5 hover:text-white"
    }`;
  }

  return `inline-flex min-h-11 items-center border-b-2 px-1 text-sm transition-colors ${
    isActive
      ? "border-accent font-medium text-white"
      : "border-transparent text-white/75 hover:text-white"
  }`;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink text-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <NavLink to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent font-heading text-sm font-semibold">
            {profile.monogram}
          </span>
          <span className="font-heading text-sm font-semibold tracking-tight sm:text-base">
            {profile.name}
          </span>
        </NavLink>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) => linkClass(isActive)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-navigation"
          className="border-t border-white/10 px-5 py-3 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col">
            {navigation.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) => linkClass(isActive, true)}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
