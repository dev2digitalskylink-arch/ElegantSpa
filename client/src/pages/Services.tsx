import ServiceCard from "@/components/ServiceCard";
import haircutImage from "@assets/generated_images/haircut_service_image.png";
import facialImage from "@assets/generated_images/facial_service_image.png";
import massageImage from "@assets/generated_images/massage_service_image.png";
import makeupImage from "@assets/generated_images/makeup_service_image.png";
import spaImage from "@assets/generated_images/spa_treatment_image.png";
import interiorImage from "@assets/generated_images/gallery_salon_interior_1.png";

export default function Services() {
  const services = [
    {
      id: "haircut",
      title: "Haircut & Styling",
      description: "Expert cuts, styling, and treatments for all hair types. Our stylists stay current with the latest trends and techniques to give you the perfect look.",
      price: "$75+",
      image: haircutImage,
    },
    {
      id: "facial",
      title: "Facial Treatment",
      description: "Rejuvenating facials customized to your skin type. Deep cleansing, exfoliation, and hydration for radiant, glowing skin.",
      price: "$120+",
      image: facialImage,
    },
    {
      id: "spa",
      title: "Spa & Wellness",
      description: "Complete spa packages including body treatments, aromatherapy, and wellness therapies designed to restore balance and vitality.",
      price: "$150+",
      image: spaImage,
    },
    {
      id: "massage",
      title: "Massage Therapy",
      description: "Professional therapeutic massage including Swedish, deep tissue, hot stone, and aromatherapy massage for ultimate relaxation.",
      price: "$100+",
      image: massageImage,
    },
    {
      id: "makeup",
      title: "Makeup Artistry",
      description: "Professional makeup application for weddings, special events, or photoshoots. Natural to glamorous looks tailored to your preferences.",
      price: "$90+",
      image: makeupImage,
    },
    {
      id: "nails",
      title: "Nail Care",
      description: "Manicures, pedicures, gel nails, and nail art. Pampering treatments for beautiful, healthy nails with long-lasting results.",
      price: "$55+",
      image: interiorImage,
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-light mb-4">
            Our Services
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our comprehensive range of premium beauty and wellness treatments
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <ServiceCard key={service.id} {...service} />
          ))}
        </div>

        <div className="mt-20 text-center bg-muted/30 rounded-2xl p-12">
          <h2 className="text-2xl md:text-3xl font-display font-light mb-4">
            Custom Packages Available
          </h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Looking for a complete beauty transformation? We offer customized service packages
            tailored to your needs and preferences. Contact us to create your perfect package.
          </p>
          <a
            href="/contact"
            data-testid="link-contact-packages"
            className="text-primary font-medium hover:underline"
          >
            Contact Us for Custom Packages
          </a>
        </div>
      </div>
    </div>
  );
}
