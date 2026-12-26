import type { InventorySummary } from "../../types/product";
import "./InventoryCard.css";

type InventoryCardProps = {
  product: InventorySummary;
};

export default function InventoryCard({
  product,
}: InventoryCardProps) {
  return (
    <article className="inventory-card">
      <header className="inventory-card__header">
        <div>
          <h3 className="inventory-card__name">
            {product.name}
          </h3>
          <p className="inventory-card__category">
            {product.category}
          </p>
        </div>

        <span className="inventory-card__price">
          €{product.dailyPrice}/day
        </span>
      </header>

      <hr className="inventory-card__divider" />

      <dl className="inventory-card__stats">
        <div>
          <dt>Total</dt>
          <dd>{product.totalStock}</dd>
        </div>

        <div>
          <dt>Available</dt>
          <dd className="inventory-card__value--available">{product.availableStock}</dd>
        </div>

        <div>
          <dt>Rented</dt>
          <dd className="inventory-card__value--rented">{product.rentedStock}</dd>
        </div>

        <div>
          <dt>Maintenance</dt>
          <dd className="inventory-card__value--maintenance">{product.maintenanceStock}</dd>
        </div>
      </dl>
    </article>
  );
}