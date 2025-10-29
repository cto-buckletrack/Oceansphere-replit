import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Upload } from "lucide-react";

const enquirySchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(10, "Phone number required"),
  company: z.string().min(2, "Company name required"),
  designation: z.string().min(2, "Designation required"),
  pol: z.string().min(2, "Port of Loading required"),
  pod: z.string().min(2, "Port of Destination required"),
  equipmentType: z.string().min(1, "Equipment type required"),
  cargoType: z.enum(["IG", "OOG"], { required_error: "Please select cargo type" }),
  dimensions: z.string().optional(),
  cargoWeight: z.string().min(1, "Cargo weight required"),
});

type EnquiryFormData = z.infer<typeof enquirySchema>;

export default function EnquiryForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const { toast } = useToast();

  const form = useForm<EnquiryFormData>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      designation: "",
      pol: "",
      pod: "",
      equipmentType: "",
      cargoType: "IG",
      dimensions: "",
      cargoWeight: "",
    },
  });

  const cargoType = form.watch("cargoType");

  const onSubmit = async (data: EnquiryFormData) => {
    setIsSubmitting(true);
    console.log("Enquiry form submitted:", data, selectedFile);
    
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    toast({
      title: "Quote request submitted!",
      description: "Our team will contact you shortly with a detailed quote.",
    });
    
    form.reset();
    setSelectedFile(null);
    setIsSubmitting(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div>
          <h3 className="text-xl font-bold mb-4">Contact Information</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input {...field} data-testid="input-enquiry-name" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" {...field} data-testid="input-enquiry-email" />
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
                  <FormLabel>Phone</FormLabel>
                  <FormControl>
                    <Input {...field} data-testid="input-enquiry-phone" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="company"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Company</FormLabel>
                  <FormControl>
                    <Input {...field} data-testid="input-enquiry-company" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="designation"
              render={({ field }) => (
                <FormItem className="md:col-span-2">
                  <FormLabel>Designation</FormLabel>
                  <FormControl>
                    <Input {...field} data-testid="input-enquiry-designation" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4">Shipment Details</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="pol"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Port of Loading (POL)</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Mumbai, India" {...field} data-testid="input-pol" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="pod"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Port of Destination (POD)</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Singapore" {...field} data-testid="input-pod" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="equipmentType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Equipment Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="select-equipment">
                        <SelectValue placeholder="Select equipment" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="20ft-dry">20ft Dry Container</SelectItem>
                      <SelectItem value="40ft-dry">40ft Dry Container</SelectItem>
                      <SelectItem value="40ft-hc">40ft High Cube</SelectItem>
                      <SelectItem value="20ft-reefer">20ft Refrigerated</SelectItem>
                      <SelectItem value="40ft-reefer">40ft Refrigerated</SelectItem>
                      <SelectItem value="flat-rack">Flat Rack</SelectItem>
                      <SelectItem value="open-top">Open Top</SelectItem>
                      <SelectItem value="iso-tank">ISO Tank</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="cargoWeight"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Cargo Weight (MT)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 15.5" {...field} data-testid="input-weight" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="cargoType"
              render={({ field }) => (
                <FormItem className="md:col-span-2">
                  <FormLabel>Cargo Type</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex gap-6"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="IG" id="ig" data-testid="radio-ig" />
                        <Label htmlFor="ig">In Gauge (IG)</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="OOG" id="oog" data-testid="radio-oog" />
                        <Label htmlFor="oog">Out of Gauge (OOG)</Label>
                      </div>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {cargoType === "OOG" && (
              <FormField
                control={form.control}
                name="dimensions"
                render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel>Dimensions (L x W x H in meters)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 12.5 x 3.2 x 4.1" {...field} data-testid="input-dimensions" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            <div className="md:col-span-2">
              <Label>Attachments (Optional)</Label>
              <div className="mt-2">
                <label className="flex items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer hover-elevate" data-testid="button-file-upload">
                  <div className="flex flex-col items-center">
                    <Upload className="w-8 h-8 text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground">
                      {selectedFile ? selectedFile.name : "Click to upload specs or drawings"}
                    </p>
                  </div>
                  <input type="file" className="hidden" onChange={handleFileChange} accept=".pdf,.jpg,.png,.doc,.docx" />
                </label>
              </div>
            </div>
          </div>
        </div>

        <Button type="submit" size="lg" disabled={isSubmitting} data-testid="button-submit-enquiry">
          {isSubmitting ? "Submitting..." : "Request Detailed Quote"}
        </Button>
      </form>
    </Form>
  );
}
