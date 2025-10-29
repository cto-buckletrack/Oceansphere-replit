import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import EnquiryForm from "@/components/EnquiryForm";
import { Card, CardContent } from "@/components/ui/card";
import { Ship, Package, TruckIcon, FileCheck } from "lucide-react";

export default function Enquiry() {
  const benefits = [
    {
      icon: Ship,
      title: "Expert Handling",
      description: "Specialized team with 26+ years of ODC and project cargo experience",
    },
    {
      icon: Package,
      title: "Custom Solutions",
      description: "Tailored shipping plans designed for your unique requirements",
    },
    {
      icon: TruckIcon,
      title: "End-to-End Service",
      description: "Complete logistics from pickup to final destination delivery",
    },
    {
      icon: FileCheck,
      title: "Quick Response",
      description: "Detailed quotes within 24 hours of enquiry submission",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Request a Quote</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tell us about your shipping needs and our experts will provide you with a detailed, customized quote
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={index}>
                  <CardContent className="pt-6 text-center">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-bold text-foreground mb-2">{benefit.title}</h3>
                    <p className="text-muted-foreground text-sm">{benefit.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card>
            <CardContent className="p-8 md:p-12">
              <h2 className="text-2xl font-bold text-foreground mb-8">Shipment Details</h2>
              <EnquiryForm />
            </CardContent>
          </Card>

          <div className="mt-12 bg-primary/5 rounded-lg p-8 border border-primary/20">
            <h3 className="text-xl font-bold text-foreground mb-4">What Happens Next?</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mb-3">1</div>
                <h4 className="font-semibold text-foreground mb-2">Review</h4>
                <p className="text-sm text-muted-foreground">Our team reviews your requirements and cargo specifications</p>
              </div>
              <div>
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mb-3">2</div>
                <h4 className="font-semibold text-foreground mb-2">Quote Preparation</h4>
                <p className="text-sm text-muted-foreground">We prepare a detailed quote with route options and pricing</p>
              </div>
              <div>
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mb-3">3</div>
                <h4 className="font-semibold text-foreground mb-2">Follow-up</h4>
                <p className="text-sm text-muted-foreground">We contact you within 24 hours to discuss the best solution</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
