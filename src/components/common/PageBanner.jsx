import Link from "next/link";

export default function PageBanner({ title }) {
  return (
    <section className="page-banner">
      <div className="page-banner-inner">
        <h1>{title}</h1>
        <p className="crumbs">
          <Link href="/">Home</Link>
          <span className="crumb-dot" aria-hidden="true" />
          <span>{title}</span>
        </p>
      </div>
    </section>
  );
}
