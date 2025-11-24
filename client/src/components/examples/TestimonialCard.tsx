import TestimonialCard from "../TestimonialCard";

export default function TestimonialCardExample() {
  return (
    <div className="p-8 max-w-md">
      <TestimonialCard
        id="testimonial-1"
        name="Sarah Johnson"
        service="Facial Treatment"
        rating={5}
        testimonial="The best spa experience I've ever had! The staff is incredibly professional and the atmosphere is so relaxing. My skin has never looked better!"
      />
    </div>
  );
}
