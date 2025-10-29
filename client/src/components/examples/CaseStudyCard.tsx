import CaseStudyCard from "../CaseStudyCard";
import odcImage from "@assets/generated_images/ODC_cargo_loading_operation_80643c42.png";

export default function CaseStudyCardExample() {
  return (
    <div className="p-8 max-w-md">
      <CaseStudyCard
        imageSrc={odcImage}
        title="Heavy ODC Equipment Transport"
        category="ODC Projects"
        description="Successfully transported oversized industrial equipment across international waters with specialized handling and customs coordination."
      />
    </div>
  );
}
