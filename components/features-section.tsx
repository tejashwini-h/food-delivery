import { Clock, Leaf, ShieldCheck } from "lucide-react"

const features = [
  {
    icon: Clock,
    title: "Fast Delivery",
    description:
      "Get your food delivered in under 30 minutes. Our riders are always ready to bring your meals hot and fresh.",
  },
  {
    icon: Leaf,
    title: "Fresh Food",
    description:
      "We partner with top restaurants that use quality ingredients. Every meal is prepared fresh just for you.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    description:
      "Your transactions are protected with bank-level encryption. Pay with confidence using any payment method.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Why Choose Us</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            We make food delivery simple, fast, and enjoyable. Here's what sets us apart.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-card rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
