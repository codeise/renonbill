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
                    </Col>
                </Row>
                 <Row className="mt-3">
                    <Col sm="6">
                        <Form.Label>Sub Header</Form.Label>
                        <Form.Control className="input-style" size="sm" type="text"
                                  onChange={() => {
                                      console.log("changed")
                                  }}
                                  value="AlterFlex Energy Ltd"
                                  disabled=""
                                  placeholder=""/>
                    </Col>
                </Row>
             </Card.Body>
        </Card>
        </div>
    )
}, getPropsAreEqualFunction(getVarsFromState, () => null))

export default ReportTab