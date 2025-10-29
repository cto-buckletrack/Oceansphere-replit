import ServiceCard from "../ServiceCard";
import { Ship } from "lucide-react";

export default function ServiceCardExample() {
  return (
    <div className="p-8">
      <ServiceCard
        icon={Ship}
        title="NVOCC & Freight Forwarding"
        description="We operate as a Non-Vessel Operating Common Carrier (NVOCC) for both imports and exports, managing Liner Agency services for the transportation of goods by sea."
      />
    </div>
  );
}
