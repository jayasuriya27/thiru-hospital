
import Link from "next/link";
import "./departments.css";
import { departments } from "@/data/departments";
import { banners } from "@/data/banners";
import PageBannerSlider from "@/components/common/PageBannerSlider";

export const metadata = {
  title: "Departments | Thiru Hospital",
  description:
    "Explore the medical departments at Thiru Hospital, Salem, including neurology, neurosurgery, cardiology, nephrology and more.",
};

export default function Page() {
  return (
    <>
      <PageBannerSlider pageTitle="Departments" slides={banners.departments}/>

      <section className="container page-body departments-section">
        <div className="departments-heading">
          <span>Our medical specialities</span>
          <h2>Our Departments</h2>
          <p>
            Explore our medical departments and find the right
            speciality for your healthcare needs.
          </p>
        </div>

        <div className="department-grid">
          {departments.map((department) => (
            <div
              className="department-card"
              key={department.slug}
            >
              <div className="department-card-image">
                <img
                  src={`/images/departments/${department.image}`}
                  alt={department.name}
                />
              </div>

              <div className="department-card-content">
                <h3>{department.name}</h3>

                <Link
                  href={`/departments/${department.slug}/doctors`}
                  className="department-doctors-link"
                >
                  View Doctors →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
