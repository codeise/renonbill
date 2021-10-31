import {Link} from 'react-router-dom';
import React from "react"
import {Col} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import Card from "react-bootstrap/Card";
import {getPropsAreEqualFunction} from "./commonFunctions";
import Form from "react-bootstrap/Form";


function getVarsFromState(state, prefix) {
    return state
}

const ReportTab = React.memo(function (props) {
    const project_id = props.project_id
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
                            <div className="d-flex mt-4 ml-4">
                                <Col sm="3">
                                    <div className="mt-1 mb-1">
                                        <Link to={"/report/" + project_id} className="rb-button rb-purple-button">Report</Link>
                                    </div>
                                </Col>
                                <Col sm="9">
                                    <Form.Check key="key1"
                                                type="radio"
                                                id="radio1"
                                                value=""
                                                label="Sheet Report only"
                                                checked={true}
                                                onChange={() => {
                                                    console.log("changed")
                                                }}/>
                                    <Form.Check key="key2"
                                                type="radio"
                                                id="radio2"
                                                value=""
                                                label="Full Report (xlsx file) + Sheet report"
                                                checked={true}
                                                onChange={() => {
                                                    console.log("changed")
                                                }}/>
                                </Col>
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