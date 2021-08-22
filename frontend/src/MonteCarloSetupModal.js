import React, {useState} from "react";
import {Col, Modal} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import Button from "react-bootstrap/Button";
import {dispatchSetField} from "./commonFunctions";
import Form from "react-bootstrap/Form";
import ComboBox from "./ComboBox";

function MonteCarloSetupModal(props) {


    return (
        <Modal show={true} animation={false} size="lg" onHide={props.handleClose} dialogClassName="modal-80w">
            <Modal.Header closeButton className="rb-modal-header">
                <Modal.Title className="rb-modal-header-title">Uncertainty manager</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Row className="mb-3">
                    <Col sm={6} className="pl-4">
                        <div className="group-border pl-4 pt-4">
                            <div className="d-flex mb-4">
                                <div className="flex-even">
                                    <Form.Check key="simplified"
                                                type="radio"
                                                name=""
                                                id="1"
                                                label="simplified"
                                                value=""
                                                checked=""
                                                onChange={() => {
                                                    console.log("changed")
                                                }}
                                                style={{fontWeight: "900"}}
                                    /></div>
                                <div className="flex-08">
                                    <Form.Check key="advanced"
                                                type="radio"
                                                name=""
                                                id="2"
                                                label="advanced"
                                                value=""
                                                checked=""
                                                onChange={() => {
                                                    console.log("changed")
                                                }}
                                                style={{fontWeight: "900"}}
                                    />
                                </div>
                            </div>

                            {/* <div className="d-flex mb-2">
                            <div className="flex-even">
                               </div>
                            <div className="flex-even">
                               95% confidence
                            </div>
                        </div>*/}

                            <div className="d-flex mb-1">
                                <div className="flex-even">
                                    <Form.Check key="c1"
                                                name="geometry"
                                                disabled=""
                                                id=""
                                                label="geometry"
                                                checked=""
                                                onChange=""
                                    />
                                </div>
                                <div className="flex-08">
                                    <div className="d-flex mb-1">
                                        <div className="extra-sm-input">
                                            <Form.Control className="input-style" size="sm" type="text"
                                                          onChange=""
                                                          value=""
                                                          disabled=""
                                                          placeholder="10"/>
                                        </div>
                                        <Form.Label className="ml-2"> %</Form.Label>
                                    </div>
                                </div>
                            </div>
                            <div className="d-flex mb-1">
                                <div className="flex-even">
                                    <Form.Check key="c2"
                                                name="thermal properties"
                                                disabled=""
                                                id=""
                                                label="thermal properties"
                                                checked=""
                                                onChange=""
                                    />
                                </div>
                                <div className="flex-08">
                                    <div className="d-flex mb-1">
                                        <div className="extra-sm-input">
                                            <Form.Control className="input-style" size="sm" type="text"
                                                          onChange=""
                                                          value=""
                                                          disabled=""
                                                          placeholder="10"/>
                                        </div>
                                        <Form.Label className="ml-2"> %</Form.Label>
                                    </div>
                                </div>
                            </div>
                            <div className="d-flex mb-1">
                                <div className="flex-even">
                                    <Form.Check key="c3"
                                                name="efficiencies"
                                                disabled=""
                                                id=""
                                                label="efficiencies"
                                                checked=""
                                                onChange=""
                                    />
                                </div>
                                <div className="flex-08">
                                    <div className="d-flex mb-1">
                                        <div className="extra-sm-input">
                                            <Form.Control className="input-style" size="sm" type="text"
                                                          onChange=""
                                                          value=""
                                                          disabled=""
                                                          placeholder="5"/>
                                        </div>
                                        <Form.Label className="ml-2"> %</Form.Label>
                                    </div>
                                </div>
                            </div>
                            <div className="d-flex mb-1">
                                <div className="flex-even">
                                    <Form.Check key="c3"
                                                name="hot water load"
                                                disabled=""
                                                id=""
                                                label="hot water load"
                                                checked=""
                                                onChange=""
                                    />
                                </div>
                                <div className="flex-08">
                                    <div className="d-flex mb-1">
                                        <div className="extra-sm-input">
                                            <Form.Control className="input-style" size="sm" type="text"
                                                          onChange=""
                                                          value=""
                                                          disabled=""
                                                          placeholder="10"/>
                                        </div>
                                        <Form.Label className="ml-2"> %</Form.Label>
                                    </div>
                                </div>
                            </div>
                            <div className="d-flex mb-1">
                                <div className="flex-even">
                                    <Form.Check key="c3"
                                                name="environment variability"
                                                disabled=""
                                                id=""
                                                label="environment variability"
                                                checked=""
                                                onChange=""
                                    />
                                </div>
                                <div className="flex-08">
                                    <div className="d-flex mb-1">
                                        <div className="extra-sm-input">
                                            <Form.Control className="input-style" size="sm" type="text"
                                                          onChange=""
                                                          value=""
                                                          disabled=""
                                                          placeholder="20"/>
                                        </div>
                                        <Form.Label className="ml-2"> %</Form.Label>
                                    </div>
                                </div>
                            </div>
                            <div className="d-flex mb-1 mt-3">
                                <div className="flex-even">
                                    <Form.Check key="c3"
                                                name="equipment costs"
                                                disabled=""
                                                id=""
                                                label="equipment costs"
                                                checked=""
                                                onChange=""
                                    />
                                </div>
                                <div className="flex-08">
                                    <div className="d-flex mb-1">
                                        <div className="extra-sm-input">
                                            <Form.Control className="input-style" size="sm" type="text"
                                                          onChange=""
                                                          value=""
                                                          disabled=""
                                                          placeholder="10"/>
                                        </div>
                                        <Form.Label className="ml-2"> %</Form.Label>
                                    </div>
                                </div>
                            </div>
                            <div className="d-flex mb-1">
                                <div className="flex-even">
                                    <Form.Check key="c3"
                                                name="energy cost"
                                                disabled=""
                                                id=""
                                                label="energy cost"
                                                checked=""
                                                onChange=""
                                    />
                                </div>
                                <div className="flex-08">
                                    <div className="d-flex mb-1">
                                        <div className="extra-sm-input">
                                            <Form.Control className="input-style" size="sm" type="text"
                                                          onChange=""
                                                          value=""
                                                          disabled=""
                                                          placeholder="1"/>
                                            <div className="bt-title mt-1">Today</div>
                                        </div>
                                        <div className="extra-sm-input ml-2">
                                            <Form.Control className="input-style" size="sm" type="text"
                                                          onChange=""
                                                          value=""
                                                          disabled=""
                                                          placeholder="10"/>
                                            <div className="bt-title mt-1" style={{width: "60px"}}>Final Year</div>
                                        </div>
                                        <Form.Label className="ml-2"> %</Form.Label>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="d-flex mt-3">
                            <div className="flex-even">
                                <div className="mb-2 font-weight-bolder">noise shape</div>
                                <div className="group-border" style={{width: "70%"}}>
                                    <Form.Check key="gaussian"
                                                type="radio"
                                                name=""
                                                id="1"
                                                label="gaussian"
                                                value=""
                                                checked=""
                                                onChange=""
                                    />
                                    <Form.Check key="triangular"
                                                type="radio"
                                                name=""
                                                id="2"
                                                label="triangular"
                                                value=""
                                                checked="true"
                                                onChange=""
                                    />
                                    <Form.Check key="uniform"
                                                type="radio"
                                                name=""
                                                id="3"
                                                label="uniform"
                                                value=""
                                                checked=""
                                                onChange=""
                                    />
                                </div>

                            </div>
                            <div className="flex-08">
                                <div className="mb-2 font-weight-bolder">result confidence</div>
                                <div className="group-border" style={{width: "90%"}}>
                                    <div className="d-flex">
                                        <div className="small-combobox">
                                            <ComboBox
                                                options={["99", "98", "90"]}/>
                                        </div>
                                        <div className="ml-2">%</div>
                                    </div>
                                    <div className="mt-2 small-text-13 important-text">input noise confidence is always
                                        95%
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Col>

                    <Col sm={6}>
                        <div className="mb-2 font-weight-bolder">Geometry</div>
                        <div className="group-border pl-4 pt-4">
                            <div className="d-flex">
                                <div className="flex-even">
                                    <div className="d-flex">
                                        <div className="flex-06">
                                            <Form.Check key="sc1"
                                                        name=""
                                                        disabled=""
                                                        id=""
                                                        label="Sfloor"
                                                        checked=""
                                                        onChange=""
                                            />
                                        </div>
                                        <div className="flex-03">
                                            <div className="d-flex mb-1">
                                                <div className="extra-sm-input">
                                                    <Form.Control className="input-style" size="sm" type="text"
                                                                  onChange=""
                                                                  value="12"
                                                                  disabled=""
                                                    />
                                                </div>
                                                <Form.Label className="ml-2"> %</Form.Label>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="d-flex">
                                        <div className="flex-06">
                                            <Form.Check key="sc2"
                                                        name="Sd/Vol"
                                                        disabled=""
                                                        id=""
                                                        label="Sd/Vol"
                                                        checked=""
                                                        onChange=""
                                            />
                                        </div>
                                        <div className="flex-03">
                                            <div className="d-flex mb-1">
                                                <div className="extra-sm-input">
                                                    <Form.Control className="input-style" size="sm" type="text"
                                                                  onChange=""
                                                                  value="7"
                                                                  disabled=""/>
                                                </div>
                                                <Form.Label className="ml-2"> %</Form.Label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex-even">
                                    <div className="d-flex">
                                        <div className="flex-06">
                                            <Form.Check key="sc2"
                                                        name="h"
                                                        disabled=""
                                                        id=""
                                                        label="h"
                                                        checked=""
                                                        onChange=""
                                            />
                                        </div>
                                        <div className="flex-03">
                                            <div className="d-flex mb-1">
                                                <div className="extra-sm-input">
                                                    <Form.Control className="input-style" size="sm" type="text"
                                                                  onChange=""
                                                                  value="5"
                                                                  disabled=""/>
                                                </div>
                                                <Form.Label className="ml-2"> %</Form.Label>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="d-flex">
                                        <div className="flex-06">
                                            <Form.Check key="sc2"
                                                        name="Swin/Sfloor"
                                                        disabled=""
                                                        id=""
                                                        label="Swin/Sfloor"
                                                        checked=""
                                                        onChange=""
                                            />
                                        </div>
                                        <div className="flex-03">
                                            <div className="d-flex mb-1">
                                                <div className="extra-sm-input">
                                                    <Form.Control className="input-style" size="sm" type="text"
                                                                  onChange=""
                                                                  value="6"
                                                                  disabled=""/>
                                                </div>
                                                <Form.Label className="ml-2"> %</Form.Label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>

                        <div className="mt-2 mb-2 font-weight-bolder">Thermal prop.</div>
                        <div className="group-border pl-4 pt-4">
                            <div className="d-flex">
                                <div className="flex-even">
                                    <div className="d-flex">
                                        <div className="flex-06">
                                            <Form.Check key="sc1"
                                                        name="Uwall"
                                                        disabled=""
                                                        id=""
                                                        label="Uwall"
                                                        checked=""
                                                        onChange=""
                                            />
                                        </div>
                                        <div className="flex-03">
                                            <div className="d-flex mb-1">
                                                <div className="extra-sm-input">
                                                    <Form.Control className="input-style" size="sm" type="text"
                                                                  onChange=""
                                                                  value="15"
                                                                  disabled=""
                                                    />
                                                </div>
                                                <Form.Label className="ml-2"> %</Form.Label>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="d-flex">
                                        <div className="flex-06">
                                            <Form.Check key="sc2"
                                                        name="Uroof"
                                                        disabled=""
                                                        id=""
                                                        label="Uroof"
                                                        checked=""
                                                        onChange=""
                                            />
                                        </div>
                                        <div className="flex-03">
                                            <div className="d-flex mb-1">
                                                <div className="extra-sm-input">
                                                    <Form.Control className="input-style" size="sm" type="text"
                                                                  onChange=""
                                                                  value="17"
                                                                  disabled=""/>
                                                </div>
                                                <Form.Label className="ml-2"> %</Form.Label>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="d-flex">
                                        <div className="flex-06">
                                            <Form.Check key="sc2"
                                                        name="Ufloor"
                                                        disabled=""
                                                        id=""
                                                        label="Ufloor"
                                                        checked=""
                                                        onChange=""
                                            />
                                        </div>
                                        <div className="flex-03">
                                            <div className="d-flex mb-1">
                                                <div className="extra-sm-input">
                                                    <Form.Control className="input-style" size="sm" type="text"
                                                                  onChange=""
                                                                  value="18"
                                                                  disabled=""/>
                                                </div>
                                                <Form.Label className="ml-2"> %</Form.Label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex-even">
                                    <div className="d-flex">
                                        <div className="flex-06">
                                            <Form.Check key="sc2"
                                                        name="Uwins."
                                                        disabled=""
                                                        id=""
                                                        label="h"
                                                        checked=""
                                                        onChange=""
                                            />
                                        </div>
                                        <div className="flex-03">
                                            <div className="d-flex mb-1">
                                                <div className="extra-sm-input">
                                                    <Form.Control className="input-style" size="sm" type="text"
                                                                  onChange=""
                                                                  value="22"
                                                                  disabled=""/>
                                                </div>
                                                <Form.Label className="ml-2"> %</Form.Label>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="d-flex">
                                        <div className="flex-06">
                                            <Form.Check key="sc2"
                                                        name="SunFactor"
                                                        disabled=""
                                                        id=""
                                                        label="SunFactor"
                                                        checked=""
                                                        onChange=""
                                            />
                                        </div>
                                        <div className="flex-03">
                                            <div className="d-flex mb-1">
                                                <div className="extra-sm-input">
                                                    <Form.Control className="input-style" size="sm" type="text"
                                                                  onChange=""
                                                                  value="15"
                                                                  disabled=""/>
                                                </div>
                                                <Form.Label className="ml-2"> %</Form.Label>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="d-flex">
                                        <div className="flex-06">
                                            <Form.Check key="sc2"
                                                        name="AlfaPlaster"
                                                        disabled=""
                                                        id=""
                                                        label="AlfaPlaster"
                                                        checked=""
                                                        onChange=""
                                            />
                                        </div>
                                        <div className="flex-03">
                                            <div className="d-flex mb-1">
                                                <div className="extra-sm-input">
                                                    <Form.Control className="input-style" size="sm" type="text"
                                                                  onChange=""
                                                                  value="7"
                                                                  disabled=""/>
                                                </div>
                                                <Form.Label className="ml-2"> %</Form.Label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>

                    </Col>
                </Row>
                <Row>
                </Row>
            </Modal.Body>
            <Modal.Footer>
                <div className="float-right mt-2">
                    <Button className="rb-button rb-purple-button mr-2"
                            onClick={props.handleClose}>Save</Button>
                    <Button className="rb-button rb-green-button"
                            onClick={props.handleClose}>Done</Button>
                </div>
            </Modal.Footer>
        </Modal>
    );

}

export default MonteCarloSetupModal