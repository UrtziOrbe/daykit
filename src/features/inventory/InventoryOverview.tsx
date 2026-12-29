import { useState } from "react";

import "./InventoryOverview.css";
import InventoryCard from "./InventoryCard";
import SortHeader from "./SortHeader";

import type { 
    InventorySummary,
    StatusFilter,
    CategoryFilter,
    SortField,
    SortDirection,
    InventorySort
} from "../../types/product";

import { filterInventory, sortInventory } from "./inventory.utils";



type InventoryOverviewProps = {
    inventorySummary: InventorySummary[];
};

export default function InventoryOverview({
    inventorySummary,
}: InventoryOverviewProps) {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState<CategoryFilter>("");
    const [status, setStatus] = useState<StatusFilter>("");
    const [sorting, setSorting] = useState<InventorySort>({
        field: "name",
        direction: "asc",
    });

    function handleSort(field: SortField) {
        setSorting(previous => ({
            field,
            direction:
                previous.field === field && previous.direction === "asc"
                    ? "desc"
                    : "asc",
        }));
    }

    function handleMobileSort(value: string) {
        const [field, direction] = value.split(":") as [
            SortField,
            SortDirection
        ];

        setSorting({ field, direction });
    }

    const inventoryFiltered = filterInventory(
        inventorySummary,
        search,
        category,
        status
    );

    const inventorySorted = sortInventory(
        inventoryFiltered,
        sorting.field,
        sorting.direction
    );

    const hasMatches = inventorySorted.length > 0;

    function clearFilters() {
        setSearch("");
        setCategory("");
        setStatus("");
    }

    return (
        <section className="inventory-overview">
            <header className="inventory-overview__header">
                <div className="inventory-overview__heading">
                    <h2 className="inventory-overview__title">
                        Products
                    </h2>

                    <p
                        className="inventory-overview__counter"
                        aria-live="polite"
                    >
                        Showing {inventorySorted.length} of{" "}
                        {inventorySummary.length} products
                    </p>
                </div>

                <div className="inventory-overview__filters">
                    <input
                        type="search"
                        aria-label="Search products"
                        className="inventory-overview__search"
                        placeholder="Search products..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />

                    <select
                        aria-label="Filter by category"
                        className="inventory-overview__category"
                        value={category}
                        onChange={e => setCategory(e.target.value as CategoryFilter)}
                    >
                        <option value="">All categories</option>
                        <option value="technology">Technology</option>
                        <option value="outdoor">Outdoor</option>
                        <option value="tools">Tools</option>
                        <option value="mobility">Mobility</option>
                    </select>

                    <select
                        aria-label="Filter by status"
                        className="inventory-overview__status"
                        value={status}
                        onChange={e => setStatus(e.target.value as StatusFilter)}
                    >
                        <option value="">All statuses</option>
                        <option value="available">Available</option>
                        <option value="rented">Rented</option>
                        <option value="maintenance">Maintenance</option>
                        <option value="unavailable">Unavailable</option>
                    </select>

                    <select
                        className="inventory-overview__sort"
                        aria-label="Sort products"
                        value={`${sorting.field}:${sorting.direction}`}
                        onChange={e => handleMobileSort(e.target.value)}
                    >
                        <option value="name:asc">Name: A–Z</option>
                        <option value="name:desc">Name: Z–A</option>
                        <option value="dailyPrice:asc">Price: Low to high</option>
                        <option value="dailyPrice:desc">Price: High to low</option>
                        <option value="totalStock:asc">Total: Low to high</option>
                        <option value="totalStock:desc">Total: High to low</option>
                        <option value="availableStock:asc">Available: Low to high</option>
                        <option value="availableStock:desc">Available: High to low</option>
                    </select>

                    <button
                        type="button"
                        className="inventory-overview__clear"
                        onClick={clearFilters}
                    >
                        Clear filters
                    </button>
                </div>
            </header>

            {inventorySummary.length === 0 ? (
                <p className="inventory-overview__empty">
                    Empty inventory
                </p>
            ) : !hasMatches ? (
                <p className="inventory-overview__empty">
                    No matches found
                </p>
            ) : (
                <>
                    <div className="inventory-overview__cards">
                        {inventorySorted.map(product => (
                            <InventoryCard
                                key={product.id}
                                product={product}
                            />
                        ))}
                    </div>

                    <div className="inventory-overview__table">
                        <table aria-label="Inventory overview">
                            <thead>
                                <tr>
                                    <SortHeader
                                        label="Product"
                                        field="name"
                                        activeField={sorting.field}
                                        direction={sorting.direction}
                                        onSort={handleSort}
                                    />

                                    <th scope="col">Category</th>

                                    <SortHeader
                                        label="Price/day"
                                        field="dailyPrice"
                                        activeField={sorting.field}
                                        direction={sorting.direction}
                                        onSort={handleSort}
                                    />

                                    <SortHeader
                                        label="Total"
                                        field="totalStock"
                                        activeField={sorting.field}
                                        direction={sorting.direction}
                                        onSort={handleSort}
                                    />

                                    <SortHeader
                                        label="Available"
                                        field="availableStock"
                                        activeField={sorting.field}
                                        direction={sorting.direction}
                                        onSort={handleSort}
                                    />

                                    <th scope="col">Rented</th>
                                    <th scope="col">Maintenance</th>
                                </tr>
                            </thead>
                            <tbody>
                                {inventorySorted.map(product => (
                                    <tr key={product.id}>
                                        <th scope="row">
                                            {product.name}
                                        </th>
                                        <td>{product.category}</td>
                                        <td>€{product.dailyPrice}</td>
                                        <td>{product.totalStock}</td>
                                        <td>{product.availableStock}</td>
                                        <td>{product.rentedStock}</td>
                                        <td>{product.maintenanceStock}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
        </section>
    );
}