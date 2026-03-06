import React from 'react';

const Header: React.FC = () => {
    return (
        <header>
            <h1>Chemistry Lab Billboard</h1>
            <nav>
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="/archive">Archive</a></li>
                    <li><a href="/quiz">Take a Quiz</a></li>
                    <li><a href="/drawing">Enter Drawing</a></li>
                    <li><a href="/admin">Admin</a></li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;