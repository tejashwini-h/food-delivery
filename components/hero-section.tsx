import { Button } from "@/components/ui/button"
import { Clock, MapPin, Star } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-background">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
          {/* Left Content */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2">
              <span className="flex h-2 w-2 rounded-full bg-primary" />
              <span className="text-sm font-medium text-secondary-foreground">Free delivery on first order</span>
            </div>

            {/* Main Heading */}
            <h1 className="mb-6 text-balance text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Delicious food,
              <span className="block text-primary">delivered fast</span>
            </h1>

            {/* Subtext */}
            <p className="mb-8 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Order from your favorite restaurants and enjoy fresh, hot meals at your doorstep in minutes. Quality food,
              every time.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button
                size="lg"
                className="h-14 px-8 text-lg font-semibold shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
              >
                Order Now
              </Button>
              <Button variant="outline" size="lg" className="h-14 px-8 text-lg font-semibold bg-transparent">
                Browse Menu
              </Button>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-8">
              <div className="flex flex-col items-center lg:items-start">
                <div className="flex items-center gap-1 text-3xl font-bold text-foreground">
                  <Star className="h-6 w-6 fill-accent text-accent" />
                  4.9
                </div>
                <span className="text-sm text-muted-foreground">App Rating</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <div className="text-3xl font-bold text-foreground">500+</div>
                <span className="text-sm text-muted-foreground">Restaurants</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <div className="text-3xl font-bold text-foreground">30min</div>
                <span className="text-sm text-muted-foreground">Avg. Delivery</span>
              </div>
            </div>
          </div>

          {/* Right Content - Food Illustrations */}
          <div className="relative flex items-center justify-center">
            {/* Main food image */}
            <div className="relative">
              <div className="relative z-10 h-80 w-80 overflow-hidden rounded-full border-4 border-card bg-card shadow-2xl sm:h-96 sm:w-96 lg:h-[28rem] lg:w-[28rem]">
                <img
                  src="/delicious-burger-with-fries-and-fresh-vegetables--.jpg"
                  alt="Delicious burger with fries"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Floating food cards */}
              <div className="absolute -left-8 top-8 z-20 rounded-2xl bg-card p-3 shadow-xl sm:-left-12 sm:p-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 overflow-hidden rounded-xl sm:h-14 sm:w-14">
                    <img src="/fresh-pizza-slice-food-photography.jpg" alt="Pizza" className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <p className="font-semibold text-card-foreground">Pizza</p>
                    <p className="text-sm text-muted-foreground">$12.99</p>
                  </div>
                </div>
              </div>

              <div className="absolute -right-4 top-1/4 z-20 rounded-2xl bg-card p-3 shadow-xl sm:-right-8 sm:p-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 overflow-hidden rounded-xl sm:h-14 sm:w-14">
                    <img src="/fresh-sushi-roll-food-photography.jpg" alt="Sushi" className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <p className="font-semibold text-card-foreground">Sushi</p>
                    <p className="text-sm text-muted-foreground">$18.99</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 left-1/4 z-20 rounded-2xl bg-card p-3 shadow-xl sm:p-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 overflow-hidden rounded-xl sm:h-14 sm:w-14">
                    <img src="/fresh-tacos-mexican-food-photography.jpg" alt="Tacos" className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <p className="font-semibold text-card-foreground">Tacos</p>
                    <p className="text-sm text-muted-foreground">$9.99</p>
                  </div>
                </div>
              </div>

              {/* Delivery badge */}
              <div className="absolute -right-2 bottom-8 z-20 flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-primary-foreground shadow-lg sm:-right-6 sm:px-5 sm:py-3">
                <Clock className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="text-sm font-semibold sm:text-base">25-30 min</span>
              </div>

              {/* Location badge */}
              <div className="absolute -left-2 bottom-1/3 z-20 flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-accent-foreground shadow-lg sm:-left-6 sm:px-5 sm:py-3">
                <MapPin className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="text-sm font-semibold sm:text-base">Live Track</span>
              </div>
            </div>
          </div>
        </div>

        {/* Trust badges */}
        <div className="mt-16 border-t border-border pt-8 lg:mt-24">
          <p className="mb-6 text-center text-sm font-medium text-muted-foreground">
            Trusted by over 100,000+ happy customers
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-60 grayscale lg:gap-12">
            {["TrustPilot", "Forbes", "TechCrunch", "Wired", "Bloomberg"].map((brand) => (
              <span key={brand} className="text-lg font-bold text-foreground lg:text-xl">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
