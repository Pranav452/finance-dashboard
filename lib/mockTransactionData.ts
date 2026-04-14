export interface Transaction {
  date: string;
  retailerId: string;
  retailer: string;
  region: string;
  state: string;
  city: string;
  method: string;
  product: string;
  price: number;
  sold: number;
  revenue: number;
  profit: number;
  profitPct: number;
}

export const transactionData: Transaction[] = [
  { date: "01/01/2021", retailerId: "1128299", retailer: "Foot Locker", region: "West", state: "Wyoming", city: "Cheyenne", method: "In-store", product: "Men's Street Footwear", price: 30.0, sold: 450, revenue: 13500, profit: 2700, profitPct: 20.0 },
  { date: "01/01/2021", retailerId: "1128299", retailer: "Sports Direct", region: "Southeast", state: "Georgia", city: "Atlanta", method: "Online", product: "Women's Athletic Footwear", price: 47.0, sold: 73, revenue: 3431, profit: 858, profitPct: 25.0 },
  { date: "01/01/2021", retailerId: "1128299", retailer: "Walmart", region: "Southeast", state: "Florida", city: "Orlando", method: "Online", product: "Women's Street Footwear", price: 53.0, sold: 147, revenue: 7791, profit: 1558, profitPct: 20.0 },
  { date: "01/01/2021", retailerId: "1185732", retailer: "Foot Locker", region: "Northeast", state: "Iowa", city: "Des Moines", method: "In-store", product: "Men's Athletic Footwear", price: 40.0, sold: 225, revenue: 9000, profit: 1350, profitPct: 15.0 },
  { date: "01/01/2021", retailerId: "1185732", retailer: "Foot Locker", region: "Southeast", state: "South Carolina", city: "Charleston", method: "Online", product: "Men's Apparel", price: 55.0, sold: 700, revenue: 38500, profit: 6545, profitPct: 17.0 },
  { date: "01/01/2021", retailerId: "1185732", retailer: "Kohl's", region: "Northeast", state: "New Jersey", city: "Newark", method: "In-store", product: "Men's Athletic Footwear", price: 50.0, sold: 250, revenue: 12500, profit: 2500, profitPct: 20.0 },
  { date: "01/01/2021", retailerId: "1185732", retailer: "Sports Direct", region: "Northeast", state: "North Dakota", city: "Fargo", method: "In-store", product: "Women's Apparel", price: 55.0, sold: 250, revenue: 13750, profit: 3438, profitPct: 25.0 },
  { date: "01/01/2021", retailerId: "1185732", retailer: "West Gear", region: "Northeast", state: "Wisconsin", city: "Milwaukee", method: "In-store", product: "Women's Athletic Footwear", price: 40.0, sold: 175, revenue: 7000, profit: 1470, profitPct: 21.0 },
  { date: "02/01/2021", retailerId: "1185732", retailer: "West Gear", region: "Northeast", state: "Indiana", city: "Indianapolis", method: "Online", product: "Women's Athletic Footwear", price: 29.0, sold: 46, revenue: 1334, profit: 253, profitPct: 19.0 },
  { date: "03/01/2021", retailerId: "1128299", retailer: "Sports Direct", region: "Southeast", state: "Georgia", city: "Atlanta", method: "Online", product: "Women's Athletic Footwear", price: 50.0, sold: 250, revenue: 12500, profit: 2000, profitPct: 16.0 },
  { date: "03/01/2021", retailerId: "1128299", retailer: "West Gear", region: "South", state: "Louisiana", city: "New Orleans", method: "Online", product: "Women's Athletic Footwear", price: 74.0, sold: 128, revenue: 9472, profit: 2273, profitPct: 24.0 },
  { date: "03/01/2021", retailerId: "1185732", retailer: "Amazon", region: "Northeast", state: "New Hampshire", city: "Manchester", method: "Outlet", product: "Women's Athletic Footwear", price: 37.0, sold: 104, revenue: 3848, profit: 847, profitPct: 22.0 },
  { date: "03/01/2021", retailerId: "1185732", retailer: "Foot Locker", region: "Northeast", state: "Connecticut", city: "Hartford", method: "In-store", product: "Men's Street Footwear", price: 35.0, sold: 425, revenue: 14875, profit: 2826, profitPct: 19.0 },
  { date: "03/01/2021", retailerId: "1185732", retailer: "Foot Locker", region: "Northeast", state: "Nebraska", city: "Omaha", method: "Outlet", product: "Men's Street Footwear", price: 35.0, sold: 475, revenue: 16625, profit: 3491, profitPct: 21.0 },
  { date: "03/01/2021", retailerId: "1185732", retailer: "West Gear", region: "Northeast", state: "Maryland", city: "Baltimore", method: "Online", product: "Women's Street Footwear", price: 24.0, sold: 33, revenue: 792, profit: 166, profitPct: 21.0 },
  { date: "03/01/2021", retailerId: "1185732", retailer: "West Gear", region: "West", state: "Utah", city: "Salt Lake City", method: "Outlet", product: "Women's Athletic Footwear", price: 14.0, sold: 124, revenue: 1736, profit: 260, profitPct: 15.0 },
  { date: "03/01/2021", retailerId: "1197831", retailer: "West Gear", region: "West", state: "Idaho", city: "Boise", method: "Online", product: "Men's Apparel", price: 50.0, sold: 400, revenue: 20000, profit: 4800, profitPct: 24.0 },
  { date: "04/01/2021", retailerId: "1185732", retailer: "Foot Locker", region: "Southeast", state: "South Carolina", city: "Charleston", method: "Online", product: "Men's Apparel", price: 55.0, sold: 750, revenue: 41250, profit: 7425, profitPct: 18.0 },
  { date: "04/01/2021", retailerId: "1185732", retailer: "Kohl's", region: "West", state: "Wyoming", city: "Cheyenne", method: "In-store", product: "Women's Athletic Footwear", price: 35.0, sold: 400, revenue: 14000, profit: 3360, profitPct: 24.0 },
  { date: "04/01/2021", retailerId: "1197831", retailer: "Sports Direct", region: "South", state: "Texas", city: "Dallas", method: "Online", product: "Men's Athletic Footwear", price: 32.0, sold: 163, revenue: 5216, profit: 1200, profitPct: 23.0 },
];
