
import Link from "next/link";
import { notFound } from "next/navigation";
import { departments } from "@/data/departments";
import "../../departments.css";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const department = departments.find((item) => item.slug === slug);
  if (!department) return { title: "Department not found | Thiru Hospital" };
  return {
    title: `${department.name} Doctors | Thiru Hospital`,
    description:
      `Meet the ${department.name} doctors at Thiru Hospital, Salem, with their qualifications and consultation timings.`,
  };
}

export default async function DoctorsPage({ params }) {
  const { slug } = await params;

  const department = departments.find(
    (item) => item.slug === slug
  );

  if (!department) {
    notFound();
  }

  return (
    <section className="container doctors-section">

      {/* Page Heading */}
      <div className="doctors-heading">
        <span>Our medical team</span>
        <h1>{department.name}</h1>
        <p>Meet our doctors in this department</p>
      </div>

      {/* Doctors Grid */}
      <div className="doctors-grid">
        {department.doctors.map((doctor, index) => (
          <div
            className="doctor-card"
            key={`${doctor.name}-${index}`}
          >

           {/* Doctor Image */}
<div className="doctor-image-wrapper">
  <img
    src={doctor.image}
    alt={doctor.name}
    className="doctor-profile-image"
  />

  <span className="doctor-specialist-badge">
    Expert Specialist
  </span>
</div>

            {/* Doctor Details */}
            <div className="doctor-card-content">

             

              {/* Doctor Name */}
              <h2>{doctor.name}</h2>

              {/* Qualification */}
              <p className="doctor-qualification">
                {doctor.qualification}
              </p>

              {/* Experience and Consultation */}
              <div className="doctor-info">

                <div className="doctor-info-item experience">
                  <span className="doctor-info-icon">♙</span>
                  <span>10+ Years Experience</span>
                </div>

                <div className="doctor-info-item consultation">
                  <span className="doctor-info-icon">◷</span>
                  <span>9:30 AM to 4:00 PM</span>
                </div>

              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Back Button */}
      <div className="doctors-back">
        <Link href="/departments">
          ← Back to Departments
        </Link>
      </div>

    </section>
  );
}
