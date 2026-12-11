import { Link } from "react-router-dom";

const variants = {
  primary: "bg-ink text-white hover:bg-accent-dark",
  secondary: "border border-line bg-card text-ink hover:border-accent",
  accent: "bg-accent text-white hover:bg-accent-dark",
  ghost: "bg-transparent text-white hover:bg-white/10",
};

export default function Button({
  to,
  href,
  variant = "primary",
  className = "",
  children,
  external = false,
  ...props
}) {
  const classes = `inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...(external
          ? { target: "_blank", rel: "noreferrer noopener" }
          : {})}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
