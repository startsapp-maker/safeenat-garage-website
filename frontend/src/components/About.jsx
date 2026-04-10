import React, { useEffect, useRef, useState } from 'react';
import { Layers, Heart, Star } from 'lucide-react';
import { valueProps, testimonials } from '../data/mock';
import { Card, CardContent } from './ui/card';

const iconMap = {
  Layers, Heart, Star
};

export const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose Us
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Quality Service And Customer Satisfaction!
          </p>
          <div className="w-24 h-1 bg-sky-600 mx-auto mt-6"></div>
        </div>

        {/* Value Propositions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {valueProps.map((prop, index) => {
            const IconComponent = iconMap[prop.icon];
            return (
              <div
                key={prop.id}
                className={`text-center transition-all duration-700 delay-${index * 100} ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <div className="bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer border-2 border-transparent hover:border-sky-400">
                  <div className="w-20 h-20 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-sky-600 transition-colors duration-300">
                    <IconComponent className="w-10 h-10 text-sky-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-sky-700 transition-colors">
                    {prop.title}
                  </h3>
                  <p className="text-gray-600 text-lg">
                    {prop.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Testimonials */}
        <div>
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            What Our Customers Say
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={testimonial.id}
                className={`transition-all duration-700 delay-${(index + 3) * 100} hover:shadow-xl ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <CardContent className="p-6">
                  {/* Rating Stars */}
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-gray-700 mb-6 italic leading-relaxed">
                    "{testimonial.text}"
                  </p>

                  {/* Author */}
                  <div className="border-t pt-4">
                    <p className="font-bold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.date}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-sky-600 rounded-3xl p-12 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="transition-transform duration-300 hover:scale-110">
              <div className="text-5xl font-bold mb-2">15+</div>
              <div className="text-sky-100 text-lg">Years Experience</div>
            </div>
            <div className="transition-transform duration-300 hover:scale-110">
              <div className="text-5xl font-bold mb-2">5000+</div>
              <div className="text-sky-100 text-lg">Happy Customers</div>
            </div>
            <div className="transition-transform duration-300 hover:scale-110">
              <div className="text-5xl font-bold mb-2">50+</div>
              <div className="text-sky-100 text-lg">Car Brands Serviced</div>
            </div>
            <div className="transition-transform duration-300 hover:scale-110">
              <div className="text-5xl font-bold mb-2">100%</div>
              <div className="text-sky-100 text-lg">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
