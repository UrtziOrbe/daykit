import "./Sidebar.css";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="sidebar__brand">DayKit</h2>

      <nav className="sidebar__nav" aria-label="Dashboard navigation">
        <ul className="sidebar__links">
          <li>
            <span className="sidebar__link">Overview</span>
          </li>
          <li>
            <span
              className="sidebar__link sidebar__link--active"
              aria-current="page"
            >
              Inventory
            </span>
          </li>
          <li>
            <span className="sidebar__link">Reservations</span>
          </li>
          <li>
            <span className="sidebar__link">Calendar</span>
          </li>
          <li>
            <span className="sidebar__link">Pickups & returns</span>
          </li>
        </ul>
      </nav>
    </aside>
  );
}