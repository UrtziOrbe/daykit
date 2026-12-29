import { describe, it, expect } from "vitest";

import {
    getInventoryStats,
    getInventorySummary,
    getStockByStatus,
    getTotalStock,
    filterInventory,
    sortInventory
} from "./inventory.utils";

import type {
    Product,
    ProductUnit,
    UnitStatus,
    InventoryStatsData,
    InventorySummary,
    CategoryFilter,
    StatusFilter,
    SortField,
    SortDirection
} from "../../types/product";

const units: ProductUnit[] = [
    { id: "u001", productId: "p001", status: "available" },
    { id: "u002", productId: "p001", status: "rented" },
    { id: "u003", productId: "p001", status: "maintenance" },
    { id: "u004", productId: "p002", status: "available" },
    { id: "u005", productId: "p002", status: "available" },
    { id: "u006", productId: "p003", status: "available" },
    { id: "u007", productId: "p003", status: "rented" },
];

const products: Product[] = [
    {
        id: "p001",
        name: "HD projector",
        description: "Portable HD projector",
        category: "technology",
        dailyPrice: 12,
        image: "",
    },
    {
        id: "p002",
        name: "Portable speaker",
        description: "Wireless speaker",
        category: "technology",
        dailyPrice: 6,
        image: "",
    },
    {
        id: "p003",
        name: "Camping tent",
        description: "Easy-to-assemble tent",
        category: "outdoor",
        dailyPrice: 9,
        image: "",
    },
];

const emptyStock: InventoryStatsData = {
    totalStock: 0,
    availableStock: 0,
    rentedStock: 0,
    maintenanceStock: 0,
};

const inventorySummary: InventorySummary[] = [
    {
        ...products[0],
        totalStock: 3,
        availableStock: 1,
        rentedStock: 1,
        maintenanceStock: 1,
    },
    {
        ...products[1],
        totalStock: 2,
        availableStock: 2,
        rentedStock: 0,
        maintenanceStock: 0,
    },
    {
        ...products[2],
        totalStock: 2,
        availableStock: 0,
        rentedStock: 2,
        maintenanceStock: 0,
    },
    {
        id: "p004",
        name: "Cordless drill",
        description: "Cordless drill for home repairs",
        category: "tools",
        dailyPrice: 5,
        image: "",
        totalStock: 2,
        availableStock: 0,
        rentedStock: 0,
        maintenanceStock: 2,
    },
    {
        id: "p005",
        name: "City bike",
        description: "Comfortable city bike",
        category: "mobility",
        dailyPrice: 10,
        image: "",
        ...emptyStock,
    },
];

type TotalStockTestCase = {
    description: string;
    units: ProductUnit[];
    productId: string;
    expected: number;
};

type StockByStatusTestCase = {
    units: ProductUnit[];
    productId: string;
    status: UnitStatus;
    expected: number;
};

type InventoryStatsTestCase = {
    description: string;
    units: ProductUnit[];
    expected: InventoryStatsData;
};

type InventorySummaryTestCase = {
    description: string;
    products: Product[];
    units: ProductUnit[];
    expected: InventorySummary[];
};

type InventoryFilterTestCase = {
    description: string;
    search: string;
    category: CategoryFilter;
    status: StatusFilter;
    expectedIds: string[];
};

type InventorySortTestCase = {
    field: SortField;
    direction: SortDirection;
    expectedIds: string[];
};

describe("getTotalStock", () => {
    it.each<TotalStockTestCase>([
        {
            description: "returns the total stock for a specific product",
            units,
            productId: "p001",
            expected: 3,
        },
        {
            description: "returns zero when no product IDs match",
            units,
            productId: "p999",
            expected: 0,
        },
        {
            description: "counts all units when every product ID matches",
            units: [
                { id: "u001", productId: "p001", status: "available" },
                { id: "u002", productId: "p001", status: "rented" },
                { id: "u003", productId: "p001", status: "maintenance" },
            ],
            productId: "p001",
            expected: 3,
        },
        {
            description: "returns zero for an empty array",
            units: [],
            productId: "p001",
            expected: 0,
        },
    ])("$description", ({ units, productId, expected }) => {
        const result = getTotalStock(units, productId);

        expect(result).toBe(expected);
    });
});

describe("getStockByStatus", () => {
    it.each<StockByStatusTestCase>([
        { units, productId: "p001", status: "available", expected: 1 },
        { units, productId: "p001", status: "rented", expected: 1 },
        { units, productId: "p001", status: "maintenance", expected: 1 },
        { units, productId: "p002", status: "available", expected: 2 },
        { units, productId: "p002", status: "rented", expected: 0 },
        { units, productId: "p999", status: "available", expected: 0 },
        { units: [], productId: "p001", status: "available", expected: 0 },
    ])("returns $expected units for $productId with status $status", ({
        units,
        productId,
        status,
        expected,
    }) => {
        const result = getStockByStatus(units, productId, status);

        expect(result).toBe(expected);
    });
});

describe("getInventoryStats", () => {
    it.each<InventoryStatsTestCase>([
        {
            description: "returns correct statistics for mixed statuses",
            units,
            expected: {
                totalStock: 7,
                availableStock: 4,
                rentedStock: 2,
                maintenanceStock: 1,
            },
        },
        {
            description: "returns zero statistics for an empty array",
            units: [],
            expected: emptyStock,
        },
        {
            description: "counts all units as available",
            units: [
                { id: "u001", productId: "p001", status: "available" },
                { id: "u002", productId: "p001", status: "available" },
                { id: "u003", productId: "p002", status: "available" },
            ],
            expected: {
                ...emptyStock,
                totalStock: 3,
                availableStock: 3,
            },
        },
        {
            description: "counts all units as rented",
            units: [
                { id: "u001", productId: "p001", status: "rented" },
                { id: "u002", productId: "p001", status: "rented" },
                { id: "u003", productId: "p002", status: "rented" },
            ],
            expected: {
                ...emptyStock,
                totalStock: 3,
                rentedStock: 3,
            },
        },
        {
            description: "counts all units as under maintenance",
            units: [
                { id: "u001", productId: "p001", status: "maintenance" },
                { id: "u002", productId: "p001", status: "maintenance" },
                { id: "u003", productId: "p002", status: "maintenance" },
            ],
            expected: {
                ...emptyStock,
                totalStock: 3,
                maintenanceStock: 3,
            },
        },
    ])("$description", ({ units, expected }) => {
        const result = getInventoryStats(units);

        expect(result).toEqual(expected);
    });
});

describe("getInventorySummary", () => {
    it.each<InventorySummaryTestCase>([
        {
            description: "returns the correct summary for multiple products",
            products,
            units,
            expected: [
                {
                    ...products[0],
                    totalStock: 3,
                    availableStock: 1,
                    rentedStock: 1,
                    maintenanceStock: 1,
                },
                {
                    ...products[1],
                    totalStock: 2,
                    availableStock: 2,
                    rentedStock: 0,
                    maintenanceStock: 0,
                },
                {
                    ...products[2],
                    totalStock: 2,
                    availableStock: 1,
                    rentedStock: 1,
                    maintenanceStock: 0,
                },
            ],
        },
        {
            description: "includes products without physical units",
            products,
            units: units.filter(unit => unit.productId !== "p003"),
            expected: [
                {
                    ...products[0],
                    totalStock: 3,
                    availableStock: 1,
                    rentedStock: 1,
                    maintenanceStock: 1,
                },
                {
                    ...products[1],
                    totalStock: 2,
                    availableStock: 2,
                    rentedStock: 0,
                    maintenanceStock: 0,
                },
                {
                    ...products[2],
                    ...emptyStock,
                },
            ],
        },
        {
            description: "returns an empty array when no products exist",
            products: [],
            units,
            expected: [],
        },
        {
            description: "returns zero stock when no physical units exist",
            products,
            units: [],
            expected: products.map(product => ({
                ...product,
                ...emptyStock,
            })),
        },
    ])("$description", ({ products, units, expected }) => {
        const result = getInventorySummary(products, units);

        expect(result).toEqual(expected);
    });

    it("returns a new array without mutating the inputs", () => {
        const originalProducts = structuredClone(products);
        const originalUnits = structuredClone(units);

        const result = getInventorySummary(products, units);

        expect(result).not.toBe(products);
        expect(products).toEqual(originalProducts);
        expect(units).toEqual(originalUnits);
    });
});


describe("filterInventory", () => {
    it("returns all products when no filters are applied", () => {
        const result = filterInventory(
            inventorySummary, "", "", ""
        );

        expect(result).toEqual(inventorySummary);
    });

    it.each<InventoryFilterTestCase>([
        {
            description: "matches a complete product name",
            search: "HD projector",
            category: "",
            status: "",
            expectedIds: ["p001"],
        },
        {
            description: "matches partial product names",
            search: "proj",
            category: "",
            status: "",
            expectedIds: ["p001"],
        },
        {
            description: "ignores uppercase letters",
            search: "PROJECTOR",
            category: "",
            status: "",
            expectedIds: ["p001"],
        },
        {
            description: "ignores leading and trailing spaces",
            search: "  speaker  ",
            category: "",
            status: "",
            expectedIds: ["p002"],
        },
        {
            description: "returns all products for whitespace-only searches",
            search: "   ",
            category: "",
            status: "",
            expectedIds: ["p001", "p002", "p003", "p004", "p005"],
        },
        {
            description: "returns multiple matching products",
            search: "or",
            category: "",
            status: "",
            expectedIds: ["p001", "p002", "p004"],
        },
        {
            description: "returns no products for unmatched searches",
            search: "xyz",
            category: "",
            status: "",
            expectedIds: [],
        },
        {
            description: "filters technology products",
            search: "",
            category: "technology",
            status: "",
            expectedIds: ["p001", "p002"],
        },
        {
            description: "filters outdoor products",
            search: "",
            category: "outdoor",
            status: "",
            expectedIds: ["p003"],
        },
        {
            description: "filters tools",
            search: "",
            category: "tools",
            status: "",
            expectedIds: ["p004"],
        },
        {
            description: "filters mobility products",
            search: "",
            category: "mobility",
            status: "",
            expectedIds: ["p005"],
        },
        {
            description: "returns products with available units",
            search: "",
            category: "",
            status: "available",
            expectedIds: ["p001", "p002"],
        },
        {
            description: "returns products with rented units",
            search: "",
            category: "",
            status: "rented",
            expectedIds: ["p001", "p003"],
        },
        {
            description: "returns products with units under maintenance",
            search: "",
            category: "",
            status: "maintenance",
            expectedIds: ["p001", "p004"],
        },
        {
            description: "returns products without available units",
            search: "",
            category: "",
            status: "unavailable",
            expectedIds: ["p003", "p004", "p005"],
        },
        {
            description: "combines search and category filters",
            search: "speaker",
            category: "technology",
            status: "",
            expectedIds: ["p002"],
        },
        {
            description: "combines category and status filters",
            search: "",
            category: "technology",
            status: "maintenance",
            expectedIds: ["p001"],
        },
        {
            description: "combines all filters",
            search: "tent",
            category: "outdoor",
            status: "rented",
            expectedIds: ["p003"],
        },
        {
            description: "ignores mixed uppercase and lowercase letters",
            search: "SpEaKeR",
            category: "",
            status: "",
            expectedIds: ["p002"],
        },
        {
            description: "returns an empty array for incompatible filters",
            search: "projector",
            category: "outdoor",
            status: "",
            expectedIds: [],
        },
        {
            description: "returns available technology products matching the search",
            search: "or",
            category: "technology",
            status: "available",
            expectedIds: ["p001", "p002"],
        },
    ])("$description", ({
        search,
        category,
        status,
        expectedIds,
    }) => {
        const result = filterInventory(
            inventorySummary,
            search,
            category,
            status
        );

        expect(result.map(product => product.id)).toEqual(expectedIds);
    });

    it("returns an empty array when the inventory is empty", () => {
        const result = filterInventory([], "projector", "", "");

        expect(result).toEqual([]);
    });

    it("does not mutate the original inventory", () => {
        const originalInventory = structuredClone(inventorySummary);

        filterInventory(
            inventorySummary,
            "projector",
            "technology",
            "available"
        );

        expect(inventorySummary).toEqual(originalInventory);
    });
})

describe("sortInventory", () => {
    it.each<InventorySortTestCase>([
        {
            field: "name",
            direction: "asc",
            expectedIds: ["p003", "p005", "p004", "p001", "p002"],
        },
        {
            field: "name",
            direction: "desc",
            expectedIds: ["p002", "p001", "p004", "p005", "p003"],
        },
        {
            field: "dailyPrice",
            direction: "asc",
            expectedIds: ["p004", "p002", "p003", "p005", "p001"],
        },
        {
            field: "dailyPrice",
            direction: "desc",
            expectedIds: ["p001", "p005", "p003", "p002", "p004"],
        },
        {
            field: "totalStock",
            direction: "asc",
            expectedIds: ["p005", "p002", "p003", "p004", "p001"],
        },
        {
            field: "totalStock",
            direction: "desc",
            expectedIds: ["p001", "p002", "p003", "p004", "p005"],
        },
        {
            field: "availableStock",
            direction: "asc",
            expectedIds: ["p003", "p004", "p005", "p001", "p002"],
        },
        {
            field: "availableStock",
            direction: "desc",
            expectedIds: ["p002", "p001", "p003", "p004", "p005"],
        },
    ])("sorts products by $field in $direction order", ({
        field,
        direction,
        expectedIds,
    }) => {
        const result = sortInventory(
            inventorySummary,
            field,
            direction
        );

        expect(result.map(product => product.id)).toEqual(expectedIds);
    });

    it("returns an empty array when inventory is empty", () => {
        const result = sortInventory([], "name", "asc");

        expect(result).toEqual([]);
    });

    it("returns a new array without mutating the inventory", () => {
        const originalInventory = structuredClone(inventorySummary);

        const result = sortInventory(
            inventorySummary,
            "dailyPrice",
            "asc"
        );

        expect(result).not.toBe(inventorySummary);
        expect(inventorySummary).toEqual(originalInventory);
    });
});