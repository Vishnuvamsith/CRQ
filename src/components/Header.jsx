import React from 'react';
import logo from '../assets/logo.png';

const menuItems = [
    { label: 'Dashboard', key: 'dashboard' },
    { label: 'Internal Audits', key: 'internal-audits' },
    { label: 'Financial Reports', key: 'financial-reports' },
    { label: 'Compliance Registry', key: 'compliance-registry' },
    { label: 'Admin Tools', key: 'admin-tools' },
];

const Header = ({ activePage, onNavigate }) => {
    return (
        <header className="main-header">
            <div className="header-container">
                <div className="logo-section">
                    <img
                        src={logo}
                        alt="Bank of America"
                        className="header-logo"
                    />
                </div>

                <nav className="nav-section">
                    <ul className="nav-menu">
                        {menuItems.map((item) => (
                            <li
                                key={item.key}
                                className={activePage === item.key ? 'active' : ''}
                                onClick={() => onNavigate(item.key)}
                            >
                                {item.label}
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;
