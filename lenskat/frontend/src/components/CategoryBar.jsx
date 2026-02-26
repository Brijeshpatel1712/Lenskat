import React, { useState } from 'react';
import MegaMenu from './MegaMenu';

const CategoryBar = () => {
    const categories = ["EYEGLASSES", "SCREEN GLASSES", "KIDS GLASSES", "CONTACT LENSES", "SUNGLASSES", "HOME EYE-TEST", "STORE LOCATOR", "SALE"];
    const [hoveredCategory, setHoveredCategory] = useState(null);

    return (
        <div className="category-bar">
            <div className="categories" onMouseLeave={() => setHoveredCategory(null)}>
                {categories.map((cat, index) => (
                    <div
                        key={index}
                        className="category-item custom-cursor-on-hover"
                        onMouseEnter={() => setHoveredCategory(cat)}
                    >
                        {cat}
                        {(cat === "EYEGLASSES" || cat === "SCREEN GLASSES" || cat === "KIDS GLASSES" || cat === "CONTACT LENSES" || cat === "SUNGLASSES" || cat === "HOME EYE-TEST" || cat === "STORE LOCATOR") && hoveredCategory === cat && (
                            <MegaMenu activeCategory={cat} />
                        )}
                    </div>
                ))}
            </div>
            <div className="category-actions">
                <span className="feat-btn try-on">3D TRY ON</span>
                <span className="feat-btn blu">BLU</span>
                <span className="feat-btn gold">GOLD</span>
            </div>
        </div>
    );
};

export default CategoryBar;
