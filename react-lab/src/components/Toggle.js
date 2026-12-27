import React, { useState } from 'react';

const Toggle = () => {
    const [isVisible, setIsVisible] = useState(true);

    const toggleText = () => {
        setIsVisible(!isVisible);
    };

    return (
        <div>
            <button onClick={toggleText}>
                {isVisible ? 'Hide Text' : 'Show Text'}
            </button>
            {isVisible && <p>Hello! This text can be shown or hidden.</p>}
        </div>
    );
};

export default Toggle;