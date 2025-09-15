import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Label } from "@/components/ui/label"
import { MapPin, Video, Calendar, Clock } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

const bookingSchema = z.object({
  serviceType: z.enum(["in-home", "zoom"]),
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  location: z.string().min(1, "Location is required"),
  preferredTimes: z.string().min(1, "Please select preferred times"),
  serviceNeeded: z.string().min(10, "Please describe what you need help with")
})

type BookingFormData = z.infer<typeof bookingSchema>

const timeSlots = [
  "Morning (9am-12pm)",
  "Afternoon (12pm-5pm)", 
  "Evening (5pm-8pm)",
  "Weekends Only",
  "Flexible"
]

const locations = {
  "in-home": [
    "Rockingham County, NH",
    "Rowley, MA Area", 
    "Sarasota, FL Area"
  ],
  "zoom": ["Nationwide"]
}

export default function BookingWidget() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      serviceType: "in-home",
      name: "",
      email: "",
      phone: "",
      location: "",
      preferredTimes: "",
      serviceNeeded: ""
    }
  })

  const serviceType = form.watch("serviceType")

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
      })

      const result = await response.json()
      
      if (response.ok && result.success) {
        toast({
          title: "Booking Request Received!",
          description: result.message || "We'll contact you within 24 hours to confirm your appointment.",
        })
        form.reset()
      } else {
        throw new Error(result.error || 'Failed to submit booking request')
      }
    } catch (error) {
      console.error('Booking submission error:', error)
      toast({
        title: "Something went wrong",
        description: error instanceof Error ? error.message : "Please try again or call us directly at (603) 555-0123",
        variant: "destructive"
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCalendlyClick = () => {
    console.log(`Opening Calendly for ${serviceType} service`)
    // todo: remove mock functionality - open actual Calendly links
    toast({
      title: "Redirecting to Calendar",
      description: `Opening ${serviceType === 'zoom' ? 'Zoom' : 'in-home'} booking calendar...`
    })
  }

  return (
    <section id="contact" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">Book Your Tech Coaching Session</h2>
          <p className="text-lg text-muted-foreground">
            Choose between in-home visits or convenient Zoom coaching
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Schedule Your Session</CardTitle>
            <CardDescription>
              Fill out the form below and we'll contact you to confirm your appointment
            </CardDescription>
          </CardHeader>

          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Service Type Selection */}
                <FormField
                  control={form.control}
                  name="serviceType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-base font-semibold">Service Type</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="grid grid-cols-1 md:grid-cols-2 gap-4"
                        >
                          <div className="flex items-center space-x-2 border rounded-lg p-4 hover-elevate">
                            <RadioGroupItem value="in-home" id="in-home" data-testid="radio-in-home" />
                            <Label htmlFor="in-home" className="flex items-center cursor-pointer flex-1">
                              <MapPin className="h-5 w-5 mr-3 text-primary" />
                              <div>
                                <div className="font-medium">In-Home Visit</div>
                                <div className="text-sm text-muted-foreground">$99 for 90 minutes</div>
                              </div>
                            </Label>
                          </div>
                          
                          <div className="flex items-center space-x-2 border rounded-lg p-4 hover-elevate">
                            <RadioGroupItem value="zoom" id="zoom" data-testid="radio-zoom" />
                            <Label htmlFor="zoom" className="flex items-center cursor-pointer flex-1">
                              <Video className="h-5 w-5 mr-3 text-primary" />
                              <div>
                                <div className="font-medium">Zoom Coaching</div>
                                <div className="text-sm text-muted-foreground">$50 for 45 minutes</div>
                              </div>
                            </Label>
                          </div>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Personal Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter your full name" {...field} data-testid="input-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="(603) 555-0123" {...field} data-testid="input-phone" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input placeholder="your.email@example.com" type="email" {...field} data-testid="input-email" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Location */}
                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        {serviceType === "in-home" ? "Service Area" : "Your Location"}
                      </FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-location">
                            <SelectValue placeholder="Select your location" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {locations[serviceType].map((location) => (
                            <SelectItem key={location} value={location}>
                              {location}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Preferred Times */}
                <FormField
                  control={form.control}
                  name="preferredTimes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Preferred Times</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-times">
                            <SelectValue placeholder="When works best for you?" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {timeSlots.map((slot) => (
                            <SelectItem key={slot} value={slot}>
                              <div className="flex items-center">
                                <Clock className="h-4 w-4 mr-2" />
                                {slot}
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Service Description */}
                <FormField
                  control={form.control}
                  name="serviceNeeded"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>What do you need help with?</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Describe what you'd like to learn or fix. For example: 'Help setting up my new iPhone and transferring photos' or 'Wi-Fi keeps disconnecting in my living room'"
                          className="min-h-[100px]"
                          {...field}
                          data-testid="textarea-service-needed"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Submit Buttons */}
                <div className="space-y-4">
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={isSubmitting}
                    data-testid="button-submit-booking"
                  >
                    {isSubmitting ? "Submitting..." : "Request Appointment"}
                  </Button>

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-background px-2 text-muted-foreground">Or</span>
                    </div>
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={handleCalendlyClick}
                    data-testid="button-direct-calendar"
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    Book Directly via Calendar
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Contact Info */}
        <div className="text-center mt-8">
          <p className="text-muted-foreground">
            Prefer to call?{" "}
            <a href="tel:+1-603-555-0123" className="text-primary hover:underline font-medium">
              (603) 555-0123
            </a>
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            We typically respond within 24 hours
          </p>
        </div>
      </div>
    </section>
  )
}