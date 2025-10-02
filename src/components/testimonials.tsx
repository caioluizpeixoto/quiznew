
'use client';

import * as React from 'react';
import Image from 'next/image';
import { Star } from 'lucide-react';
import Autoplay from 'embla-carousel-autoplay';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

const testimonialsData = [
  {
    name: "Mariana Castro",
    image: PlaceHolderImages.find(img => img.id === 'mariana-castro'),
    quote: "Meu bebê dormiu a noite inteira já na primeira semana!",
  },
  {
    name: "Fernanda Oliveira",
    image: PlaceHolderImages.find(img => img.id === 'fernanda-oliveira'),
    quote: "Achei que nada ia funcionar, mas o Ninar+ mudou nossa rotina.",
  },
  {
    name: "Camila Ribeiro",
    image: PlaceHolderImages.find(img => img.id === 'camila-ribeiro'),
    quote: "Voltei a ter paz nas noites, vale cada centavo.",
  },
  {
    name: "Patrícia Gomes",
    image: PlaceHolderImages.find(img => img.id === 'patricia-gomes'),
    quote: "Simples, prático e realmente funciona.",
  },
  {
    name: "Juliana Fernandes",
    image: PlaceHolderImages.find(img => img.id === 'juliana-fernandes'),
    quote: "Meu bebê pegava no sono em mais de 1h, agora dorme em minutos.",
  },
  {
    name: "Ana Paula Souza",
    image: PlaceHolderImages.find(img => img.id === 'ana-paula-souza'),
    quote: "Estou descansando de verdade, recomendo para todas as mães.",
  }
];

export function Testimonials() {
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  );

  return (
    <section className="w-full max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="font-headline text-3xl font-bold text-foreground mb-12">
        ✨ Faça como essas mães e transforme suas noites também ✨
      </h2>
      <Carousel
        plugins={[plugin.current]}
        className="w-full"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
        opts={{
          align: "start",
          loop: true,
        }}
      >
        <CarouselContent className="-ml-4">
          {testimonialsData.map((testimonial) => (
            <CarouselItem key={testimonial.name} className="md:basis-1/2 lg:basis-1/3 pl-4">
              <div className="p-1 h-full">
                <Card className="bg-card/80 border-secondary/50 shadow-lg h-full flex flex-col">
                  <CardContent className="pt-6 flex flex-col items-center justify-start flex-grow">
                    {testimonial.image && (
                      <div className="relative h-20 w-20 rounded-full overflow-hidden mb-4 border-2 border-accent">
                         <Image
                           src={testimonial.image.imageUrl}
                           alt={`Foto de ${testimonial.name}`}
                           layout="fill"
                           className="object-cover"
                           data-ai-hint={testimonial.image.imageHint}
                         />
                      </div>
                    )}
                    <div className="flex items-center mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                      ))}
                    </div>
                    <blockquote className="text-muted-foreground italic mb-4 text-center">
                      “{testimonial.quote}”
                    </blockquote>
                    <p className="font-headline font-semibold text-foreground mt-auto">{testimonial.name}</p>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden sm:flex" />
        <CarouselNext className="hidden sm:flex" />
      </Carousel>
    </section>
  );
}
