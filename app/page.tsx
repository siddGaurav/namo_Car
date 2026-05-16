import { Menu, Search, MapPin, Car, Plane, Building2, Truck } from "lucide-react";
import Navbar from "./components/navbar/page";

const cars = [
  {
    name: "Jeep Renegade",
    year: "2017",
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Hyundai IONIQ",
    year: "2019",
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Audi A1",
    year: "2015",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "BMW Sedan",
    year: "2020",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function HomePage() {
  return (<>
  <Navbar/>
  
  </>)
}
