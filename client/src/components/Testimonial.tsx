import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Star } from "lucide-react"

interface TestimonialProps {
  name: string
  location: string
  service: string
  rating: number
  comment: string
  avatar?: string
}

export default function Testimonial({
  name,
  location,
  service,
  rating,
  comment,
  avatar
}: TestimonialProps) {
  const initials = name.split(' ').map(n => n[0]).join('')

  return (
    <Card className="hover-elevate transition-all duration-300 h-full">
      <CardContent className="p-6">
        {/* Rating Stars */}
        <div className="flex items-center mb-4">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${
                i < rating 
                  ? 'fill-yellow-400 text-yellow-400' 
                  : 'fill-gray-200 text-gray-200 dark:fill-gray-600 dark:text-gray-600'
              }`}
            />
          ))}
        </div>

        {/* Testimonial Text */}
        <blockquote className="text-base mb-6 leading-relaxed">
          "{comment}"
        </blockquote>

        {/* Author Info */}
        <div className="flex items-center space-x-4">
          <Avatar className="h-12 w-12">
            {avatar && <AvatarImage src={avatar} alt={name} />}
            <AvatarFallback className="bg-primary/10 text-primary font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <div className="font-semibold text-base" data-testid={`text-name-${name.toLowerCase().replace(/\s+/g, '-')}`}>
              {name}
            </div>
            <div className="text-sm text-muted-foreground" data-testid={`text-location-${location.toLowerCase().replace(/\s+/g, '-')}`}>
              {location}
            </div>
            <Badge variant="secondary" className="text-xs mt-1">
              {service}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}