import Link from "next/link";

// Text logo. To use your real logo: put it at public/images/logo.webp and
// replace the contents with <img src="/images/logo.webp" alt="Thiru Neuro Hospital" />
export default function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Thiru Neuro & Multi Speciality Hospital, Home">
      <span className="logo-top">
        <span className="logo-thiru">THIRU</span>
        <span className="logo-neuro">NEURO</span>
      </span>
      <span className="logo-bottom">
        <small>&amp; MULTI SPECIALITY</small>
        <span className="logo-hospital">HOSPITAL</span>
      </span>
      <span className="logo-city">SALEM</span>
    </Link>
  );
}
