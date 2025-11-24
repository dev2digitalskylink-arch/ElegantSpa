import ServiceCard from "../ServiceCard";
import heroImage from "@assets/generated_images/haircut_service_image.png";

export default function ServiceCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <ServiceCard
        id="haircut"
        title="Haircut & Styling"
        description="Professional haircut with expert styling tailored to your unique look and preferences."
        price="$75"
        image={heroImage}
      />
    </div>
  );
}
