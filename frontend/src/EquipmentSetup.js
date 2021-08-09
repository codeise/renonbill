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
import {fetch} from "./commonFunctions"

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
    {id: "DHWCurrentRadios1", name: "DHWCurrentRadios", label: "no device", value: "no device"},
    {id: "DHWCurrentRadios2", name: "DHWCurrentRadios", label: "electric boiler", value: "electric boiler"},
    {id: "DHWCurrentRadios3", name: "DHWCurrentRadios", label: "gas burner", value: "gas burner"},
    {id: "DHWCurrentRadios4", name: "DHWCurrentRadios", label: "heat pump", value: "heat pump"}
]
const DHWPlannedRadios = [
    {id: "DHWPlannedRadios1", name: "DHWPlannedRadios", label: "no device", value: "no device"},
    {id: "DHWPlannedRadios2", name: "DHWPlannedRadios", label: "electric boiler", value: "electric boiler"},
    {id: "DHWPlannedRadios3", name: "DHWPlannedRadios", label: "gas burner", value: "gas burner"},
    {id: "DHWPlannedRadios4", name: "DHWPlannedRadios", label: "heat pump", value: "heat pump"}
]
const envelopeCurrentCheckbox = [
    {id: "envelopCurrentCheckbox1", name: "isInsulatedWalls", label: "insul. walls"},
    {id: "envelopeCurrentCheckbox2", name: "isInsulatedRoof", label: "insul. roof"},
    {id: "envelopeCurrentCheckbox3", name: "isInsulatedFloor", label: "insul. floor"}
]
const envelopePlannedCheckbox = [
    {id: "envelopePlannedCheckbox1", name: "isInsulatedWalls", label: "insul. walls"},
    {id: "envelopePlannedCheckbox2", name: "isInsulatedRoof", label: "insul. roof"},
    {id: "envelopePlannedCheckbox3", name: "isInsulatedFloor", label: "insul. floor"}
]

function EquipmentSetup(props) {
    const prefix = props.prefix + "EquipmentSetup_";
    const [show, setShow] = useState(false);
    const heatingTypes = props.state[prefix + "heatingTypes"];

    useEffect(() => {
        fetch('http://127.0.0.1:8000/api/heating_types/', 'GET', {user_id: localStorage.getItem("user_id")},
            props.dispatch, prefix + "heatingTypes")
    }, [props.dispatch])

    useEffect(() => {
        console.log("heatingTypes", heatingTypes)
    }, [heatingTypes])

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

                <EquipmentRadioBoxes currentRadios={heatingCurrentRadios} plannedRadios={heatingPlannedRadios}
                                     button="heating" handleShow={handleShow} state={props.state}
                                     dispatch={props.dispatch} prefix={prefix + "heating_"}
                />
                <EquipmentRadioBoxes currentRadios={heatingCurrentRadios} plannedRadios={heatingPlannedRadios}
                                     button="dhw" handleShow={handleEnvelopeShow} state={props.state}
                                     dispatch={props.dispatch} prefix={prefix + "dhw_"}/>
                <EquipmentCheckboxBox currentCheckbox={envelopeCurrentCheckbox}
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
                    {showDhW ? <EquipmentDHWModal handleClose={handleDHWClose}/> : null}
                    {showEnvelope ? <EquipmentEnvelopeModal handleClose={handleEnvelopeClose}/> : null}
                </div>
            </Card.Body>
        </Card>
    )
}

export default EquipmentSetup