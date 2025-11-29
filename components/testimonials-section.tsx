import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Food Enthusiast",
    image: "/professional-woman-headshot.png",
    rating: 5,
    review:
      "Absolutely love this app! My food always arrives hot and fresh. The delivery drivers are so friendly and the tracking feature gives me peace of mind.",
  },
  {
    name: "Michael Chen",
    role: "Busy Professional",
    image: "/man-professional-headshot-smiling.jpg",
    rating: 5,
    review:
      "As someone who works late hours, this app is a lifesaver. Quick delivery, great restaurant selection, and the app is super easy to use. Highly recommend!",
  },
  {
    name: "Emily Rodriguez",
    role: "Mom of Three",
    image: "/woman-friendly-headshot-smiling.jpg",
    rating: 5,
    review:
      "Feeding my family has never been easier. The variety of healthy options and the reliable delivery times make dinner planning stress-free. Five stars!",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">What Our Customers Say</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Join thousands of happy customers who trust us for their daily meals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-card rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed">"{testimonial.review}"</p>

              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
