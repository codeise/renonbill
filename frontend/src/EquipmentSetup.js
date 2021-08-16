import React, {useEffect, useState} from "react"
import Card from "react-bootstrap/Card";
import EquipmentRadioBoxes from "./EquipmentRadioBoxes";
import EquipmentCheckboxBox from "./EquipmentCheckboxBox";
import {Col} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import EquipmentHeatingModal from "./EquipmentHeatingModal";
import EquipmentDHWModal from "./EquipmentDHWModal";
import EquipmentEnvelopeModal from "./EquipmentEnvelopeModal";
import {dispatchSetField, fetch} from "./commonFunctions"
import {setHeating} from "./Services/Case";

const heatingCurrentRadios = [
    {id: "heatingCurrentRadiosBurner", value: "burner", label: "burner"},
    {id: "heatingCurrentRadiosPalletStove", value: "pallet stove", label: "pallet stove"},
    {id: "heatingCurrentRadiosHeatPump", value: "heat pump", label: <>heat pump<br/>(splitter)</>}
]
const heatingPlannedRadios = [
    {id: "heatingPlannedRadiosBurner", value: "burner", label: "burner"},
    {id: "heatingPlannedRadiosPalletStove", value: "pallet stove", label: "pallet stove"},
    {id: "heatingPlannedRadiosHeatPump", value: "heat pump", label: <>heat pump<br/>(splitter)</>}
]

const DHWCurrentRadios = [
    {id: "DHWCurrentRadiosNoDevice", value: "no device", label: "no device"},
    {id: "DHWCurrentRadiosElectricBoiler", value: "electric boiler", label: "electric boiler"},
    {id: "DHWCurrentRadiosGasBurner", value: "gas burner", label: "gas burner"},
    {id: "DHWCurrentRadiosHeatPump", value: "heat pump", label: "heat pump"}
]
const DHWPlannedRadios = [
    {id: "DHWPlannedRadiosNoDevice", value: "no device", label: "no device"},
    {id: "DHWPlannedRadiosElectricBoiler", value: "electric boiler", label: "electric boiler"},
    {id: "DHWPlannedRadiosGasBurner", value: "gas burner", label: "gas burner"},
    {id: "DHWPlannedRadiosHeatPump", value: "heat pump", label: "heat pump"}
]

const envelopeCurrentCheckbox = [
    {id: "envelopeCurrentCheckboxWallInsulationCheck", value: "wall_insulation_check", label: "insul. walls"},
    {id: "envelopeCurrentCheckboxRoofInsulationCheck", value: "roof_insulation_check", label: "insul. roof"},
    {id: "envelopeCurrentCheckboxFloorInsulationCheck", value: "floor_insulation_check", label: "insul. floor"}
]
const envelopePlannedCheckbox = [
    {id: "envelopePlannedCheckboxWallInsulationCheck", value: "wall_insulation_check", label: "insul. walls"},
    {id: "envelopePlannedCheckboxRoofInsulationCheck", value: "roof_insulation_check", label: "insul. roof"},
    {id: "envelopePlannedCheckboxFloorInsulationCheck", value: "floor_insulation_check", label: "insul. floor"}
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
            setHeating(props.state, props.dispatch, props.caseToEdit.current_params, props.caseToEdit.planned_params)
        }
    }, [props.caseToEdit])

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
                                               burner_types={heatingTypes.data.heating_types}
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