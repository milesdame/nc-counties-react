import React, { useEffect } from 'react'
import * as bootstrap from 'bootstrap';

type mondalInputs = {
    mountainCount: number;
    piedmontCount: number;
    costalCount: number;
    total: number;
}

export const Modal = ({
    mountainCount,
    piedmontCount,
    costalCount,
    total,
    modalOpen
    
}) => {

    useEffect(() => {
        if (modalOpen) {
             const modalElement = document.getElementById('exampleModal');
            if (modalElement) {
                const modal = new bootstrap.Modal(modalElement);
                modal.show();
            }
        }
    }, [modalOpen]);

    return (
        <div> 

            <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div className="modal-dialog">
                <div className="modal-content">
                <div className="">
                    <h1 className="modal-title fs-5" id="resultsModal">Results! You Scored {total}/100! </h1>
                    <button type="button" className="btn-close" data-bs-dismiss="modal" id="modal-close" aria-label="Close"></button>
                </div>
                <div className="modal-body">
                    <table className="table">
                        <tbody>
                            <tr>
                            <td>State:</td>
                            <td>{total}/100</td>
                            </tr>
                            <tr>
                            <td>🚵‍♂️ Mountain:</td>
                            <td>{mountainCount}/23</td>
                            </tr>
                            <tr>
                            <td>🏙 Piedmont:</td>
                            <td>{piedmontCount}/36</td>
                            </tr>
                            <tr>
                            <td>🏖 Coastal Plains:</td>
                            <td>{costalCount}/41</td>
                            </tr>
                        </tbody>
                        </table>
                </div>
                <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button type="button" className="btn btn-secondary" data-bs-dismiss="modal"><a href="https://www.buymeacoffee.com/lichtenberggames">Buy Me A Coffee ❤️</a></button>
                    <button type="button" className="btn btn-primary">Share Results</button>
                </div>
                </div>
            </div>
            </div>
        </div>
    )
} 