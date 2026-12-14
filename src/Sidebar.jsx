import { useState } from "react";
import sidebarOpenIcon from './assets/chevron_backward.svg';
import sidebarClosedIcon from './assets/chevron_forward.svg';
import "./Sidebar.css";

const Sidebar = ({
    categories,
    visibleTypes,
    onSearch,
    onToggleCategory,
    onSetAllCategories,
}) => {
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
                className="sidebar-toggle"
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
                <h2>Search</h2>
                <input 
                    aria-label="Search ingredients"
                    type="text" 
                    placeholder="Search Ingredient" 
                    onChange={handleSearchInputChange}
                />
                <div className="category-heading">
                    <h2>Categories</h2>
                    <div className="category-actions">
                        <button type="button" onClick={() => onSetAllCategories(true)}>Show all</button>
                        <button type="button" onClick={() => onSetAllCategories(false)}>Hide all</button>
                    </div>
                </div>
                <fieldset className="category-list">
                    <legend className="visually-hidden">Visible marker categories</legend>
                    {categories.map((category) => (
                        <label key={category.id} className="category-option">
                            <input
                                type="checkbox"
                                checked={category.types.every((type) => visibleTypes.has(type))}
                                onChange={() => onToggleCategory(category.types)}
                            />
                            <span>{category.label}</span>
                        </label>
                    ))}
                </fieldset>
            </div>
        </aside>
    );
}

export default Sidebar;
