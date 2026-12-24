import type { ProductUnit } from "../types/product";

export const productUnits: ProductUnit[] = [
  // HD projector
  { id: "u001", productId: "p001", status: "available" },
  { id: "u002", productId: "p001", status: "rented" },
  { id: "u003", productId: "p001", status: "maintenance" },

  // Portable speaker
  { id: "u004", productId: "p002", status: "available" },
  { id: "u005", productId: "p002", status: "available" },
  { id: "u006", productId: "p002", status: "available" },
  { id: "u007", productId: "p002", status: "rented" },
  { id: "u008", productId: "p002", status: "rented" },

  // Camping tent
  { id: "u009", productId: "p003", status: "available" },
  { id: "u010", productId: "p003", status: "available" },
  { id: "u011", productId: "p003", status: "available" },
  { id: "u012", productId: "p003", status: "rented" },

  // Cordless drill
  { id: "u013", productId: "p004", status: "available" },
  { id: "u014", productId: "p004", status: "available" },
  { id: "u015", productId: "p004", status: "available" },
  { id: "u016", productId: "p004", status: "available" },
  { id: "u017", productId: "p004", status: "rented" },
  { id: "u018", productId: "p004", status: "maintenance" },

  // City bike
  { id: "u019", productId: "p005", status: "rented" },
  { id: "u020", productId: "p005", status: "rented" },
];
