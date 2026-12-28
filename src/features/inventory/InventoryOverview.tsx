import type { InventorySummary, StatusFilter, CategoryFilter } from "../../types/product";
import { useState } from "react";
import InventoryCard from "./InventoryCard";
import "./InventoryOverview.css";
import { filterInventory } from "./inventory.utils";

type InventoryOverviewProps = {
    inventorySummary: InventorySummary[];
};

export default function InventoryOverview({
    inventorySummary,
}: InventoryOverviewProps) {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState<CategoryFilter>("");
    const [status, setStatus] = useState<StatusFilter>("");

    const inventoryFiltered = filterInventory(
        inventorySummary,
        search,
        category,
        status
    );

    const hasMatches = inventoryFiltered.length > 0;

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
                        Showing {inventoryFiltered.length} of{" "}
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
                        {inventoryFiltered.map(product => (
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
                                    <th scope="col">Product</th>
                                    <th scope="col">Category</th>
                                    <th scope="col">Price/day</th>
                                    <th scope="col">Total</th>
                                    <th scope="col">Available</th>
                                    <th scope="col">Rented</th>
                                    <th scope="col">Maintenance</th>
                                </tr>
                            </thead>

                            <tbody>
                                {inventoryFiltered.map(product => (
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