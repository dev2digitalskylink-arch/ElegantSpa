import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import interior1 from "@assets/generated_images/gallery_salon_interior_1.png";
import lounge from "@assets/generated_images/gallery_spa_lounge.png";
import reception from "@assets/generated_images/gallery_reception_area.png";
import treatment from "@assets/generated_images/gallery_treatment_room.png";
import hairTransform from "@assets/generated_images/hair_transformation_before-after.png";
import facialTransform from "@assets/generated_images/facial_transformation_before-after.png";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const interiorImages = [
    { id: "1", src: interior1, alt: "Modern salon interior" },
    { id: "2", src: lounge, alt: "Relaxation lounge" },
    { id: "3", src: reception, alt: "Reception area" },
    { id: "4", src: treatment, alt: "Treatment room" },
  ];

  const transformations = [
    {
      id: "1",
      src: hairTransform,
      alt: "Hair transformation",
      label: "Hair Transformation",
    },
    {
      id: "2",
      src: facialTransform,
      alt: "Facial treatment results",
      label: "Skin Rejuvenation",
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-light mb-4">
            Gallery
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our beautiful space and stunning transformations
          </p>
        </div>

        <Tabs defaultValue="transformations" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
            <TabsTrigger value="transformations" data-testid="tab-transformations">
              Transformations
            </TabsTrigger>
            <TabsTrigger value="interior" data-testid="tab-interior">
              Our Space
            </TabsTrigger>
          </TabsList>

          <TabsContent value="transformations" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {transformations.map((item) => (
                <div
                  key={item.id}
                  className="group relative overflow-hidden rounded-2xl cursor-pointer"
                  onClick={() => setSelectedImage(item.src)}
                  data-testid={`image-transformation-${item.id}`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="backdrop-blur-sm bg-white/90">
                      {item.label}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="interior">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {interiorImages.map((image) => (
                <div
                  key={image.id}
                  className="group relative overflow-hidden rounded-2xl cursor-pointer aspect-[4/3]"
                  onClick={() => setSelectedImage(image.src)}
                  data-testid={`image-interior-${image.id}`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
          data-testid="lightbox-overlay"
        >
          <img
            src={selectedImage}
            alt="Enlarged view"
            className="max-w-full max-h-full object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
