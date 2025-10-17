import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "So happy to have found Shandel and Justin for our family photos this Fall! They were so approachable and easy to work with throughout the whole process and most importantly, we loved the photos! Quick turnaround and got exactly what we asked for with communication. Can't wait to see what they do for our next session!",
    author: "Barbara Wehrung",
    title: "Family Portrait Client"
  },
  {
    quote: "We had our family photos taken by Shandel and Justin. They were great! Both are very professional and were able to go with the flow when it came to our toddler and still captured great photos. We loved the photos and definitely recommend them!",
    author: "Elizabeth Wade",
    title: "Family Portrait Client"
  },
  {
    quote: "I recently had the pleasure of working with the incredible S&J Media Collective for my headshots, and I couldn't be happier with the experience and photos. Not only were they both super sweet, but they also went above and beyond by offering tips and guidance throughout the shoot, which made me feel more confident and comfortable. Their encouraging words helped bring out my best, and the final shots turned out amazing. I highly recommend them for anyone looking for talented, professional, and supportive photographers!",
    author: "Eva Barnes",
    title: "Business Portrait Client"
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-background" data-testid="testimonials">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="testimonials-title">What Our Clients Say</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="testimonials-subtitle">
            Don't just take our word for it - hear from the businesses we've helped transform
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={testimonial.author} className="bg-card border-border card-hover" data-testid={`testimonial-${index}`}>
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Quote className="text-primary text-2xl mr-4" />
                  <div className="flex text-primary">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                </div>
                <p className="text-lg mb-6" data-testid={`testimonial-quote-${index}`}>
                  "{testimonial.quote}"
                </p>
                <div>
                  <div className="font-semibold" data-testid={`testimonial-author-${index}`}>{testimonial.author}</div>
                  <div className="text-muted-foreground text-sm" data-testid={`testimonial-title-${index}`}>{testimonial.title}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
