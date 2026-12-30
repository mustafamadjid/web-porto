import { navItems, personalInfo } from "../../data/portfolio-data";

const Footer = () => (
  <footer className="border-t border-ink/10 py-10">
    <div className="shell flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
      <p className="text-sm font-semibold text-muted">
        {personalInfo.name} · {personalInfo.role}
      </p>
      <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold">
        {navItems.map((item) => (
          <li key={item.href}>
            <a href={item.href} className="underline-offset-4 hover:underline">
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  </footer>
);

export default Footer;
