import { useState } from "react";
import sidebarOpenIcon from './assets/chevron_backward.svg';
import sidebarClosedIcon from './assets/chevron_forward.svg';
import "./Sidebar.css";

const Sidebar = ({ onSearch }) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleSearchInputChange = (event) => {
        onSearch(event.target.value);
    };

    return (
        <aside
            id="sidebar" 
            className={`sidebar ${isOpen ? "open" : "closed"}`}
            aria-label="Map controls"
        >
            <button
                id="sidebarButton"
                onClick={() => setIsOpen((open) => !open)}
                aria-expanded={isOpen}
                aria-controls="sidebar-menu"
                aria-label={isOpen ? "Close map controls" : "Open map controls"}
            >
                <img
                    src={isOpen ? sidebarOpenIcon : sidebarClosedIcon}
                    alt=""
                    aria-hidden="true"
                />
            </button>
            <div className="menu" id="sidebar-menu" hidden={!isOpen}>
                { /*
                <h2>Season</h2>
                <select>
                    <option>Spring</option>
                    <option>Summer</option>
                    <option>Fall</option>
                    <option>Winter</option>
                </select>
                */}
                <h2>Search</h2>
                <hr />
                <input 
                    aria-label="Search ingredients"
                    type="text" 
                    placeholder="Search Ingredient" 
                    onChange={handleSearchInputChange}
                />
                {/* 
                Additional sidebar content 
                <h3>Types</h3>
                */}
            </div>
        </aside>
    );
}

export default Sidebar;
