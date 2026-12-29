import type {
    SortField,
    SortDirection,
} from "../../types/product";

import "./SortHeader.css";

type SortHeaderProps = {
    label: string;
    field: SortField;
    activeField: SortField;
    direction: SortDirection;
    onSort: (field: SortField) => void;
};

export default function SortHeader({
    label,
    field,
    activeField,
    direction,
    onSort,
}: SortHeaderProps) {
    const isActive = field === activeField;

    const ariaSort = isActive
        ? direction === "asc"
            ? "ascending"
            : "descending"
        : undefined;

    return (
        <th scope="col" aria-sort={ariaSort}>
            <button
                type="button"
                className="sort-header"
                onClick={() => onSort(field)}
            >
                {label}

                <svg
                    className="sort-header__icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    {isActive ? (
                        <path d="M5 15l7-7 7 7" />
                    ) : (
                        <>
                            <path d="M7 9l5-5 5 5" />
                            <path d="M7 15l5 5 5-5" />
                        </>
                    )}
                </svg>
            </button>
        </th>
    );
}