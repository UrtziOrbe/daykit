export default function Sidebar() {


    return (
        <aside className="sidebar">
            <h2>DayKit</h2>
            <nav  aria-label="Dashboard navigation">
                <ul id="nav-menu" className="sidebar-links">
                    <li><a className="sidebar-link" >Overview</a></li>
                    <li><a aria-current="page" className="sidebar-link sidebar-link--active" >Inventory</a></li>
                    <li><a className="sidebar-link">Reservations</a></li>
                    <li><a className="sidebar-link">Calendar</a></li>
                    <li><a className="sidebar-link">Pickups & returns</a></li>
                </ul>
            </nav>
        </aside>
    )
}