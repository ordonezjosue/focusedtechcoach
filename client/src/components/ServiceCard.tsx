import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { LucideIcon } from "lucide-react"

interface ServiceCardProps {
  icon: LucideIcon
  title: string
  description: string
  bullets: string[]
  whatsIncluded: string[]
  whatsNotIncluded: string[]
  image?: string
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  bullets,
  whatsIncluded,
  whatsNotIncluded,
  image
}: ServiceCardProps) {
  const handleLearnMore = () => {
    console.log(`Learn more clicked for ${title}`)
    // todo: remove mock functionality
  }

  return (
    <Card className="hover-elevate transition-all duration-300 h-full">
      <CardHeader className="text-center pb-4">
        {image && (
          <div className="w-full h-48 mb-4 rounded-lg overflow-hidden">
            <img src={image} alt={title} className="w-full h-full object-cover" />
          </div>
        )}
        <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
          <Icon className="h-8 w-8 text-primary" />
        </div>
        <CardTitle className="text-xl mb-2">{title}</CardTitle>
        <CardDescription className="text-base">{description}</CardDescription>
      </CardHeader>

      <CardContent>
        {/* Key Features */}
        <ul className="space-y-2 mb-6">
          {bullets.map((bullet, index) => (
            <li key={index} className="flex items-start">
              <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
              <span className="text-sm">{bullet}</span>
            </li>
          ))}
        </ul>

        {/* Learn More Dialog */}
        <Dialog>
          <DialogTrigger asChild>
            <Button 
              variant="outline" 
              className="w-full"
              onClick={handleLearnMore}
              data-testid={`button-learn-more-${title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              What's Included
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3">
                <Icon className="h-6 w-6 text-primary" />
                {title}
              </DialogTitle>
              <DialogDescription>{description}</DialogDescription>
            </DialogHeader>

            <div className="space-y-6 mt-4">
              <div>
                <h4 className="font-semibold text-green-700 dark:text-green-400 mb-3 flex items-center">
                  ✅ What's Included
                </h4>
                <ul className="space-y-2">
                  {whatsIncluded.map((item, index) => (
                    <li key={index} className="flex items-start">
                      <Badge variant="outline" className="mr-2 text-xs bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800">
                        ✓
                      </Badge>
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-red-700 dark:text-red-400 mb-3 flex items-center">
                  ❌ What's NOT Included
                </h4>
                <ul className="space-y-2">
                  {whatsNotIncluded.map((item, index) => (
                    <li key={index} className="flex items-start">
                      <Badge variant="outline" className="mr-2 text-xs bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800">
                        ✗
                      </Badge>
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  )
}