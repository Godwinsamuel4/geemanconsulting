import ServiceCard from '../ServiceCard';
import itServicesImage from "@assets/generated_images/IT_services_illustration_606a7e8e.png";

export default function ServiceCardExample() {
  return (
    <div className="max-w-sm">
      <ServiceCard
        title="Information Technology"
        description="Comprehensive IT solutions including cloud computing, cybersecurity, and digital transformation services."
        image={itServicesImage}
        features={[
          "Cloud Computing Solutions", 
          "Cybersecurity Services", 
          "Digital Transformation"
        ]}
        href="/services/it"
      />
    </div>
  );
}