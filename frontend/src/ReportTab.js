import React, {useState} from "react"
import {Col} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import Card from "react-bootstrap/Card";
import {getPropsAreEqualFunction} from "./commonFunctions";
import {conditionalRowStyles} from "./common_styles";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";


function getVarsFromState(state, prefix) {
    return state
}

const ReportTab = React.memo(function (props) {

    const styles = {
        table: {
            style: {
                backgroundColor: "transparent",
            },
        },
        rows: {
            style: {
                backgroundColor: "transparent",
                minHeight: '26px',
            }
        },
        headCells: {
            style: {
                fontSize: '13px',
                fontWeight: 500,
            },
        },
        headRow: {
            style: {
                backgroundColor: '#e6ebff',
                minHeight: '32px',
            },
        },
        cells: {
            style: {
                backgroundColor: "transparent",
                fontSize: '12px',
                /*   paddingLeft: '8px', // override the cell padding for data cells
                   paddingRight: '8px',*/
            },
        }
    };


    return (
        <div>
        <Card>
             <Card.Body>
                <Row>
                    <Col sm="6">
                        <Form.Label>Header</Form.Label>
                        <Form.Control className="input-style" size="sm" type="text"
                                  onChange={() => {
                                      console.log("changed")
                                  }}
                                  value="Ren On Bill Feasibility Report"
                                  disabled=""
                                  placeholder=""/>
                        <Form.Label className="mt-3">Sub Header</Form.Label>
                        <Form.Control className="input-style" size="sm" type="text"
                                  onChange={() => {
                                      console.log("changed")
                                  }}
                                  value="AlterFlex Energy Ltd"
                                  disabled=""
                                  placeholder=""/>
                    </Col>
                     <Col sm="6">
                        <div className="mt-1 mb-1 d-flex">
                             <Button className="rb-button rb-purple-button">Report</Button>
                             <div>
                              <Form.Check key="key1"
                                                 type="radio"
                                                 id="radio1"
                                                 value=""
                                                 label="Sheet Report only"
                                                 checked={()=>{console.log("checked")}}
                                                 onChange={()=>{console.log("changed")}}/>
                                <Form.Check key="key2"
                                                 type="radio"
                                                 id="radio2"
                                                 value=""
                                                 label="Full Report (xlsx file) + Sheet report"
                                                 checked={()=>{console.log("checked")}}
                                                 onChange={()=>{console.log("changed")}}/>
                              </div>

                        </div>
                         <div className="mt-1 mb-1">
                             <Button className="rb-button rb-purple-button">View Excel</Button>
                        </div>
                          <div className="mt-1 mb-1">
                             <Button className="rb-button rb-purple-button">Hide Excel</Button>
                        </div>
                    </Col>
                </Row>
                 <Row className="mt-3">

                </Row>
             </Card.Body>
        </Card>
        </div>
    )
}, getPropsAreEqualFunction(getVarsFromState, () => null))

export default ReportTab