import Link from "next/link";

export const metadata = {
  title: "Page not found | Thiru Hospital",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="container page-body" style={{ textAlign: "center" }}>
      <h1>Page not found</h1>
      <p><Link href="/">Back to Home</Link></p>
    </section>
  );
}
