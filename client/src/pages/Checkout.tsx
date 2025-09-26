import { useEffect, useState } from 'react';
import { motion } from "framer-motion";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CreditCard, Lock, ArrowLeft, Shield, Check, CheckCircle } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { z } from "zod";

const paymentFormSchema = z.object({
  cardHolderName: z.string().min(2, "Card holder name is required"),
  cardNumber: z.string().min(16, "Card number must be 16 digits").max(19, "Invalid card number"),
  expiryMonth: z.string().min(1, "Expiry month is required"),
  expiryYear: z.string().min(1, "Expiry year is required"),
  cvv: z.string().min(3, "CVV must be 3-4 digits").max(4, "CVV must be 3-4 digits"),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional(),
  billingAddress: z.string().min(10, "Please provide your complete billing address"),
});

type PaymentFormData = z.infer<typeof paymentFormSchema>;

const CheckoutForm = ({ courseDetails }: { courseDetails: any }) => {
  const { toast } = useToast();
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);

  const form = useForm<PaymentFormData>({
    resolver: zodResolver(paymentFormSchema),
    defaultValues: {
      cardHolderName: user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() : '',
      cardNumber: '',
      expiryMonth: '',
      expiryYear: '',
      cvv: '',
      email: user?.email || '',
      phone: '',
      billingAddress: '',
    },
  });

  const formatCardNumber = (value: string) => {
    // Remove all non-digit characters
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    // Add space every 4 digits
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const onSubmit = async (data: PaymentFormData) => {
    setIsProcessing(true);
    
    try {
      // Store only last 4 digits of card number for security
      const lastFourDigits = data.cardNumber.replace(/\s/g, '').slice(-4);
      
      const paymentData = {
        userId: user?.id || null,
        courseId: courseDetails?.id || null,
        amount: courseDetails?.price || '0',
        cardHolderName: data.cardHolderName,
        cardNumber: `****-****-****-${lastFourDigits}`, // Store only last 4 digits
        expiryMonth: data.expiryMonth,
        expiryYear: data.expiryYear,
        email: data.email,
        phone: data.phone,
        billingAddress: data.billingAddress,
        paymentMethod: 'manual',
      };

      const response = await apiRequest("POST", "/api/payment-submission", paymentData);
      
      if (response.ok) {
        toast({
          title: "Payment Submitted Successfully!",
          description: "Your payment details have been received. We'll process it within 24 hours and notify you.",
        });
        
        // Redirect to success page after a short delay
        setTimeout(() => {
          setLocation('/courses?payment=submitted');
        }, 2000);
      } else {
        throw new Error('Payment submission failed');
      }
    } catch (error: any) {
      console.error('Payment submission error:', error);
      toast({
        title: "Submission Failed",
        description: "There was an error submitting your payment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 20 }, (_, i) => currentYear + i);
  const months = [
    { value: '01', label: '01 - January' },
    { value: '02', label: '02 - February' },
    { value: '03', label: '03 - March' },
    { value: '04', label: '04 - April' },
    { value: '05', label: '05 - May' },
    { value: '06', label: '06 - June' },
    { value: '07', label: '07 - July' },
    { value: '08', label: '08 - August' },
    { value: '09', label: '09 - September' },
    { value: '10', label: '10 - October' },
    { value: '11', label: '11 - November' },
    { value: '12', label: '12 - December' },
  ];

  return (
    <Card className="w-full max-w-md" data-testid="checkout-form">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="h-5 w-5" />
          Payment Details
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          We securely collect your payment information for manual processing
        </p>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Course Summary */}
            <div className="bg-muted/50 p-4 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">{courseDetails?.title}</span>
                <Badge>{courseDetails?.level}</Badge>
              </div>
              <div className="text-sm text-muted-foreground mb-3">
                {courseDetails?.duration} • Lifetime access
              </div>
              <Separator className="my-3" />
              <div className="flex items-center justify-between font-semibold">
                <span>Total</span>
                <span className="text-primary text-lg">
                  ${courseDetails?.price ? parseFloat(courseDetails.price).toLocaleString() : '0'}
                </span>
              </div>
            </div>

            {/* Payment Form */}
            <div className="space-y-4">
              <FormField
                control={form.control}
                name="cardHolderName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Card Holder Name</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Full name as on card"
                        {...field}
                        data-testid="card-holder-name"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="cardNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Card Number</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="1234 5678 9012 3456"
                        {...field}
                        onChange={(e) => {
                          const formatted = formatCardNumber(e.target.value);
                          field.onChange(formatted);
                        }}
                        maxLength={19}
                        data-testid="card-number"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-3 gap-3">
                <FormField
                  control={form.control}
                  name="expiryMonth"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Month</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="expiry-month">
                            <SelectValue placeholder="MM" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {months.map((month) => (
                            <SelectItem key={month.value} value={month.value}>
                              {month.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="expiryYear"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Year</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="expiry-year">
                            <SelectValue placeholder="YYYY" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {years.map((year) => (
                            <SelectItem key={year} value={year.toString()}>
                              {year}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="cvv"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>CVV</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="123"
                          {...field}
                          maxLength={4}
                          data-testid="cvv"
                        />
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
                      <Input
                        type="email"
                        placeholder="your@email.com"
                        {...field}
                        data-testid="email"
                      />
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
                    <FormLabel>Phone Number (Optional)</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="+92 xxx xxx xxxx"
                        {...field}
                        data-testid="phone"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="billingAddress"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Billing Address</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Enter your complete billing address"
                        {...field}
                        rows={3}
                        data-testid="billing-address"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Security Notice */}
            <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg">
              <div className="flex items-center gap-2 text-sm text-blue-700 dark:text-blue-300">
                <Lock className="h-4 w-4" />
                Your payment information is secure and will be processed manually by our team.
              </div>
            </div>

            <Button
              type="submit"
              disabled={isProcessing}
              className="btn-primary text-white w-full"
              data-testid="submit-payment"
            >
              {isProcessing ? "Submitting..." : `Submit Payment Details - $${courseDetails?.price ? parseFloat(courseDetails.price).toLocaleString() : '0'}`}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default function Checkout() {
  const { toast } = useToast();
  const [courseDetails, setCourseDetails] = useState<any>(null);

  useEffect(() => {
    // Get course details from URL params or state
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = urlParams.get('courseId');
    const amount = urlParams.get('amount');
    const title = urlParams.get('title');
    const level = urlParams.get('level');
    const duration = urlParams.get('duration');

    if (courseId && amount) {
      setCourseDetails({
        id: courseId,
        title: title || 'Course',
        level: level || 'Beginner',
        duration: duration || '12 weeks',
        price: amount
      });
    } else {
      toast({
        title: "Invalid Request",
        description: "Missing course information. Redirecting to courses page.",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = '/courses';
      }, 2000);
    }
  }, [toast]);

  if (!courseDetails) {
    return (
      <div className="pt-20">
        <div className="container mx-auto px-6 py-12">
          <div className="max-w-md mx-auto text-center">
            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
            <p className="text-muted-foreground">Loading course details...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      <div className="container mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-12">
            <Link href="/courses" className="inline-flex items-center text-primary hover:underline mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Courses
            </Link>
            <h1 className="text-4xl font-bold mb-4">
              Complete Your <span className="gradient-text">Enrollment</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Secure manual payment processing for Pakistan
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Course Summary */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card data-testid="course-summary">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <img
                      src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=120"
                      alt={courseDetails?.title}
                      className="w-20 h-12 rounded object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{courseDetails?.title}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline">{courseDetails?.level}</Badge>
                        <span className="text-sm text-muted-foreground">
                          {courseDetails?.duration}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold">What you'll get:</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-green-500" />
                        Lifetime access to course content
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-green-500" />
                        Hands-on labs and exercises
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-green-500" />
                        Certificate of completion
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-green-500" />
                        Expert instructor support
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-green-500" />
                        Access to private community
                      </li>
                    </ul>
                  </div>

                  <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded-lg">
                    <div className="flex items-center gap-2 text-sm text-green-700 dark:text-green-300">
                      <Shield className="h-4 w-4" />
                      Manual verification ensures payment security
                    </div>
                  </div>

                  {/* Payment Process */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">Payment Process:</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-blue-500" />
                        Submit your payment details securely
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-blue-500" />
                        Our team verifies payment within 24 hours
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-blue-500" />
                        You receive course access via email
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Payment Form */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <CheckoutForm courseDetails={courseDetails} />
            </motion.div>
          </div>

          {/* Security & Trust */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-12 text-center"
          >
            <div className="bg-muted/30 rounded-lg p-6">
              <h3 className="font-semibold mb-4">Secure & Pakistan-Friendly Payment</h3>
              <div className="flex justify-center items-center space-x-8 text-muted-foreground flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <CreditCard className="h-6 w-6" />
                  <span className="text-sm">Visa & Mastercard</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="h-5 w-5" />
                  <span className="text-sm">Secure Collection</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  <span className="text-sm">Manual Verification</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}