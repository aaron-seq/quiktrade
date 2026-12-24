// Made-up items for the test site.
export const conditions = {
  new: "New",
  open_box: "Open box",
  refurbished: "Refurbished",
  like_new: "Like new",
  good: "Good",
  fair: "Fair",
  for_parts: "Faulty or for parts",
} as const;

export type Condition = keyof typeof conditions;

export const groupOf = (condition: Condition) => (condition === "new" ? "new" : "used");

export const rupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

export type Item = {
  id: string;
  name: string;
  price: number;
  condition: Condition;
  warranty: string;
  fault?: string;
};

export const items: Item[] = [
  {
    id: "1",
    name: "Dell Latitude 5420, 16 GB",
    price: 58900,
    condition: "new",
    warranty: "Seller says: 12-month warranty from the maker",
  },
  {
    id: "2",
    name: "Dell Latitude 5420, 16 GB",
    price: 26500,
    condition: "refurbished",
    warranty: "Seller says: 3-month warranty from the shop",
  },
  {
    id: "3",
    name: "Dell Latitude 5420, 16 GB",
    price: 24000,
    condition: "good",
    warranty: "No warranty",
    fault: "Scratch on the lid",
  },
];
