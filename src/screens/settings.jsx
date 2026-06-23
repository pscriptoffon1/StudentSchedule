import Timenavbar from "../components/timenavbar";
import Day from "../components/day";


function Settings() {
    return (
        <div className="mobile-wrapper">

            <div className="page monday-page">

                <div className="top-orange"></div>
                <div className="top-dark"></div>

                <Timenavbar />






                <div  className="add-btn"
                    data-bs-toggle="modal"
                    data-bs-target="#addModal" className="subject blue">

                    <div className="subject-title">
                        Change College website
                    </div>

                    <hr />
                    <small><small>Change URL of your College website</small></small>




                </div>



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
                                <span>Change College Website:</span>
                                <input type="text" />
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

export default Settings;