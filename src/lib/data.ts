// Content for the NS Travel & Tourism site.
// SAMPLE DATA: models, rates, tours and terms are placeholders until NS supplies its price list.

export const site = {
  name: "NS Travel & Tourism",
  parent: "NS Holdings",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nstravel.lk",
  // Digits only, international format, e.g. 94771234567. SAMPLE until the real line is confirmed.
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "94775550123",
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY ?? "077 555 0123",
  hours: "Open daily, 7am to 9pm",
  baseDistrict: "Gampaha",
};

export type Mode = "self" | "driver" | "both";
export type Icon = "bike" | "tuk" | "car" | "suv" | "van" | "bus" | "lux";

export type Category = {
  slug: string;
  name: string;
  title: string; // SEO title fragment
  blurb: string;
};

export const categories: Category[] = [
  { slug: "bikes", name: "Bikes", title: "Bike and scooter rental in Sri Lanka", blurb: "Scooters and motorbikes for town runs and coastal rides, with helmets included." },
  { slug: "tuk-tuks", name: "Tuk-tuks", title: "Three-wheeler (tuk-tuk) rental in Sri Lanka", blurb: "Drive a tuk-tuk yourself or hire one with a driver. Handling lesson before you leave." },
  { slug: "cars", name: "Cars", title: "Car rental in Sri Lanka, self-drive or with driver", blurb: "Budget Japanese hatchbacks and hybrid sedans for city and long-distance trips." },
  { slug: "suvs", name: "SUVs", title: "SUV and jeep rental in Sri Lanka", blurb: "Higher ground clearance for hill country, safaris and family trips." },
  { slug: "vans-buses", name: "Vans & buses", title: "Van and bus hire in Sri Lanka with driver", blurb: "KDH vans and Coaster buses for groups, pilgrimages, schools and events." },
  { slug: "wedding", name: "Wedding", title: "Wedding car hire in Sri Lanka", blurb: "Luxury and vintage cars, decorated, with a uniformed chauffeur." },
];

export type Vehicle = {
  slug: string;
  name: string;
  category: string; // Category.slug
  seats: string;
  gearbox: "Auto" | "Manual";
  fuel: "Petrol" | "Diesel" | "Hybrid" | "Electric";
  rate: number; // LKR per day, 100 km included
  mode: Mode;
  icon: Icon;
};

export const fleet: Vehicle[] = [
  { slug: "honda-dio", name: "Honda Dio scooter", category: "bikes", seats: "1–2", gearbox: "Auto", fuel: "Petrol", rate: 2500, mode: "self", icon: "bike" },
  { slug: "bajaj-pulsar-150", name: "Bajaj Pulsar 150", category: "bikes", seats: "1–2", gearbox: "Manual", fuel: "Petrol", rate: 3500, mode: "self", icon: "bike" },
  { slug: "bajaj-re", name: "Bajaj RE three-wheeler", category: "tuk-tuks", seats: "3", gearbox: "Manual", fuel: "Petrol", rate: 4500, mode: "both", icon: "tuk" },
  { slug: "suzuki-wagon-r", name: "Suzuki Wagon R", category: "cars", seats: "4", gearbox: "Auto", fuel: "Hybrid", rate: 7500, mode: "both", icon: "car" },
  { slug: "toyota-vitz", name: "Toyota Vitz", category: "cars", seats: "4", gearbox: "Auto", fuel: "Petrol", rate: 8500, mode: "both", icon: "car" },
  { slug: "toyota-axio", name: "Toyota Axio", category: "cars", seats: "4", gearbox: "Auto", fuel: "Hybrid", rate: 10000, mode: "both", icon: "car" },
  { slug: "toyota-prius", name: "Toyota Prius", category: "cars", seats: "4", gearbox: "Auto", fuel: "Hybrid", rate: 12000, mode: "both", icon: "car" },
  { slug: "honda-vezel", name: "Honda Vezel", category: "suvs", seats: "5", gearbox: "Auto", fuel: "Hybrid", rate: 14000, mode: "both", icon: "suv" },
  { slug: "toyota-prado", name: "Toyota Land Cruiser Prado", category: "suvs", seats: "7", gearbox: "Auto", fuel: "Diesel", rate: 35000, mode: "driver", icon: "suv" },
  { slug: "toyota-kdh", name: "Toyota KDH van", category: "vans-buses", seats: "14", gearbox: "Manual", fuel: "Diesel", rate: 18000, mode: "driver", icon: "van" },
  { slug: "toyota-coaster", name: "Toyota Coaster bus", category: "vans-buses", seats: "29", gearbox: "Manual", fuel: "Diesel", rate: 35000, mode: "driver", icon: "bus" },
  { slug: "mercedes-e-class", name: "Mercedes-Benz E-Class", category: "wedding", seats: "4", gearbox: "Auto", fuel: "Petrol", rate: 45000, mode: "driver", icon: "lux" },
];

/** Daily driver allowance added when a self-drive-capable vehicle is booked with a driver. */
export const DRIVER_DAY_RATE = 3500;

export type Tour = {
  slug: string;
  title: string;
  duration: string;
  stops: string[];
  price: string;
  unit: string;
  summary: string;
  featured?: boolean;
};

export const tours: Tour[] = [
  { slug: "vietnam-year-end-group-trip", title: "Year-end group trip to Vietnam", duration: "7 days · late December", stops: ["Hanoi", "Ha Long Bay", "Ninh Binh", "Ho Chi Minh City"], price: "LKR 389,000", unit: "per person, flights and hotels", summary: "A guided group holiday to close the year: Hanoi's old quarter, an overnight cruise on Ha Long Bay, the limestone rivers of Ninh Binh and two nights in Ho Chi Minh City.", featured: true },
  { slug: "cultural-triangle-5-days", title: "Cultural Triangle in 5 days", duration: "5 days · private car and driver", stops: ["Dambulla", "Sigiriya", "Polonnaruwa", "Kandy"], price: "LKR 98,000", unit: "for two, vehicle and driver", summary: "Cave temples, the Sigiriya rock fortress, the ruins of Polonnaruwa and the Temple of the Tooth, at your own pace." },
  { slug: "hill-country-4-days", title: "Hill country by road and rail", duration: "4 days · private car and driver", stops: ["Kandy", "Nuwara Eliya", "Ella", "Ella train"], price: "LKR 76,000", unit: "for two, vehicle and driver", summary: "Tea estates, waterfalls and the Kandy to Ella train, with your driver meeting you at the far station." },
  { slug: "south-coast-yala-4-days", title: "South coast and Yala safari", duration: "4 days · private car and driver", stops: ["Bentota", "Galle", "Mirissa", "Yala"], price: "LKR 84,000", unit: "for two, vehicle and driver", summary: "Beaches, Galle Fort and a jeep safari in Yala National Park." },
];

export const districts = ["Gampaha", "Colombo", "Kalutara", "Kandy", "Galle", "Ratnapura", "Kegalle", "Kurunegala", "Matara", "Badulla", "Anuradhapura", "Puttalam"];
export const districtSlug = (d: string) => d.toLowerCase().replace(/\s+/g, "-");

export const faqs: { q: string; a: string }[] = [
  { q: "What do I need to rent a self-drive vehicle in Sri Lanka?", a: "A Sri Lankan NIC or a passport, a valid licence for the vehicle class, and a refundable deposit. Foreign visitors need an International Driving Permit endorsed by the AA of Ceylon, or a temporary recognition permit from the Department of Motor Traffic." },
  { q: "How much does it cost to rent a car in Sri Lanka per day?", a: "A compact car such as a Suzuki Wagon R starts at about LKR 7,500 a day self-drive, a sedan such as a Toyota Axio at about LKR 10,000, and a 14-seat van with driver at about LKR 18,000 plus fuel." },
  { q: "Do you deliver the vehicle to the airport or my hotel?", a: "Yes. Delivery within Gampaha and Colombo districts is free for hires of three days or more; other areas are charged by distance." },
  { q: "Can I rent a three-wheeler or a bike as a tourist?", a: "Yes, with the right licence class on your permit. Tuk-tuk hires include a short handling lesson before you leave." },
  { q: "Can I list my own vehicle with NS?", a: "Yes. Register it on the List your vehicle page. We inspect it and check its revenue licence, insurance and emission test, then list it and pay you after every completed hire." },
  { q: "How do I become a Driver Connect driver?", a: "Apply on the Driver Connect page with your licence classes and district. After a licence check, police report and a short road test, you get trips on the days you choose and earn per trip." },
];

export const lkr = (n: number) => "LKR " + n.toLocaleString("en-US");
export const categoryName = (slug: string) => categories.find((c) => c.slug === slug)?.name ?? slug;
