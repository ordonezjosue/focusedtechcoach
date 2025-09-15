import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Check, MapPin, Video, Gift, CreditCard } from "lucide-react"

interface PricingPlan {
  name: string
  price: string
  description: string
  features: string[]
  popular?: boolean
  icon: React.ReactNode
  buttonText: string
  buttonAction: () => void
}

export default function PricingTable() {
  const [isOneTime, setIsOneTime] = useState(true)

  const handleBookInHome = () => {
    const element = document.querySelector('#contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleBookZoom = () => {
    const element = document.querySelector('#contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleBuyBundle = () => {
    const element = document.querySelector('#contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleBuyGiftCard = () => {
    const element = document.querySelector('#contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleMembership = () => {
    const element = document.querySelector('#contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const oneTimePlans: PricingPlan[] = [
    {
      name: "In-Home First Visit",
      price: "$99",
      description: "90 minutes • Within 10mi of hub",
      features: [
        "90-minute comprehensive session",
        "Background-checked coach",
        "Follow-up sessions at $75/hour",
        "Small travel fee beyond 10 miles",
        "Same-day scheduling available"
      ],
      icon: <MapPin className="h-5 w-5" />,
      buttonText: "Book In-Home Visit",
      buttonAction: handleBookInHome,
      popular: true
    },
    {
      name: "Zoom Coaching",
      price: "$50",
      description: "45 minutes • Nationwide",
      features: [
        "45-minute video session",
        "Screen sharing and guidance",
        "Issue cap: max $90 total cost",
        "Nationwide availability", 
        "Recorded session notes provided"
      ],
      icon: <Video className="h-5 w-5" />,
      buttonText: "Book Zoom Session",
      buttonAction: handleBookZoom
    },
    {
      name: "3-Session Bundle",
      price: "$225",
      description: "Save $75 • Mix & match",
      features: [
        "Any combination of sessions",
        "$75 total savings",
        "6-month expiration",
        "Transferable to family",
        "Priority scheduling"
      ],
      icon: <CreditCard className="h-5 w-5" />,
      buttonText: "Buy Bundle",
      buttonAction: handleBuyBundle
    },
    {
      name: "Gift Cards",
      price: "$50-$150",
      description: "Perfect for family",
      features: [
        "Available in multiple amounts",
        "12-month expiration",
        "Email or physical delivery",
        "Personal message included",
        "No additional fees"
      ],
      icon: <Gift className="h-5 w-5" />,
      buttonText: "Buy Gift Card",
      buttonAction: handleBuyGiftCard
    }
  ]

  const membershipPlans: PricingPlan[] = [
    {
      name: "Monthly Membership",
      price: "$15/mo",
      description: "Includes monthly Zoom + discounts",
      features: [
        "One 30-min Zoom session/month",
        "$20 off in-home visits",
        "Priority scheduling",
        "Extended session recordings",
        "Cancel anytime"
      ],
      icon: <Video className="h-5 w-5" />,
      buttonText: "Get Membership",
      buttonAction: handleMembership,
      popular: true
    }
  ]

  const plans = isOneTime ? oneTimePlans : membershipPlans

  return (
    <section id="pricing" className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Simple, Transparent Pricing</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            No hidden fees. No surprise charges. Just patient, professional tech coaching at fair prices.
          </p>

          {/* Pricing Toggle */}
          <div className="flex items-center justify-center space-x-4 mb-8">
            <span className={`font-medium ${isOneTime ? 'text-primary' : 'text-muted-foreground'}`}>
              One-Time Sessions
            </span>
            <Switch
              checked={!isOneTime}
              onCheckedChange={(checked) => setIsOneTime(!checked)}
              data-testid="switch-pricing-toggle"
            />
            <span className={`font-medium ${!isOneTime ? 'text-primary' : 'text-muted-foreground'}`}>
              Monthly Plan
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index}
              className={`hover-elevate transition-all duration-300 relative ${
                plan.popular ? 'ring-2 ring-primary shadow-lg' : ''
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary">
                  Most Popular
                </Badge>
              )}
              
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                  {plan.icon}
                </div>
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <CardDescription className="text-base mb-4">
                  {plan.description}
                </CardDescription>
                <div className="text-3xl font-bold text-primary">
                  {plan.price}
                </div>
              </CardHeader>

              <CardContent>
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <Check className="h-4 w-4 text-green-500 mt-1 mr-3 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button
                  className="w-full"
                  variant={plan.popular ? "default" : "outline"}
                  onClick={plan.buttonAction}
                  data-testid={`button-${plan.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {plan.buttonText}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center mt-12 space-y-4">
          <div className="bg-muted/50 rounded-lg p-6 max-w-3xl mx-auto">
            <h3 className="font-semibold text-lg mb-2">Satisfaction Guarantee</h3>
            <p className="text-muted-foreground">
              If the solution we teach doesn't work as described, we'll schedule a free follow-up session within 7 days to make it right.
            </p>
          </div>
          
          <p className="text-sm text-muted-foreground">
            All prices include applicable taxes. Payment due at time of service.
          </p>
        </div>
      </div>
    </section>
  )
}