import { useEffect, useState } from "react";
import sidebarOpenIcon from './assets/chevron_backward.svg';
import sidebarClosedIcon from './assets/chevron_forward.svg';
import "./Sidebar.css";

const Sidebar = ({
    categories,
    visibleTypes,
    onSearch,
    onToggleCategory,
    onSetAllCategories,
    season,
    onSeasonChange,
    includeUnavailable,
    onIncludeUnavailableChange,
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const activeCategoryCount = categories.filter((category) =>
        category.types.every((type) => visibleTypes.has(type)),
    ).length;

    useEffect(() => {
        const closeOnEscape = (event) => {
            if (event.key === "Escape") setIsOpen(false);
        };

        document.addEventListener("keydown", closeOnEscape);
        return () => document.removeEventListener("keydown", closeOnEscape);
    }, []);

    const handleSearchInputChange = (event) => {
        onSearch(event.target.value);
    };

    return (
        <>
          {isOpen && (
            <button
              className="sidebar-backdrop"
              type="button"
              aria-label="Close ingredient filters"
              onClick={() => setIsOpen(false)}
            />
          )}
          <button
              id="sidebarButton"
              className={`sidebar-toggle ${isOpen ? "open" : "closed"}`}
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
              <span className="mobile-toggle-label">
                  Ingredients{activeCategoryCount < categories.length ? ` · ${activeCategoryCount}` : ""}
              </span>
          </button>
          <aside
              id="sidebar" 
              className={`sidebar ${isOpen ? "open" : "closed"}`}
              aria-label="Map controls"
          >
            <div className="menu" id="sidebar-menu" hidden={!isOpen}>
                <div className="mobile-sheet-header">
                    <span className="sheet-handle" aria-hidden="true" />
                    <strong>Ingredients</strong>
                    <button type="button" onClick={() => setIsOpen(false)} aria-label="Close ingredient filters">×</button>
                </div>
                <h2>Search</h2>
                <input 
                    aria-label="Search ingredients"
                    type="text" 
                    placeholder="Search Ingredient" 
                    onChange={handleSearchInputChange}
                />
                <div className="season-heading">
                    <h2>Season</h2>
                    <label className="unavailable-option">
                        <input
                            type="checkbox"
                            checked={includeUnavailable}
                            onChange={(event) => onIncludeUnavailableChange(event.target.checked)}
                        />
                        Show unavailable
                    </label>
                </div>
                <fieldset className="season-list">
                    <legend className="visually-hidden">Current season</legend>
                    {[
                        ["spring", "Spring"],
                        ["summer", "Summer"],
                        ["autumn", "Autumn"],
                        ["winter", "Winter"],
                    ].map(([value, label]) => (
                        <label key={value} className="season-option">
                            <input
                                type="radio"
                                name="season"
                                value={value}
                                checked={season === value}
                                onChange={() => onSeasonChange(value)}
                            />
                            <span>{label}</span>
                        </label>
                    ))}
                </fieldset>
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
        </>
    );
}

export default Sidebar;
