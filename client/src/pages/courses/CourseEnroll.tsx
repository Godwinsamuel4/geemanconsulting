
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ArrowLeft, 
  CreditCard, 
  Shield, 
  Lock,
  CheckCircle
} from "lucide-react";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

// Mock course data - in real app this would come from API
const courseData = {
  1: {
    title: "Digital Marketing Fundamentals",
    price: 299,
    originalPrice: 399,
    duration: "8 weeks",
    level: "Beginner",
    instructor: "Sarah Johnson"
  },
  2: {
    title: "Data Science & Analytics",
    price: 499,
    originalPrice: 699,
    duration: "12 weeks",
    level: "Intermediate",
    instructor: "Dr. Michael Chen"
  }
};

export default function CourseEnroll() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'paypal'>('stripe');
  const [formData, setFormData] = useState({
    email: '',
    fullName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    billingAddress: ''
  });

  // Get course ID from URL (in real app, use useParams)
  const courseId = 1; // Mock for now
  const course = courseData[courseId as keyof typeof courseData];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleStripePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Mock payment processing
    setTimeout(() => {
      setIsProcessing(false);
      toast({
        title: "Payment Successful!",
        description: "You have been enrolled in the course. Redirecting to course page...",
      });
      setTimeout(() => {
        navigate(`/courses/${courseId}`);
      }, 2000);
    }, 3000);
  };

  const handlePayPalPayment = () => {
    setIsProcessing(true);
    
    // Mock PayPal integration
    setTimeout(() => {
      setIsProcessing(false);
      toast({
        title: "Payment Successful!",
        description: "You have been enrolled via PayPal. Redirecting to course page...",
      });
      setTimeout(() => {
        navigate(`/courses/${courseId}`);
      }, 2000);
    }, 2000);
  };

  if (!course) {
    return <div>Course not found</div>;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <Header />

      <main className="pt-20">
        <section className="py-12 bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 mb-8">
              <Button
                variant="ghost"
                onClick={() => navigate(`/courses/${courseId}`)}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Course
              </Button>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Course Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>Course Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <h3 className="text-xl font-semibold mb-4">{course.title}</h3>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between">
                      <span>Instructor:</span>
                      <span>{course.instructor}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Duration:</span>
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Level:</span>
                      <Badge>{course.level}</Badge>
                    </div>
                  </div>
                  
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-lg">Course Price:</span>
                      <div className="text-right">
                        <span className="text-2xl font-bold text-accent">${course.price}</span>
                        <span className="text-sm text-muted-foreground line-through ml-2">
                          ${course.originalPrice}
                        </span>
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                      Save ${course.originalPrice - course.price}
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Payment Form */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lock className="h-5 w-5" />
                    Secure Payment
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs value={paymentMethod} onValueChange={(value) => setPaymentMethod(value as 'stripe' | 'paypal')}>
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="stripe">Credit Card</TabsTrigger>
                      <TabsTrigger value="paypal">PayPal</TabsTrigger>
                    </TabsList>

                    <TabsContent value="stripe">
                      <form onSubmit={handleStripePayment} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="fullName">Full Name</Label>
                            <Input
                              id="fullName"
                              name="fullName"
                              value={formData.fullName}
                              onChange={handleInputChange}
                              required
                            />
                          </div>
                          <div>
                            <Label htmlFor="email">Email</Label>
                            <Input
                              id="email"
                              name="email"
                              type="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <Label htmlFor="cardNumber">Card Number</Label>
                          <Input
                            id="cardNumber"
                            name="cardNumber"
                            placeholder="1234 5678 9012 3456"
                            value={formData.cardNumber}
                            onChange={handleInputChange}
                            required
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="expiryDate">Expiry Date</Label>
                            <Input
                              id="expiryDate"
                              name="expiryDate"
                              placeholder="MM/YY"
                              value={formData.expiryDate}
                              onChange={handleInputChange}
                              required
                            />
                          </div>
                          <div>
                            <Label htmlFor="cvv">CVV</Label>
                            <Input
                              id="cvv"
                              name="cvv"
                              placeholder="123"
                              value={formData.cvv}
                              onChange={handleInputChange}
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <Label htmlFor="billingAddress">Billing Address</Label>
                          <Input
                            id="billingAddress"
                            name="billingAddress"
                            value={formData.billingAddress}
                            onChange={handleInputChange}
                            required
                          />
                        </div>

                        <Button 
                          type="submit" 
                          className="w-full" 
                          disabled={isProcessing}
                        >
                          {isProcessing ? (
                            "Processing..."
                          ) : (
                            <>
                              <CreditCard className="mr-2 h-4 w-4" />
                              Pay ${course.price} with Card
                            </>
                          )}
                        </Button>
                      </form>
                    </TabsContent>

                    <TabsContent value="paypal">
                      <div className="text-center py-8">
                        <div className="mb-6">
                          <div className="text-lg font-semibold mb-2">Pay with PayPal</div>
                          <p className="text-muted-foreground">
                            You'll be redirected to PayPal to complete your payment
                          </p>
                        </div>
                        
                        <Button 
                          onClick={handlePayPalPayment}
                          className="w-full bg-blue-600 hover:bg-blue-700"
                          disabled={isProcessing}
                        >
                          {isProcessing ? "Processing..." : `Pay $${course.price} with PayPal`}
                        </Button>
                      </div>
                    </TabsContent>
                  </Tabs>

                  <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                    <Shield className="h-4 w-4" />
                    <span>Your payment information is secure and encrypted</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
