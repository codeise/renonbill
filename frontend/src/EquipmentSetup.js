import React, {useState} from "react"
import Card from "react-bootstrap/Card";
import EquipmentRadiosBox from "./EquipmentRadiosBox";
import EquipmentCheckboxBox from "./EquipmentCheckboxBox";
import {Col} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import EquipmentHeatingModal from "./EquipmentHeatingModal";
import EquipmentDHWModal from "./EquipmentDHWModal";
import EquipmentEnvelopeModal from "./EquipmentEnvelopeModal";
import {prefixUpdateAction} from "./actions";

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

    function dispatchSetField(prefix, field_name, value) {
        return props.dispatch(prefixUpdateAction(prefix, {[field_name]: value}))
    }


    const [show, setShow] = useState(false);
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
                <EquipmentRadiosBox currentRadios={heatingCurrentRadios} plannedRadios={heatingPlannedRadios}
                                    button="heating" handleShow={handleShow} dispatchSetField={dispatchSetField}
                                    state={props.state} prefix={prefix + "heating"}/>
                <EquipmentRadiosBox currentRadios={DHWCurrentRadios} plannedRadios={DHWPlannedRadios} button="DHW"
                                    handleShow={handleDHWShow} dispatchSetField={dispatchSetField} state={props.state}
                                    prefix={prefix + "dhw"}/>
                <EquipmentCheckboxBox currentCheckbox={envelopeCurrentCheckbox}
                                      plannedCheckbox={envelopePlannedCheckbox} button="envelope & wins"
                                      handleShow={handleEnvelopeShow} dispatchSetField={dispatchSetField}
                                      state={props.state} prefix={prefix + "envelope_"}/>
                <div className="row">
                    {show ? <EquipmentHeatingModal handleClose={handleClose}/> : null}
                    {showDhW ? <EquipmentDHWModal handleClose={handleDHWClose}/> : null}
                    {showEnvelope ? <EquipmentEnvelopeModal handleClose={handleEnvelopeClose}/> : null}
                </div>
            </Card.Body>
        </Card>
    )
}

export default EquipmentSetup