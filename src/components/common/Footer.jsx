import { NavLink } from "react-router-dom";
import { navigation } from "../../data/navigation";
import { profile } from "../../data/profile";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="mt-auto bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="font-heading text-xl font-semibold">{profile.name}</p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-white/70">
            {profile.headline}. {profile.subtitle}.
          </p>
          <div className="mt-5">
            <SocialLinks tone="dark" showLabels />
          </div>
        </div>
        <nav aria-label="Footer">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/50">
            Explore
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-2">
            {navigation.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className="inline-flex min-h-11 items-center text-sm text-white/80 hover:text-white"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 text-xs text-white/50 sm:px-8">
          <p>© {new Date().getFullYear()} {profile.name}. AI & Data Science.</p>
          <NavLink
            to="/admin/login"
            className="text-white/40 transition-colors hover:text-white/80"
          >
            Admin
          </NavLink>
        </div>
      </div>
    </footer>
  );
}
