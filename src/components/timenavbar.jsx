function Timenavbar() {
    return (
        <div className="header">
            <div className="menu-btn" data-bs-toggle="offcanvas"
                data-bs-target="#offcanvasNavbar"
                aria-controls="offcanvasNavbar"
                aria-label="Toggle navigation">☰</div>
            <div className="row">
                <div className="col-4">





                    {/* BURGER BUTTON */}


                    <div
                        className="offcanvas offcanvas-start"
                        tabIndex="-1"
                        id="offcanvasNavbar"
                        aria-labelledby="offcanvasNavbarLabel"
                    >
                        {/* HEADER */}
                        <div className="offcanvas-header">


                        </div>

                        {/* BODY */}


                        <ul className="navbar-nav justify-content-end ">
                            <div className="menu-top">

                                <img
                                    src="https://i.postimg.cc/HxXrsv59/ed3e7191ce7844b226a1d2f0cbfa06ff5d384c9a.png"
                                    alt=""
                                    className="menu-logo"
                                />

                                <h2>Time Table</h2>

                            </div>

                            <div className="menu-list">
                                <a className="tt1" href="/exams">

                                    <div className="menu-item">
                                        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <g clip-path="url(#clip0_8_1719)">
                                                <path d="M22.1667 4.66663H5.83333C4.53833 4.66663 3.5 5.71663 3.5 6.99996V21C3.5 22.2833 4.53833 23.3333 5.83333 23.3333H10.5V21H5.83333V9.33329H22.1667V21H17.5V23.3333H22.1667C23.45 23.3333 24.5 22.2833 24.5 21V6.99996C24.5 5.71663 23.4617 4.66663 22.1667 4.66663ZM14 11.6666L9.33333 16.3333H12.8333V23.3333H15.1667V16.3333H18.6667L14 11.6666Z" fill="black" />
                                            </g>
                                            <defs>
                                                <clipPath id="clip0_8_1719">
                                                    <rect width="28" height="28" fill="white" />
                                                </clipPath>
                                            </defs>
                                        </svg>
                                        College website
                                    </div></a>

                                <a className="tt1" href="/monday">
                                    <div className="menu-item">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <g clip-path="url(#clip0_30_299)">
                                                <path d="M20 3H19V1H17V3H7V1H5V3H4C2.9 3 2 3.9 2 5V21C2 22.1 2.9 23 4 23H20C21.1 23 22 22.1 22 21V5C22 3.9 21.1 3 20 3ZM20 21H4V8H20V21Z" fill="black" />
                                            </g>
                                            <defs>
                                                <clipPath id="clip0_30_299">
                                                    <rect width="24" height="24" fill="white" />
                                                </clipPath>
                                            </defs>
                                        </svg>
                                        Time Table
                                    </div>
                                </a>
                                <a className="tt1" href="/exams"> <div className="menu-item">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <g clip-path="url(#clip0_30_299)">
                                            <path d="M20 3H19V1H17V3H7V1H5V3H4C2.9 3 2 3.9 2 5V21C2 22.1 2.9 23 4 23H20C21.1 23 22 22.1 22 21V5C22 3.9 21.1 3 20 3ZM20 21H4V8H20V21Z" fill="black" />
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_30_299">
                                                <rect width="24" height="24" fill="white" />
                                            </clipPath>
                                        </defs>
                                    </svg>
                                    Exams
                                </div></a>
                                <a className="tt1" href="/teachers">

                                    <div className="menu-item">
                                        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <g clip-path="url(#clip0_8_1742)">
                                                <path d="M18.6665 12.8334C20.6032 12.8334 22.1548 11.27 22.1548 9.33337C22.1548 7.39671 20.6032 5.83337 18.6665 5.83337C16.7298 5.83337 15.1665 7.39671 15.1665 9.33337C15.1665 11.27 16.7298 12.8334 18.6665 12.8334ZM9.33317 12.8334C11.2698 12.8334 12.8215 11.27 12.8215 9.33337C12.8215 7.39671 11.2698 5.83337 9.33317 5.83337C7.3965 5.83337 5.83317 7.39671 5.83317 9.33337C5.83317 11.27 7.3965 12.8334 9.33317 12.8334ZM9.33317 15.1667C6.61484 15.1667 1.1665 16.5317 1.1665 19.25V22.1667H17.4998V19.25C17.4998 16.5317 12.0515 15.1667 9.33317 15.1667ZM18.6665 15.1667C18.3282 15.1667 17.9432 15.19 17.5348 15.225C18.8882 16.205 19.8332 17.5234 19.8332 19.25V22.1667H26.8332V19.25C26.8332 16.5317 21.3848 15.1667 18.6665 15.1667Z" fill="black" />
                                            </g>
                                            <defs>
                                                <clipPath id="clip0_8_1742">
                                                    <rect width="28" height="28" fill="white" />
                                                </clipPath>
                                            </defs>
                                        </svg>
                                        Teachers
                                    </div>
                                </a>
                                <a className="tt1" href="/submission">

                                    <div className="menu-item">
                                        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <g clip-path="url(#clip0_8_1736)">
                                                <path d="M20.9998 2.33337H6.99984C5.7165 2.33337 4.6665 3.38337 4.6665 4.66671V23.3334C4.6665 24.6167 5.7165 25.6667 6.99984 25.6667H20.9998C22.2832 25.6667 23.3332 24.6167 23.3332 23.3334V4.66671C23.3332 3.38337 22.2832 2.33337 20.9998 2.33337ZM6.99984 4.66671H12.8332V14L9.9165 12.25L6.99984 14V4.66671Z" fill="black" />
                                            </g>
                                            <defs>
                                                <clipPath id="clip0_8_1736">
                                                    <rect width="28" height="28" fill="white" />
                                                </clipPath>
                                            </defs>
                                        </svg>
                                        Submissions
                                    </div>
                                </a>
                                <a className="tt1" href="/settings">

                                    <div className="menu-item">
                                        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <g clip-path="url(#clip0_8_1729)">
                                                <path d="M22.3298 15.0967C22.3765 14.7467 22.3998 14.385 22.3998 14C22.3998 13.6267 22.3765 13.2534 22.3181 12.9034L24.6865 11.06C24.8965 10.8967 24.9548 10.5817 24.8265 10.3484L22.5865 6.47505C22.4465 6.21838 22.1548 6.13672 21.8981 6.21838L19.1098 7.33838C18.5265 6.89505 17.9081 6.52172 17.2198 6.24172L16.7998 3.27838C16.7531 2.99838 16.5198 2.80005 16.2398 2.80005H11.7598C11.4798 2.80005 11.2581 2.99838 11.2115 3.27838L10.7915 6.24172C10.1031 6.52172 9.47314 6.90672 8.90147 7.33838L6.11314 6.21838C5.85647 6.12505 5.5648 6.21838 5.4248 6.47505L3.19647 10.3484C3.05647 10.5934 3.10314 10.8967 3.33647 11.06L5.7048 12.9034C5.64647 13.2534 5.5998 13.6384 5.5998 14C5.5998 14.3617 5.62314 14.7467 5.68147 15.0967L3.31314 16.9401C3.10314 17.1034 3.0448 17.4184 3.17314 17.6517L5.41314 21.5251C5.55314 21.7817 5.8448 21.8634 6.10147 21.7817L8.8898 20.6617C9.47314 21.105 10.0915 21.4784 10.7798 21.7584L11.1998 24.7217C11.2581 25.0017 11.4798 25.2001 11.7598 25.2001H16.2398C16.5198 25.2001 16.7531 25.0017 16.7881 24.7217L17.2081 21.7584C17.8965 21.4784 18.5265 21.105 19.0981 20.6617L21.8865 21.7817C22.1431 21.8751 22.4348 21.7817 22.5748 21.5251L24.8148 17.6517C24.9548 17.395 24.8965 17.1034 24.6748 16.9401L22.3298 15.0967ZM13.9998 18.2001C11.6898 18.2001 9.7998 16.3101 9.7998 14C9.7998 11.6901 11.6898 9.80005 13.9998 9.80005C16.3098 9.80005 18.1998 11.6901 18.1998 14C18.1998 16.3101 16.3098 18.2001 13.9998 18.2001Z" fill="black" />
                                            </g>
                                            <defs>
                                                <clipPath id="clip0_8_1729">
                                                    <rect width="28" height="28" fill="white" />
                                                </clipPath>
                                            </defs>
                                        </svg>
                                        Settings
                                    </div>
                                </a>
                            </div>



                        </ul>



                    </div>
                </div>


            </div>

            <h1>Time Table</h1>
        </div>
    );
}

export default Timenavbar;





