import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const plans = [
  {
    name: "Basic",
    price: "$4.99",
    period: "month",
    description: "Perfect for occasional food lovers",
    features: [
      "Free delivery on orders $25+",
      "5% cashback on all orders",
      "Access to basic restaurants",
      "Standard support",
    ],
    popular: false,
  },
  {
    name: "Plus",
    price: "$9.99",
    period: "month",
    description: "Great for regular customers",
    features: [
      "Free delivery on all orders",
      "10% cashback on all orders",
      "Access to premium restaurants",
      "Priority support",
      "Exclusive member deals",
    ],
    popular: true,
  },
  {
    name: "Premium",
    price: "$19.99",
    period: "month",
    description: "For the ultimate food enthusiast",
    features: [
      "Free express delivery always",
      "15% cashback on all orders",
      "VIP restaurant access",
      "24/7 dedicated support",
      "Exclusive member deals",
      "Early access to new features",
    ],
    popular: false,
  },
]

export function PricingSection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Choose Your Plan</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Subscribe and unlock exclusive benefits, free deliveries, and cashback on every order
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl p-8 transition-shadow hover:shadow-lg ${
                plan.popular
                  ? "bg-primary text-primary-foreground shadow-xl ring-2 ring-primary"
                  : "bg-card text-card-foreground border border-border"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground text-sm font-semibold px-4 py-1 rounded-full">
                  Most Popular
                </span>
              )}

              <div className="mb-6">
                <h3
                  className={`text-xl font-bold mb-2 ${plan.popular ? "text-primary-foreground" : "text-foreground"}`}
                >
                  {plan.name}
                </h3>
                <p className={`text-sm ${plan.popular ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                  {plan.description}
                </p>
              </div>

              <div className="mb-6">
                <span className={`text-4xl font-bold ${plan.popular ? "text-primary-foreground" : "text-foreground"}`}>
                  {plan.price}
                </span>
                <span className={`text-sm ${plan.popular ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                  /{plan.period}
                </span>
              </div>

              <ul className="flex-1 space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check
                      className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        plan.popular ? "text-primary-foreground" : "text-primary"
                      }`}
                    />
                    <span
                      className={`text-sm ${plan.popular ? "text-primary-foreground/90" : "text-muted-foreground"}`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full ${
                  plan.popular
                    ? "bg-card text-foreground hover:bg-card/90"
                    : "bg-primary text-primary-foreground hover:bg-primary/90"
                }`}
                size="lg"
              >
                Get Started
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
