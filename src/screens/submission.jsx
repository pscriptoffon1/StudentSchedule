import Timenavbar from "../components/timenavbar";
import Day from "../components/day";


function Submission() {
    return (
        <div className="mobile-wrapper">

            <div className="page monday-page">

                <div className="top-orange"></div>
                <div className="top-dark"></div>

                <Timenavbar />
                <Day />




                <div className="subject red">

                    <div className="subject-title">
                        Android Development <div
                            className="d"
                            data-bs-toggle="modal"
                            data-bs-target="#smallModal"
                        >

                            <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                            >
                                <g clipPath="url(#clip0_8_37)">
                                    <path
                                        d="M16.59 8.59009L12 13.1701L7.41 8.59009L6 10.0001L12 16.0001L18 10.0001L16.59 8.59009Z"
                                        fill="black"
                                    />
                                </g>

                                <defs>
                                    <clipPath id="clip0_8_37">
                                        <rect width="24" height="24" fill="white" />
                                    </clipPath>
                                </defs>
                            </svg>

                        </div>


                        <div
                            className="modal fade"
                            id="smallModal"
                            tabIndex="-1"
                        >

                            <div className="modal-dialog">

                                <div className="custom-modal">



                                    <button className="btn btn-warning">
                                        Delete
                                    </button>
                                    <button className="btn btn-warning">
                                        Edit
                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                    <hr />

                    <div className="teacher">
                        👤 Ritesh Deshmukh
                    </div>

                    <div className="subject-bottom">

                        <span>📍704</span>

                        <span>🕒 08:00-10:00</span>

                    </div>

                </div>


                <div className="subject pink">

                    <div className="subject-title">
                        Design Thinking <div className="d"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clip-path="url(#clip0_8_37)">
                                <path d="M16.59 8.59009L12 13.1701L7.41 8.59009L6 10.0001L12 16.0001L18 10.0001L16.59 8.59009Z" fill="black" />
                            </g>
                            <defs>
                                <clipPath id="clip0_8_37">
                                    <rect width="24" height="24" fill="white" />
                                </clipPath>
                            </defs>
                        </svg></div>
                    </div>

                    <hr />

                    <div className="teacher">
                        👤 Kriti Sanon
                    </div>

                    <div className="subject-bottom">

                        <span>📍203</span>

                        <span>🕒13:30-15:00</span>

                    </div>

                </div>


                <div className="subject blue">

                    <div className="subject-title">
                        Data Visualization <div className="d"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clip-path="url(#clip0_8_37)">
                                <path d="M16.59 8.59009L12 13.1701L7.41 8.59009L6 10.0001L12 16.0001L18 10.0001L16.59 8.59009Z" fill="black" />
                            </g>
                            <defs>
                                <clipPath id="clip0_8_37">
                                    <rect width="24" height="24" fill="white" />
                                </clipPath>
                            </defs>
                        </svg></div>
                    </div>

                    <hr />

                    <div className="teacher">
                        👤 Sunny Deol
                    </div>

                    <div className="subject-bottom">

                        <span>📍316</span>

                        <span>🕒16:30-17:30</span>

                    </div>

                </div>

          <button
    className="add-btn"
    data-bs-toggle="modal"
    data-bs-target="#addModal"
>
    +
</button>

<div
    className="modal fade"
    id="addModal"
    tabIndex="-1"
    data-bs-backdrop="static"
    data-bs-keyboard="false"
>

    <div className="modal-dialog modal-dialog-centered">

        <div className="modal-content subject-modal">

            <h2>Add Subject</h2>

            <div className="input-row">
                <span>Subject:</span>
                <input type="text" />
            </div>

            <div className="input-row">
                <span>Teacher:</span>
                <input type="text" />
            </div>

            <div className="input-row">
                <span>Room:</span>
                <input type="text" />
            </div>

            <div className="input-row">
                <span>From:</span>

                <button type="button" className="time-btn">
                    Select Time
                </button>
            </div>

            <div className="input-row">
                <span>To:</span>

                <button type="button" className="time-btn">
                    Select Time
                </button>
            </div>

            <div className="color-container">
                <button type="button" className="color-btn">
                    Select Color
                </button>
            </div>

            <div className="bottom-btns">

                <span
                    className="cancel"
                    data-bs-dismiss="modal"
                >
                    Cancel
                </span>

                <span className="save">
                    Save
                </span>

            </div>

        </div>

    </div>

</div>

            </div>

        </div>
    );
}

export default Submission;