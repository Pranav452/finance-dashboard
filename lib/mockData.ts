import type { KPIData } from "@/types/dashboard";

export const kpiData: KPIData[] = [
  {
    title: "Revenue",
    value: "$136.2K",
    yoy: "+23.1%",
    isPositive: true,
    year: 2021,
    progress: 80,
    target: 85,
  },
  {
    title: "Profit",
    value: "$27.3K",
    yoy: "+34.9%",
    isPositive: true,
    year: 2021,
    progress: 65,
    target: 70,
  },
  {
    title: "Unit Sold",
    value: "3.4K",
    yoy: "+20.1%",
    isPositive: true,
    year: 2021,
    progress: 85,
    target: 80,
  },
  {
    title: "Invoices",
    value: "10.0",
    yoy: "0.0%",
    isPositive: false,
    year: 2021,
    progress: 30,
    target: 30,
  },
];

export const revenueTrendData = [
  { month: "Jan", value: 23.8, type: "CY" },
  { month: "Jan", value: 30, type: "PY" },
  { month: "Feb", value: 217.3, type: "CY" },
  { month: "Feb", value: 180, type: "PY" },
  { month: "Mar", value: 216.7, type: "CY" },
  { month: "Mar", value: 220, type: "PY" },
  { month: "Apr", value: 136.2, type: "CY" },
  { month: "Apr", value: 110, type: "PY" },
  { month: "May", value: 191.2, type: "CY" },
  { month: "May", value: 80, type: "PY" },
  { month: "Jun", value: 223.1, type: "CY" },
  { month: "Jun", value: 140, type: "PY" },
];

export const retailerData = [
  { retailer: "Walmart", value: 85.7 },
  { retailer: "Sports Direct", value: 50.5 },
  { retailer: "Amazon", value: 0 },
  { retailer: "Foot Locker", value: -10 },
];

export const salesMethodData = [
  { type: "Outlet", value: 2.9 },
  { type: "Online", value: 133.3 },
];

export const retailerTrendData = [
  { month: "Jan", retailer: "Walmart", value: 78.1 },
  { month: "Feb", retailer: "Walmart", value: 82.5 },
  { month: "Mar", retailer: "Walmart", value: 80.4 },
  { month: "Apr", retailer: "Walmart", value: 85.7 },
  { month: "May", retailer: "Walmart", value: 83.2 },
  { month: "Jun", retailer: "Walmart", value: 88.1 },
  { month: "Jan", retailer: "Sports Direct", value: 40.2 },
  { month: "Feb", retailer: "Sports Direct", value: 42.9 },
  { month: "Mar", retailer: "Sports Direct", value: 44.4 },
  { month: "Apr", retailer: "Sports Direct", value: 50.5 },
  { month: "May", retailer: "Sports Direct", value: 48.8 },
  { month: "Jun", retailer: "Sports Direct", value: 52.3 },
  { month: "Jan", retailer: "Amazon", value: 1.8 },
  { month: "Feb", retailer: "Amazon", value: 1.5 },
  { month: "Mar", retailer: "Amazon", value: 0.9 },
  { month: "Apr", retailer: "Amazon", value: 0.0 },
  { month: "May", retailer: "Amazon", value: 0.3 },
  { month: "Jun", retailer: "Amazon", value: 0.7 },
  { month: "Jan", retailer: "Foot Locker", value: -3.2 },
  { month: "Feb", retailer: "Foot Locker", value: -6.1 },
  { month: "Mar", retailer: "Foot Locker", value: -7.8 },
  { month: "Apr", retailer: "Foot Locker", value: -10.0 },
  { month: "May", retailer: "Foot Locker", value: -8.4 },
  { month: "Jun", retailer: "Foot Locker", value: -6.5 },
];

export const stateRankingData = [
  { state: "New York", value: 283.9, py: 300, yoy: "-8.3%", isPos: false },
  { state: "Florida", value: 204.2, py: 200, yoy: "+0.3%", isPos: true },
  { state: "California", value: 157.2, py: 145, yoy: "+7.6%", isPos: true },
  { state: "Texas", value: 136.2, py: 110, yoy: "+23.1%", isPos: true },
  { state: "Colorado", value: 115.9, py: 30, yoy: "+266.6%", isPos: true },
  { state: "Louisiana", value: 110.1, py: 130, yoy: "-19.5%", isPos: false },
  { state: "Georgia", value: 84.6, py: 71.2, yoy: "+18.8%", isPos: true },
  { state: "Nevada", value: 79.7, py: 44.8, yoy: "+77.9%", isPos: true },
  { state: "Kansas", value: 73.1, py: 68.4, yoy: "+6.9%", isPos: true },
  { state: "Oregon", value: 69.5, py: 63.8, yoy: "+8.9%", isPos: true },
];

export const cityRankingData = [
  { city: "New York", value: 122.4, py: 118.1 },
  { city: "Los Angeles", value: 101.7, py: 94.3 },
  { city: "Chicago", value: 96.5, py: 91.9 },
  { city: "Houston", value: 88.2, py: 75.0 },
  { city: "Phoenix", value: 79.8, py: 68.4 },
  { city: "Philadelphia", value: 74.6, py: 71.1 },
  { city: "San Antonio", value: 69.3, py: 63.2 },
  { city: "San Diego", value: 66.9, py: 61.7 },
  { city: "Dallas", value: 64.1, py: 55.8 },
  { city: "San Jose", value: 61.2, py: 57.9 },
];
