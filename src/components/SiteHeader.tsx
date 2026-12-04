import Link from "next/link";
import { site } from "@/data/site";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap site-header__inner">
        <Link href="/" className="brand" aria-label={`${site.name} 首页`}>
          <span className="brand__name">{site.name}</span>
          <span className="brand__meta">{site.meta}</span>
        </Link>

        <nav className="nav" aria-label="主导航">
          {site.nav.map((item) => (
            /* 用 next/link 而非裸 <a>：项目站在 /portfolio/ 子路径下，Link 才会自动带上 basePath */
            <Link key={item.href} href={item.href} className="nav__link">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
