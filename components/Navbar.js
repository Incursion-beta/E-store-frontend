import React from 'react';

function Navbar() {
    return (
        <div>
            <div id="menuicon">
                <div id="menuline"></div>
            </div>

            <div id="mainmenu">
                <nav>
                    <div className="logo">
                        <div className="logo-3d">
                            <img src="logo.png" alt="" />
                        </div>
                        <a href="/">Shop</a>
                    </div>
                    <ul>
                        <li><a href="/products">Fashion</a></li>
                        <li><a href="/products">Electronics</a></li>
                        <li><a href="/products">Food</a></li>
                    </ul>

                    <div className="icons-user">
                        <a href="/login" className="btn-nav-3d">
                            Login
                        </a>
                        <a href="/register" className="btn-nav-3d btn-nav-accent">
                            Sign Up
                        </a>
                    </div>

                    <div id="close">
                        <i className="fa fa-close"></i>
                    </div>
                </nav>
            </div>
            <div className="padding"></div>
        </div>
    );
}

export default Navbar;
