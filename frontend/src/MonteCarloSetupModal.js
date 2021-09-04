import React from "react";
import {Col, Modal, Tab, Tabs} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import ComboBox from "./ComboBox";
import {_parseInputFloat, dispatchSetField, getPropsAreEqualFunction} from "./commonFunctions";
import {monte_carlo_desc_obj} from "./constants";

function getVarsFromState(state) {
    return state["MonteCarlo"]
}

function getPrefix(prefix = null) {
    return "MonteCarlo_"
}

const MonteCarloSetupModal = function (props) {
    const prefix = getPrefix()
    const dispatch = props.dispatch
    const state = getVarsFromState(props.state, prefix)

    function getInput(alias, ml2 = false, label = null, label_width_60 = false) {
        return <div className={!ml2 ? "extra-sm-input" : "extra-sm-input ml-2"}>
            <Form.Control className="input-style" size="sm" type="number" min={0}
                          onChange={e => dispatchSetField(dispatch, prefix, alias, _parseInputFloat(e.target.value))}/>
            {label ? <div className="bt-title mt-1" style={label_width_60 ? {width: "60px"} : {}}>{label}</div> : null}
        </div>
    }

    function getCheckbox(label, alias, value = null) {
        return <Form.Check label={label}
                           checked={state[alias]}
                           onChange={e => dispatchSetField(dispatch, prefix, alias, value || e.target.checked)}
        />
    }

    function getSimplifiedCheckboxConfidencePair(checkbox_alias, checkbox_label, input_alias, mt3 = false) {
        return <div className={!mt3 ? "d-flex mb-1" : "d-flex mb-1 mt-3"}>
            <div className="flex-even">
                {getCheckbox(checkbox_label, checkbox_alias)}
            </div>
            <div className="flex-08">
                <div className="d-flex mb-1">
                    {getInput(input_alias)}
                    <Form.Label className="ml-2"> %</Form.Label>
                </div>
            </div>
        </div>
    }

    function getAdvancedCheckboxConfidencePair(checkbox_alias, checkbox_label, input_alias, flexb = false) {
        return <div className="d-flex">
            <div className={!flexb ? "flex-06" : "flex-b"}>
                {getCheckbox(checkbox_label, checkbox_alias)}
            </div>
            <div className="flex-03">
                <div className="d-flex mb-1">
                    {getInput(input_alias)}
                    <Form.Label className="ml-2"> %</Form.Label>
                </div>
            </div>
        </div>
    }

    function getAdvancedCheckboxConfidencePairDouble(checkbox_alias, checkbox_label, input_alias, input_alias_1) {
        return <div className="d-flex">
            <div className="flex-b">
                {getCheckbox(checkbox_label, checkbox_alias)}
            </div>
            <div className="d-flex mb-1">
                {getInput(input_alias)}
            </div>
            <div className="d-flex ml-2 mb-1">
                {getInput(input_alias_1)}
                <Form.Label className="ml-2"> %</Form.Label>
            </div>
        </div>
    }

    function getAdvancedCategory(desc_obj, flexb = false) {
        return <div className="group-border pl-4 pt-4">
            <div className="d-flex">
                <div className="flex-even">
                    {desc_obj.part1.map(elem =>
                        !elem.input_alias_1 ?
                            getAdvancedCheckboxConfidencePair(elem.checkbox_alias, elem.checkbox_label, elem.input_alias, flexb) :
                            getAdvancedCheckboxConfidencePairDouble(elem.checkbox_alias, elem.checkbox_label, elem.input_alias, elem.input_alias_1)
                    )}
                </div>
                <div className="flex-even">
                    {desc_obj.part2.map(elem => getAdvancedCheckboxConfidencePair(elem.checkbox_alias, elem.checkbox_label, elem.input_alias, flexb))}
                </div>
            </div>
        </div>
    }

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
                            {getSimplifiedCheckboxConfidencePair("geometry_noise_check", "geometry", "geometry_confidence")}
                            {getSimplifiedCheckboxConfidencePair("thermal_prop_noise_check", "thermal properties",
                                "thermal_prop_confidence")}
                            {getSimplifiedCheckboxConfidencePair("efficiencies_noise_check", "efficiencies",
                                "efficiencies_confidence")}
                            {getSimplifiedCheckboxConfidencePair("simplified_DHW_load_noise_check", "hot water load",
                                "simplified_DHW_load_confidence")}
                            {getSimplifiedCheckboxConfidencePair("environment_noise_check", "environment variability",
                                "environment_confidence")}
                            {getSimplifiedCheckboxConfidencePair("investment_noise_check", "equipment costs",
                                "investment_confidence", true)}
                            <div className="d-flex mb-1">
                                <div className="flex-even">
                                    {getCheckbox("energy cost", "energy_cost_noise_check")}
                                </div>
                                <div className="flex-08">
                                    <div className="d-flex mb-1">
                                        {getInput("energy_cost_confidence_today", false, "Today")}
                                        {getInput("energy_cost_confidence_final", true, "Final Year", true)}
                                        <Form.Label className="ml-2"> %</Form.Label>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="d-flex mt-3">
                            <div className="flex-even pr-4">
                                <div className="mb-2 font-weight-bolder">noise shape</div>
                                <div className="group-border">
                                    {getCheckbox("gaussian", "noise_flag", 1)}
                                    {getCheckbox("triangular", "noise_flag", 2)}
                                    {getCheckbox("uniform", "noise_flag", 3)}
                                </div>
                            </div>
                            <div className="flex-even pl-4">
                                <div className="mb-2 font-weight-bolder">result confidence</div>
                                <div className="group-border" style={{height: "99.49px"}}>
                                    <div className="d-flex">
                                        <div className="small-combobox">
                                            <ComboBox
                                                onChange={e => dispatchSetField(dispatch, prefix, "confidence_level",
                                                    e.target.value)}
                                                value={state["confidence_level"]}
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
                                {getAdvancedCategory(monte_carlo_desc_obj.thermal_prop)}
                                <div className="mt-2 mb-2 font-weight-bolder">Ext. Insulation</div>
                                {getAdvancedCategory(monte_carlo_desc_obj.ext_insulation)}
                                <div className="mt-2 mb-2 font-weight-bolder">Costs</div>
                                {getAdvancedCategory(monte_carlo_desc_obj.costs, true)}
                                <div className="mt-2 mb-2 font-weight-bolder">Geometry</div>
                                {getAdvancedCategory(monte_carlo_desc_obj.geometry)}
                            </Col>
                            <Col sm={6}>
                                <div className="mb-2 font-weight-bolder">External</div>
                                {getAdvancedCategory(monte_carlo_desc_obj.external)}
                                <div className="mt-2 mb-2 font-weight-bolder">DHW</div>
                                {getAdvancedCategory(monte_carlo_desc_obj.dhw)}
                                <div className="mt-2 mb-2 font-weight-bolder">Heating</div>
                                {getAdvancedCategory(monte_carlo_desc_obj.heating)}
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