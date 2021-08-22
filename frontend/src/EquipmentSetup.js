import React, {useEffect, useState} from "react"
import Card from "react-bootstrap/Card";
import EquipmentRadioBoxes from "./EquipmentRadioBoxes";
import EquipmentCheckboxBox from "./EquipmentCheckboxBox";
import {Col} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import EquipmentHeatingModal from "./EquipmentHeatingModal"; 
import EquipmentDHWModal from "./EquipmentDHWModal";
import EquipmentEnvelopeModal from "./EquipmentEnvelopeModal";
import {prefixUpdateAction} from "./actions";
import {dispatchSetField, fetch} from "./commonFunctions"
import {setHeating} from "./Services/Case";

const heatingCurrentRadios = [
    {id: "burner", name: "heatingCurrentRadios", label: "burner", value: "burner"},
    {id: "pallet stove", name: "heatingCurrentRadios", label: "pallet stove", value: "pallet stove"},
    {id: "heat pump", name: "heatingCurrentRadios", label: <>heat pump<br/>(splitter)</>, value: "heat pump"}
]
const heatingPlannedRadios = [
    {id: "burner", name: "heatingPlannedRadios", label: "burner", value: "burner"},
    {id: "pallet stove", name: "heatingPlannedRadios", label: "pallet stove", value: "pallet stove"},
    {id: "heat pump", name: "heatingPlannedRadios", label: <>heat pump<br/>(splitter)</>, value: "heat pump"}
]

const DHWCurrentRadios = [
    {id: "no device", name: "DHWCurrentRadios", label: "no device", value: "no device"},
    {id: "electric boiler", name: "DHWCurrentRadios", label: "electric boiler", value: "electric boiler"},
    {id: "gas burner", name: "DHWCurrentRadios", label: "gas burner", value: "gas burner"},
    {id: "heat pump", name: "DHWCurrentRadios", label: "heat pump", value: "heat pump"}
]
const DHWPlannedRadios = [
    {id: "no device", name: "DHWPlannedRadios", label: "no device", value: "no device"},
    {id: "electric boiler", name: "DHWPlannedRadios", label: "electric boiler", value: "electric boiler"},
    {id: "gas burner", name: "DHWPlannedRadios", label: "gas burner", value: "gas burner"},
    {id: "heat pump", name: "DHWPlannedRadios", label: "heat pump", value: "heat pump"}
]

const envelopeCurrentCheckbox = [
    {id: "envelopCurrentCheckbox1", name: "wall_insulation_check", label: "insul. walls", value: "Walls"},
    {id: "envelopeCurrentCheckbox2", name: "roof_insulation_check", label: "insul. roof", value: "Roof"},
    {id: "envelopeCurrentCheckbox3", name: "floor_insulation_check", label: "insul. floor", value: "Floor"}
]
const envelopePlannedCheckbox = [
    {id: "envelopePlannedCheckbox1", name: "wall_insulation_check", label: "insul. walls", value: "Walls"},
    {id: "envelopePlannedCheckbox2", name: "roof_insulation_check", label: "insul. roof", value: "Roof"},
    {id: "envelopePlannedCheckbox3", name: "floor_insulation_check", label: "insul. floor", value: "Floor"}
]

function EquipmentSetup(props) {
    const prefix = props.prefix + "EquipmentSetup_";
    const [show, setShow] = useState(false);
    const heatingTypes = props.state[prefix + "heatingTypes"];
    const dhwTypes = props.state[prefix + "dhwTypes"];

    useEffect(() => {
        fetch('http://127.0.0.1:8000/api/heating_types/', 'GET', {user_id: localStorage.getItem("user_id")},
            props.dispatch, prefix + "heatingTypes")
            .then(r => {
                dispatchSetField(props.dispatch, prefix + "heating_current", "burner_type", r.data.heating_types[0])
                dispatchSetField(props.dispatch, prefix + "heating_current", "emitter_type", r.data.emitter_types[0])
                dispatchSetField(props.dispatch, prefix + "heating_planned", "burner_type", r.data.heating_types[0])
                dispatchSetField(props.dispatch, prefix + "heating_planned", "emitter_type", r.data.emitter_types[0])
                fetch('http://127.0.0.1:8000/api/dhw_types/', 'GET', {user_id: localStorage.getItem("user_id")},
                    props.dispatch, prefix + "dhwTypes")
            })
    }, [props.dispatch])

    useEffect(() => {
        if (props.caseToEdit) {
            console.log("caseToEdit useEffect EquipmentSetup: ", props.caseToEdit)
            setHeating(props.state, props.dispatch, props.caseToEdit.current_params, props.caseToEdit.planned_params)
        }
    }, [props.caseToEdit])

    useEffect(() => {
        console.log("dhwTypes", dhwTypes)
    }, [dhwTypes])

    const handleClose = () => {
        setShow(false)
    }
    const handleShow = () => {
        setShow(true)
    }

    const [showDhW, setShowDHW] = useState(false);
    const handleDHWClose = () => {
        setShowDHW(false)
    }
    const handleDHWShow = () => {
        setShowDHW(true)
    }

    const [showEnvelope, setShowEnvelope] = useState(false);
    const handleEnvelopeClose = () => {
        setShowEnvelope(false)
    }
    const handleEnvelopeShow = () => {
        setShowEnvelope(true)
    }
    return (
        <Card style={{width: '100%', backgroundColor: '#fffffff2'}} className="small-border-radius">
            <Card.Header className="my-card-header bold-headers">
                Equipment Setup
            </Card.Header>
            <Card.Body className="h-100">
                <Row style={{marginBottom: "8px"}}>
                    <Col sm={4} className="font-size-95 bold-headers" style={{paddingLeft: "50px"}}>Current</Col>
                    <Col sm={4} className="font-size-95 bold-headers" style={{paddingLeft: "46px"}}>Planned</Col>
                    <Col sm={4} className="font-size-95 bold-headers" style={{paddingLeft: "32px"}}>Extended Setup</Col>
                </Row>

                <EquipmentRadioBoxes inputsDisabled={props.inputsDisabled} column_name={"heating_type"}
                                     currentRadios={heatingCurrentRadios} plannedRadios={heatingPlannedRadios}
                                     button="heating" handleShow={handleShow} state={props.state}
                                     dispatch={props.dispatch} prefix={prefix + "heating_"}
                />
                <EquipmentRadioBoxes inputsDisabled={props.inputsDisabled} column_name={"DHW_type"}
                                     currentRadios={DHWCurrentRadios} plannedRadios={DHWPlannedRadios}
                                     button="dhw" handleShow={handleDHWShow} state={props.state}
                                     dispatch={props.dispatch} prefix={prefix + "dhw_"}/>
                <EquipmentCheckboxBox inputsDisabled={props.inputsDisabled}
                                      currentCheckbox={envelopeCurrentCheckbox}
                                      plannedCheckbox={envelopePlannedCheckbox} button="envelope & wins"
                                      handleShow={handleEnvelopeShow} dispatch={props.dispatch}
                                      state={props.state} prefix={prefix + "envelope_"}/>

                <div className="row">
                    {heatingTypes && heatingTypes.data && show ?
                        <EquipmentHeatingModal state={props.state} dispatch={props.dispatch}
                                               heating_types={heatingTypes.data.heating_types}
                                               emitter_types={heatingTypes.data.emitter_types}
                                               handleClose={handleClose} currentRadios={heatingCurrentRadios}
                                               plannedRadios={heatingPlannedRadios}/> : null}
                    {dhwTypes && dhwTypes.data && showDhW ?
                        <EquipmentDHWModal state={props.state} dispatch={props.dispatch}
                                           dhw_types={dhwTypes.data.types} currentRadios={DHWCurrentRadios}
                                           plannedRadios={DHWPlannedRadios}
                                           handleClose={handleDHWClose}/> : null}
                    {showEnvelope ? <EquipmentEnvelopeModal
                        state={props.state} dispatch={props.dispatch}
                        currentRadios={envelopeCurrentCheckbox}
                        plannedRadios={envelopePlannedCheckbox}
                        handleClose={handleEnvelopeClose}
                    /> : null}
                </div>
            </Card.Body>
        </Card>
    )
}

export default EquipmentSetup