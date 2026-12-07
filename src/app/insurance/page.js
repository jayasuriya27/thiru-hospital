import PageBannerSlider from "@/components/common/PageBannerSlider";
import SectionHead from "@/components/insurance/SectionHead";
import Benefits from "@/components/insurance/Benefits";
import PartnerGrid from "@/components/insurance/PartnerGrid";
import CashlessSteps from "@/components/insurance/CashlessSteps";
import DocumentChecklist from "@/components/insurance/DocumentChecklist";
import { banners } from "@/data/banners";
import "@/styles/insurance.css";

export const metadata = {
  title: "Insurance | Thiru Hospital",
  description:
    "Cashless treatment at Thiru Hospital, Salem. See our insurance partners, the cashless process and the documents to bring.",
};

const links = [
  ["#partners", "Insurance partners"],
  ["#process", "Cashless process"],
  ["#documents", "Documents"],
];

export default function InsurancePage() {
  return (
    <>
      <PageBannerSlider pageTitle="Insurance" slides={banners.insurance} />

      <section className="ins-section">
        <div className="container intro">
          <div>
            <h2 className="intro-title">Treatment first. Paperwork handled by us.</h2>
            <p>
              Thiru Hospital works with insurance companies, TPAs and government health schemes so that eligible
              patients can be treated without paying the covered amount up front. Our insurance desk checks your
              cover, sends the approval request and keeps you informed until discharge.
            </p>
          </div>
          <Benefits />
        </div>
      </section>

      <section id="partners" className="ins-section alt">
        <div className="container">
          <SectionHead title="Insurance partners" text="Search or filter to see whether your insurer or scheme is listed." />
          <PartnerGrid />
        </div>
      </section>

      <section id="process" className="ins-section">
        <div className="container">
          <SectionHead title="How cashless treatment works" text="Five steps from arrival to discharge." />
          <CashlessSteps />
        </div>
      </section>

      <section id="documents" className="ins-section alt">
        <div className="container docs-wrap">
          <div>
            <SectionHead title="Documents to bring" text="Tick each item as you collect it. This list is only for you; nothing is saved." />
          </div>
          <DocumentChecklist />
        </div>
      </section>
    </>
  );
}