import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Target, Eye } from "lucide-react";
import aboutImage from "@assets/generated_images/gallery_reception_area.png";
import team1 from "@assets/generated_images/team_member_1.png";
import team2 from "@assets/generated_images/team_member_2.png";
import team3 from "@assets/generated_images/team_member_3.png";
import team4 from "@assets/generated_images/team_member_4.png";

export default function About() {
  const teamMembers = [
    {
      id: "1",
      name: "Jessica Parker",
      role: "Founder & Lead Stylist",
      image: team1,
      bio: "With over 15 years in the beauty industry, Jessica brings passion and expertise to every client.",
    },
    {
      id: "2",
      name: "Michael Chen",
      role: "Master Hair Stylist",
      image: team2,
      bio: "Specializing in modern cuts and color techniques, Michael creates stunning transformations.",
    },
    {
      id: "3",
      name: "Sarah Martinez",
      role: "Senior Spa Therapist",
      image: team3,
      bio: "Certified in holistic wellness, Sarah provides rejuvenating treatments for body and mind.",
    },
    {
      id: "4",
      name: "Emily Davis",
      role: "Makeup Artist",
      image: team4,
      bio: "Expert in bridal and special occasion makeup, Emily enhances natural beauty with artistry.",
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-light mb-4">
            About Serene Beauty
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Where luxury meets wellness, and beauty transforms lives
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h2 className="text-3xl font-display font-light">Our Story</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Founded in 2010, Serene Beauty has been a sanctuary for those seeking
                exceptional beauty and wellness services. Our journey began with a simple
                vision: to create a space where clients could escape the everyday and
                indulge in transformative experiences.
              </p>
              <p>
                Over the years, we've grown from a small boutique salon into a premier
                destination for comprehensive beauty care. Our commitment to excellence,
                attention to detail, and passion for helping our clients look and feel
                their best has remained unwavering.
              </p>
              <p>
                Today, we're proud to serve our community with a team of skilled
                professionals, state-of-the-art facilities, and a dedication to using
                only the finest products and techniques in the industry.
              </p>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img
              src={aboutImage}
              alt="Salon interior"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="mb-20">
          <h2 className="text-3xl font-display font-light text-center mb-12">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <Card key={member.id} className="text-center">
                <CardContent className="p-6 space-y-4">
                  <Avatar className="w-32 h-32 mx-auto">
                    <AvatarImage src={member.image} alt={member.name} />
                    <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-display font-semibold text-lg" data-testid={`text-name-${member.id}`}>
                      {member.name}
                    </h3>
                    <p className="text-sm text-primary" data-testid={`text-role-${member.id}`}>
                      {member.role}
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed" data-testid={`text-bio-${member.id}`}>
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardContent className="p-8 space-y-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-display font-light">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To provide exceptional beauty and wellness services that enhance our clients'
                confidence and well-being. We strive to create a welcoming environment where
                every visit is a transformative experience, delivered with professionalism,
                expertise, and genuine care.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8 space-y-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Eye className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-display font-light">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be the leading destination for holistic beauty and wellness in our community.
                We envision a future where beauty care is accessible, sustainable, and empowering,
                helping every individual discover and embrace their unique radiance.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
