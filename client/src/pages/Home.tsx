import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Award, Users, Clock } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";
import heroImage from "@assets/generated_images/spa_hero_background_image.png";
import haircutImage from "@assets/generated_images/haircut_service_image.png";
import facialImage from "@assets/generated_images/facial_service_image.png";
import massageImage from "@assets/generated_images/massage_service_image.png";
import makeupImage from "@assets/generated_images/makeup_service_image.png";
import spaImage from "@assets/generated_images/spa_treatment_image.png";

export default function Home() {
  const services = [
    {
      id: "haircut",
      title: "Haircut & Styling",
      description: "Expert cuts and styling for all hair types",
      price: "$75+",
      image: haircutImage,
    },
    {
      id: "facial",
      title: "Facial Treatment",
      description: "Rejuvenating facials for glowing skin",
      price: "$120+",
      image: facialImage,
    },
    {
      id: "spa",
      title: "Spa & Wellness",
      description: "Relaxing spa treatments and therapies",
      price: "$150+",
      image: spaImage,
    },
    {
      id: "massage",
      title: "Massage Therapy",
      description: "Professional massage for ultimate relaxation",
      price: "$100+",
      image: massageImage,
    },
    {
      id: "makeup",
      title: "Makeup Artistry",
      description: "Stunning makeup for any occasion",
      price: "$90+",
      image: makeupImage,
    },
  ];

  const whyChooseUs = [
    {
      icon: Award,
      title: "Expert Professionals",
      description: "Certified beauty experts with years of experience",
    },
    {
      icon: Sparkles,
      title: "Premium Products",
      description: "Only the finest luxury beauty and wellness products",
    },
    {
      icon: Clock,
      title: "Flexible Hours",
      description: "Open 7 days a week to fit your busy schedule",
    },
  ];

  const testimonials = [
    {
      id: "1",
      name: "Sarah Johnson",
      service: "Facial Treatment",
      rating: 5,
      testimonial: "The best spa experience I've ever had! The staff is incredibly professional and the atmosphere is so relaxing.",
    },
    {
      id: "2",
      name: "Emily Chen",
      service: "Haircut & Styling",
      rating: 5,
      testimonial: "My hair has never looked better! The stylist really listened to what I wanted and delivered beyond expectations.",
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Luxury spa interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-display font-light text-white mb-6 tracking-wide">
            Your Journey to
            <br />
            <span className="font-normal">Radiant Beauty</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Experience luxury and tranquility at our premium salon & spa.
            Where beauty meets wellness.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/booking">
              <Button
                size="lg"
                data-testid="button-hero-book"
                className="rounded-full text-base px-8"
              >
                Book Appointment
              </Button>
            </Link>
            <Link href="/services">
              <Button
                size="lg"
                variant="outline"
                data-testid="button-hero-services"
                className="rounded-full text-base px-8 bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20"
              >
                View Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-light mb-4">
              Featured Services
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our range of premium beauty and wellness treatments
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.id} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-light mb-4">
              Why Choose Serene Beauty
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We're committed to providing exceptional service and unforgettable experiences
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-8 space-y-4">
                  <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-display font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-light mb-4">
              What Our Clients Say
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Real experiences from our valued clients
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-display font-light mb-6">
            Ready to Transform Your Look?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Book your appointment today and experience the Serene Beauty difference
          </p>
          <Link href="/booking">
            <Button
              size="lg"
              variant="secondary"
              data-testid="button-cta-book"
              className="rounded-full text-base px-8"
            >
              Book Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
