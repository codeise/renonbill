import React, {useState} from "react";
import {Col, Modal, Tab, Tabs} from "react-bootstrap";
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
                <Tabs defaultActiveKey="profile" id="uncontrolled-tab-example" className="border-bottom mb-3 ml-0 mr-0">
                    <Tab eventKey="home" title="simplified">
                        <div className="group-border pl-4 pt-4">
                            <div className="d-flex">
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
                                                onChange={()=>{console.log("changed")}}
                                    />
                                </div>
                                <div className="flex-08">
                                    <div className="d-flex mb-1">
                                        <div className="extra-sm-input">
                                            <Form.Control className="input-style" size="sm" type="text"
                                                          onChange={()=>{console.log("changed")}}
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
                                                onChange={()=>{console.log("changed")}}
                                    />
                                </div>
                                <div className="flex-08">
                                    <div className="d-flex mb-1">
                                        <div className="extra-sm-input">
                                            <Form.Control className="input-style" size="sm" type="text"
                                                          onChange={()=>{console.log("changed")}}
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
                                                onChange={()=>{console.log("changed")}}
                                    />
                                </div>
                                <div className="flex-08">
                                    <div className="d-flex mb-1">
                                        <div className="extra-sm-input">
                                            <Form.Control className="input-style" size="sm" type="text"
                                                          onChange={()=>{console.log("changed")}}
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
                                                onChange={()=>{console.log("changed")}}
                                    />
                                </div>
                                <div className="flex-08">
                                    <div className="d-flex mb-1">
                                        <div className="extra-sm-input">
                                            <Form.Control className="input-style" size="sm" type="text"
                                                          onChange={()=>{console.log("changed")}}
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
                                                onChange={()=>{console.log("changed")}}
                                    />
                                </div>
                                <div className="flex-08">
                                    <div className="d-flex mb-1">
                                        <div className="extra-sm-input">
                                            <Form.Control className="input-style" size="sm" type="text"
                                                          onChange={()=>{console.log("changed")}}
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
                                                onChange={()=>{console.log("changed")}}
                                    />
                                </div>
                                <div className="flex-08">
                                    <div className="d-flex mb-1">
                                        <div className="extra-sm-input">
                                            <Form.Control className="input-style" size="sm" type="text"
                                                          onChange={()=>{console.log("changed")}}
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
                                                onChange={()=>{console.log("changed")}}
                                    />
                                </div>
                                <div className="flex-08">
                                    <div className="d-flex mb-1">
                                        <div className="extra-sm-input">
                                            <Form.Control className="input-style" size="sm" type="text"
                                                          onChange={()=>{console.log("changed")}}
                                                          value=""
                                                          disabled=""
                                                          placeholder="1"/>
                                            <div className="bt-title mt-1">Today</div>
                                        </div>
                                        <div className="extra-sm-input ml-2">
                                            <Form.Control className="input-style" size="sm" type="text"
                                                          onChange={()=>{console.log("changed")}}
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
                            <div className="flex-even pr-4">
                                <div className="mb-2 font-weight-bolder">noise shape</div>
                                <div className="group-border">
                                    <Form.Check key="gaussian"
                                                type="radio"
                                                name=""
                                                id="1"
                                                label="gaussian"
                                                value=""
                                                checked=""
                                                onChange={()=>{console.log("changed")}}
                                    />
                                    <Form.Check key="triangular"
                                                type="radio"
                                                name=""
                                                id="2"
                                                label="triangular"
                                                value=""
                                                checked="true"
                                                onChange={()=>{console.log("changed")}}
                                    />
                                    <Form.Check key="uniform"
                                                type="radio"
                                                name=""
                                                id="3"
                                                label="uniform"
                                                value=""
                                                checked=""
                                                onChange={()=>{console.log("changed")}}
                                    />
                                </div>

                            </div>
                            <div className="flex-even pl-4">
                                <div className="mb-2 font-weight-bolder">result confidence</div>
                                <div className="group-border" style={{height: "99.49px"}}>
                                    <div className="d-flex">
                                        <div className="small-combobox">
                                            <ComboBox
                                                options={["99", "98", "90"]}/>
                                        </div>
                                        <div className="ml-2">%</div>
                                    </div>
                                    <div className="mt-2 small-text-13 important-text">input noise confidence is
                                        always
                                        95%
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Tab>
                    <Tab eventKey="profile" title="advanced">
                        <Row>
                            <Col sm={6}>
                                <div className="mb-2 font-weight-bolder">Thermal prop.</div>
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
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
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
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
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
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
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
                                                                label="Uwins."
                                                                checked=""
                                                                onChange=""
                                                    />
                                                </div>
                                                <div className="flex-03">
                                                    <div className="d-flex mb-1">
                                                        <div className="extra-sm-input">
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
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
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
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
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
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
                                <div className="mt-2 mb-2 font-weight-bolder">Ext. Insulation</div>
                                <div className="group-border pl-4 pt-4">
                                    <div className="d-flex">
                                        <div className="flex-even">
                                            <div className="d-flex">
                                                <div className="flex-06">
                                                    <Form.Check key="sc1"
                                                                name="cond (wall)"
                                                                disabled=""
                                                                id=""
                                                                label="cond (wall)"
                                                                checked=""
                                                                onChange=""
                                                    />
                                                </div>
                                                <div className="flex-03">
                                                    <div className="d-flex mb-1">
                                                        <div className="extra-sm-input">
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
                                                                          onChange=""
                                                                          value="7"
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
                                                                name="cond (roof)"
                                                                disabled=""
                                                                id=""
                                                                label="cond (roof)"
                                                                checked=""
                                                                onChange=""
                                                    />
                                                </div>
                                                <div className="flex-03">
                                                    <div className="d-flex mb-1">
                                                        <div className="extra-sm-input">
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
                                                                          onChange=""
                                                                          value="4"
                                                                          disabled=""/>
                                                        </div>
                                                        <Form.Label className="ml-2"> %</Form.Label>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="d-flex">
                                                <div className="flex-06">
                                                    <Form.Check key="sc2"
                                                                name="cond (floor)"
                                                                disabled=""
                                                                id=""
                                                                label="cond (floor)"
                                                                checked=""
                                                                onChange=""
                                                    />
                                                </div>
                                                <div className="flex-03">
                                                    <div className="d-flex mb-1">
                                                        <div className="extra-sm-input">
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
                                                                          onChange=""
                                                                          value="3"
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
                                                                name="thick (wall)"
                                                                disabled=""
                                                                id=""
                                                                label="thick (wall)"
                                                                checked=""
                                                                onChange=""
                                                    />
                                                </div>
                                                <div className="flex-03">
                                                    <div className="d-flex mb-1">
                                                        <div className="extra-sm-input">
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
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
                                                                name="thick (roof)"
                                                                disabled=""
                                                                id=""
                                                                label="thick (roof)"
                                                                checked=""
                                                                onChange=""
                                                    />
                                                </div>
                                                <div className="flex-03">
                                                    <div className="d-flex mb-1">
                                                        <div className="extra-sm-input">
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
                                                                          onChange=""
                                                                          value="8"
                                                                          disabled=""/>
                                                        </div>
                                                        <Form.Label className="ml-2"> %</Form.Label>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="d-flex">
                                                <div className="flex-06">
                                                    <Form.Check key="sc2"
                                                                name="thick (floor)"
                                                                disabled=""
                                                                id=""
                                                                label="thick (floor)"
                                                                checked=""
                                                                onChange=""
                                                    />
                                                </div>
                                                <div className="flex-03">
                                                    <div className="d-flex mb-1">
                                                        <div className="extra-sm-input">
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
                                                                          onChange=""
                                                                          value="2"
                                                                          disabled=""/>
                                                        </div>
                                                        <Form.Label className="ml-2"> %</Form.Label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                                <div className="mt-2 mb-2 font-weight-bolder">Costs</div>
                                <div className="group-border pl-4 pt-4">
                                    <div className="d-flex">
                                        <div className="flex-b">
                                            <Form.Check key="sc1"
                                                        name=""
                                                        disabled=""
                                                        id=""
                                                        label="Fixed costs"
                                                        checked=""
                                                        onChange={()=>{console.log("changed")}}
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
                                        <div className="flex-b">
                                            <Form.Check key="sc2"
                                                        name=""
                                                        disabled=""
                                                        id=""
                                                        label="Disc Rate"
                                                        checked=""
                                                        onChange={()=>{console.log("changed")}}
                                            />
                                        </div>
                                        <div className="flex-03">
                                            <div className="d-flex mb-1">
                                                <div className="extra-sm-input">
                                                    <Form.Control className="input-style" size="sm" type="text"
                                                                  onChange={()=>{console.log("changed")}}
                                                                  value="7"
                                                                  disabled=""/>
                                                </div>
                                                <Form.Label className="ml-2"> %</Form.Label>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="d-flex">
                                        <div className="flex-b">
                                            <Form.Check key="sc2"
                                                        name=""
                                                        disabled=""
                                                        id=""
                                                        label="Fuel Energy"
                                                        checked=""
                                                        onChange={()=>{console.log("changed")}}
                                            />
                                        </div>
                                        <div className="d-flex mb-1">
                                            <div className="extra-sm-input">
                                                <Form.Control className="input-style" size="sm" type="text"
                                                              onChange=""
                                                              value="3"
                                                              disabled=""/>
                                            </div>
                                        </div>

                                        <div className="d-flex ml-2 mb-1">
                                            <div className="extra-sm-input">
                                                <Form.Control className="input-style" size="sm" type="text"
                                                              onChange=""
                                                              value="3"
                                                              disabled=""/>
                                            </div>
                                            <Form.Label className="ml-2"> %</Form.Label>
                                        </div>

                                    </div>
                                    <div className="d-flex">
                                        <div className="flex-b">
                                            <Form.Check key="sc2"
                                                        name=""
                                                        disabled=""
                                                        id=""
                                                        label="Elec energy"
                                                        checked=""
                                                        onChange={()=>{console.log("changed")}}
                                            />
                                        </div>

                                        <div className="d-flex mb-1">
                                            <div className="extra-sm-input">
                                                <Form.Control className="input-style" size="sm" type="text"
                                                              onChange=""
                                                              value="6"
                                                              disabled=""/>
                                            </div>
                                        </div>
                                        <div className="d-flex ml-2 mb-1">
                                            <div className="extra-sm-input">
                                                <Form.Control className="input-style" size="sm" type="text"
                                                              onChange=""
                                                              value="3"
                                                              disabled=""/>
                                            </div>
                                            <Form.Label className="ml-2"> %</Form.Label>
                                        </div>
                                    </div>
                                    <div className="d-flex">
                                        <div className="flex-b">
                                            <Form.Check key="sc2"
                                                        name=""
                                                        disabled=""
                                                        id=""
                                                        label="Pellet energy"
                                                        checked=""
                                                        onChange={()=>{console.log("changed")}}
                                            />
                                        </div>

                                        <div className="d-flex mb-1">
                                            <div className="extra-sm-input">
                                                <Form.Control className="input-style" size="sm" type="text"
                                                              onChange=""
                                                              value="11"
                                                              disabled=""/>
                                            </div>
                                        </div>
                                        <div className="d-flex ml-2 mb-1">
                                            <div className="extra-sm-input">
                                                <Form.Control className="input-style" size="sm" type="text"
                                                              onChange=""
                                                              value="3"
                                                              disabled=""/>
                                            </div>
                                            <Form.Label className="ml-2"> %</Form.Label>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-2 mb-2 font-weight-bolder">Geometry</div>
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
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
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
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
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
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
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
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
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
                            </Col>
                            <Col sm={6}>
                                <div className="mb-2 font-weight-bolder">External</div>
                                <div className="group-border pl-4 pt-4">
                                    <div className="d-flex">
                                        <div className="flex-even">
                                            <div className="d-flex">
                                                <div className="flex-06">
                                                    <Form.Check key="sc1"
                                                                name="HDD"
                                                                disabled=""
                                                                id=""
                                                                label="HDD"
                                                                checked=""
                                                                onChange=""
                                                    />
                                                </div>
                                                <div className="flex-03">
                                                    <div className="d-flex mb-1">
                                                        <div className="extra-sm-input">
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
                                                                          onChange=""
                                                                          value="22"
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
                                                                name="Radiation"
                                                                disabled=""
                                                                id=""
                                                                label="Radiation"
                                                                checked=""
                                                                onChange=""
                                                    />
                                                </div>
                                                <div className="flex-03">
                                                    <div className="d-flex mb-1">
                                                        <div className="extra-sm-input">
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
                                                                          onChange=""
                                                                          value="18"
                                                                          disabled=""/>
                                                        </div>
                                                        <Form.Label className="ml-2"> %</Form.Label>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="d-flex">
                                                <div className="flex-06">
                                                    <Form.Check key="sc2"
                                                                name="Heat. days"
                                                                disabled=""
                                                                id=""
                                                                label="Heat. days"
                                                                checked=""
                                                                onChange=""
                                                    />
                                                </div>
                                                <div className="flex-03">
                                                    <div className="d-flex mb-1">
                                                        <div className="extra-sm-input">
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
                                                                          onChange=""
                                                                          value="14"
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
                                                                name="he conv"
                                                                disabled=""
                                                                id=""
                                                                label="he conv"
                                                                checked=""
                                                                onChange=""
                                                    />
                                                </div>
                                                <div className="flex-03">
                                                    <div className="d-flex mb-1">
                                                        <div className="extra-sm-input">
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
                                                                          onChange=""
                                                                          value="8"
                                                                          disabled=""/>
                                                        </div>
                                                        <Form.Label className="ml-2"> %</Form.Label>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="d-flex">
                                                <div className="flex-06">
                                                    <Form.Check key="sc2"
                                                                name="Air change"
                                                                disabled=""
                                                                id=""
                                                                label="Air change"
                                                                checked=""
                                                                onChange=""
                                                    />
                                                </div>
                                                <div className="flex-03">
                                                    <div className="d-flex mb-1">
                                                        <div className="extra-sm-input">
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
                                                                          onChange=""
                                                                          value="30"
                                                                          disabled=""/>
                                                        </div>
                                                        <Form.Label className="ml-2"> %</Form.Label>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="d-flex">
                                                <div className="flex-06">
                                                    <Form.Check key="sc2"
                                                                name="Shadow"
                                                                disabled=""
                                                                id=""
                                                                label="Shadow"
                                                                checked=""
                                                                onChange=""
                                                    />
                                                </div>
                                                <div className="flex-03">
                                                    <div className="d-flex mb-1">
                                                        <div className="extra-sm-input">
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
                                                                          onChange=""
                                                                          value="35"
                                                                          disabled=""/>
                                                        </div>
                                                        <Form.Label className="ml-2"> %</Form.Label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                                <div className="mt-2 mb-2 font-weight-bolder">DHW</div>
                                <div className="group-border pl-4 pt-4">
                                    <div className="d-flex">
                                        <div className="flex-even">
                                            <div className="d-flex">
                                                <div className="flex-06">
                                                    <Form.Check key="sc1"
                                                                name=""
                                                                disabled=""
                                                                id=""
                                                                label="eta_elecBoil"
                                                                checked=""
                                                                onChange=""
                                                    />
                                                </div>
                                                <div className="flex-03">
                                                    <div className="d-flex mb-1">
                                                        <div className="extra-sm-input">
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
                                                                          onChange=""
                                                                          value="14"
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
                                                                name="eta_burner"
                                                                disabled=""
                                                                id=""
                                                                label="eta_burner"
                                                                checked=""
                                                                onChange=""
                                                    />
                                                </div>
                                                <div className="flex-03">
                                                    <div className="d-flex mb-1">
                                                        <div className="extra-sm-input">
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
                                                                          onChange=""
                                                                          value="7"
                                                                          disabled=""/>
                                                        </div>
                                                        <Form.Label className="ml-2"> %</Form.Label>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="d-flex">
                                                <div className="flex-06">
                                                    <Form.Check key="sc2"
                                                                name="COP_hp"
                                                                disabled=""
                                                                id=""
                                                                label="COP_hp"
                                                                checked=""
                                                                onChange=""
                                                    />
                                                </div>
                                                <div className="flex-03">
                                                    <div className="d-flex mb-1">
                                                        <div className="extra-sm-input">
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
                                                                          onChange=""
                                                                          value="12"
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
                                                                name="HW load"
                                                                disabled=""
                                                                id=""
                                                                label="HW load"
                                                                checked=""
                                                                onChange=""
                                                    />
                                                </div>
                                                <div className="flex-03">
                                                    <div className="d-flex mb-1">
                                                        <div className="extra-sm-input">
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
                                                                          onChange=""
                                                                          value="7"
                                                                          disabled=""/>
                                                        </div>
                                                        <Form.Label className="ml-2"> %</Form.Label>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="d-flex">
                                                <div className="flex-06">
                                                    <Form.Check key="sc2"
                                                                name="Solar fract."
                                                                disabled=""
                                                                id=""
                                                                label="Solar fract."
                                                                checked=""
                                                                onChange=""
                                                    />
                                                </div>
                                                <div className="flex-03">
                                                    <div className="d-flex mb-1">
                                                        <div className="extra-sm-input">
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
                                                                          onChange=""
                                                                          value="11"
                                                                          disabled=""/>
                                                        </div>
                                                        <Form.Label className="ml-2"> %</Form.Label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                                <div className="mt-2 mb-2 font-weight-bolder">Heating</div>
                                <div className="group-border pl-4 pt-4" style={{height: "203.45px"}}>
                                    <div className="d-flex">
                                        <div className="flex-even">
                                            <div className="d-flex">
                                                <div className="flex-06">
                                                    <Form.Check key="sc1"
                                                                name="eta_burner"
                                                                disabled=""
                                                                id=""
                                                                label="eta_burner"
                                                                checked=""
                                                                onChange=""
                                                    />
                                                </div>
                                                <div className="flex-03">
                                                    <div className="d-flex mb-1">
                                                        <div className="extra-sm-input">
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
                                                                          onChange=""
                                                                          value="6"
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
                                                                name="eta_pellet"
                                                                disabled=""
                                                                id=""
                                                                label="eta_pellet"
                                                                checked=""
                                                                onChange=""
                                                    />
                                                </div>
                                                <div className="flex-03">
                                                    <div className="d-flex mb-1">
                                                        <div className="extra-sm-input">
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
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
                                                                name="COP_hp"
                                                                disabled=""
                                                                id=""
                                                                label="COP_hp"
                                                                checked=""
                                                                onChange=""
                                                    />
                                                </div>
                                                <div className="flex-03">
                                                    <div className="d-flex mb-1">
                                                        <div className="extra-sm-input">
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
                                                                          onChange=""
                                                                          value="19"
                                                                          disabled=""/>
                                                        </div>
                                                        <Form.Label className="ml-2"> %</Form.Label>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="d-flex">
                                                <div className="flex-06">
                                                    <Form.Check key="sc2"
                                                                name="Solar fract."
                                                                disabled=""
                                                                id=""
                                                                label="Solar fract."
                                                                checked=""
                                                                onChange=""
                                                    />
                                                </div>
                                                <div className="flex-03">
                                                    <div className="d-flex mb-1">
                                                        <div className="extra-sm-input">
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
                                                                          onChange=""
                                                                          value="11"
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
                                                                name="eta_regul"
                                                                disabled=""
                                                                id=""
                                                                label="eta_regul"
                                                                checked=""
                                                                onChange=""
                                                    />
                                                </div>
                                                <div className="flex-03">
                                                    <div className="d-flex mb-1">
                                                        <div className="extra-sm-input">
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
                                                                          onChange=""
                                                                          value="4"
                                                                          disabled=""/>
                                                        </div>
                                                        <Form.Label className="ml-2"> %</Form.Label>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="d-flex">
                                                <div className="flex-06">
                                                    <Form.Check key="sc2"
                                                                name="eta_distrib"
                                                                disabled=""
                                                                id=""
                                                                label="eta_distrib"
                                                                checked=""
                                                                onChange=""
                                                    />
                                                </div>
                                                <div className="flex-03">
                                                    <div className="d-flex mb-1">
                                                        <div className="extra-sm-input">
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
                                                                          onChange=""
                                                                          value="4"
                                                                          disabled=""/>
                                                        </div>
                                                        <Form.Label className="ml-2"> %</Form.Label>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="d-flex">
                                                <div className="flex-06">
                                                    <Form.Check key="sc2"
                                                                name="eta emitter"
                                                                disabled=""
                                                                id=""
                                                                label="eta emitter"
                                                                checked=""
                                                                onChange=""
                                                    />
                                                </div>
                                                <div className="flex-03">
                                                    <div className="d-flex mb-1">
                                                        <div className="extra-sm-input">
                                                            <Form.Control className="input-style" size="sm"
                                                                          type="text"
                                                                          onChange=""
                                                                          value="9"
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
                    </Tab>
                </Tabs>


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