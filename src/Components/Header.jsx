import React from 'react';
import { NavLink } from 'react-router';

const Header = () => {
    return (
        <div>
            <NavLink to="/phones">Phones</NavLink>
        </div>
    );
};

export default Header;