import BlogCard from "../BlogCard";
import containerImage from "@assets/generated_images/Container_terminal_operations_6a4587ba.png";

export default function BlogCardExample() {
  return (
    <div className="p-8 max-w-md">
      <BlogCard
        imageSrc={containerImage}
        category="Industry Insights"
        title="Understanding NVOCC Operations in Global Trade"
        excerpt="Learn how Non-Vessel Operating Common Carriers streamline international shipping and provide flexible solutions for businesses of all sizes."
        date="Oct 20, 2025"
        slug="understanding-nvocc-operations"
      />
    </div>
  );
}
