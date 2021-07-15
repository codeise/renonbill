import React, {useState} from "react"
import Card from "react-bootstrap/Card";
import EquipmentRadiosBox from "./EquipmentRadiosBox";
import EquipmentCheckboxBox from "./EquipmentCheckboxBox";
import {Col} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import Form from "react-bootstrap/Form";
import EquipmentHeatingModal from "./EquipmentHeatingModal";
import EquipmentDHWModal from "./EquipmentDHWModal";
import EquipmentEnvelopeModal from "./EquipmentEnvelopeModal";

const heatingCurrentRadios = [
    {id: "heatingCurrentRadios1", name: "heatingCurrentRadios", label: "burner"}, {
        id: "heatingCurrentRadios2",
        name: "heatingCurrentRadios", label: "pallet stove"
    }, {id: "heatingCurrentRadios3", name: "heatingCurrentRadios", label: <>heat pump<br/>(splitter)</>}
]
const heatingPlannedRadios = [
    {id: "heatingPlannedRadios1", name: "heatingPlannedRadios", label: "burner"}, {
        id: "heatingPlannedRadios2",
        name: "heatingPlannedRadios", label: "pallet stove"
    }, {id: "heatingPlannedRadios3", name: "heatingPlannedRadios", label: <>heat pump<br/>(splitter)</>}
]
const DHWCurrentRadios = [
    {id: "DHWCurrentRadios1", name: "DHWCurrentRadios", label: "no device"}, {
        id: "DHWCurrentRadios2",
        name: "DHWCurrentRadios", label: "electric boiler"
    }, {id: "DHWCurrentRadios3", name: "DHWCurrentRadios", label: "gas burner"},
    {id: "DHWCurrentRadios4", name: "DHWCurrentRadios", label: "heat pump"}

]
const DHWPlannedRadios = [
    {id: "DHWPlannedRadios1", name: "DHWPlannedRadios", label: "no device"}, {
        id: "DHWPlannedRadios2",
        name: "DHWPlannedRadios", label: "electric boiler"
    }, {id: "DHWPlannedRadios3", name: "DHWPlannedRadios", label: "gas burner"},
    {id: "DHWPlannedRadios4", name: "DHWPlannedRadios", label: "heat pump"}
]
const envelopeCurrentCheckbox = [
    {id: "envelopCurrentCheckbox1", name: "envelopeCurrentCheckbox1", label: "insul. walls"},
    {id: "envelopeCurrentCheckbox2", name: "envelopeCurrentCheckbox2", label: "insul. roof"},
    {id: "envelopeCurrentCheckbox3", name: "envelopeCurrentCheckbox3", label: "insul. floor"}
]
const envelopePlannedCheckbox = [
    {id: "envelopePlannedCheckbox1", name: "envelopePlannedCheckbox1", label: "insul. walls"},
    {id: "envelopePlannedCheckbox2", name: "envelopePlannedCheckbox2", label: "insul. roof"},
    {id: "envelopePlannedCheckbox3", name: "envelopePlannedCheckbox3", label: "insul. floor"}
]

function EquipmentSetup() {
    const [show, setShow] = useState(false);
    const handleClose = () => {
        setShow(false)
    }
    const handleShow = () => {
        console.log("clicked");
        setShow(true)
    }

    const [showDhW, setShowDHW] = useState(false);
    const handleDHWClose = () => {
        setShowDHW(false)
    }
    const handleDHWShow = () => {
        console.log("clicked DHW");
        setShowDHW(true)
    }

    const [showEnvelope, setShowEnvelope] = useState(false);
    const handleEnvelopeClose = () => {
        setShowEnvelope(false)
    }
    const handleEnvelopeShow = () => {
        console.log("clicked Envelope");
        setShowEnvelope(true)
    }
    return (
        <Card style={{width: '100%'}} className="small-border-radius">
            <Card.Header className="my-card-header">
                Equipment Setup
            </Card.Header>
            <Card.Body className="h-100">
                <Row className="ml-2 mb-3">
                    <Col sm={4} className="equipment-padding">Current</Col>
                    <Col sm={4} className="equipment-padding">Planned</Col>
                    <Col sm={4} className="equipment-buttons-padding">Extended Setup</Col>
                </Row>
                <EquipmentRadiosBox currentRadios={heatingCurrentRadios} plannedRadios={heatingPlannedRadios}
                                    button="heating" handleShow={handleShow}/>
                <EquipmentRadiosBox currentRadios={DHWCurrentRadios} plannedRadios={DHWPlannedRadios} button="DHW"
                                    handleShow={handleDHWShow}/>
                <EquipmentCheckboxBox currentCheckbox={envelopeCurrentCheckbox}
                                      plannedCheckbox={envelopePlannedCheckbox} button="envelope & wins"
                                      handleShow={handleEnvelopeShow}/>
                <Form.Group as={Row} className="ml-2">
                    <Col sm={4} className="small-text d-flex">

                        <div><i>No</i>
                            <div className="windows-num">4.9</div>
                        </div>
                        multi glazed
                    </Col>
                    <Col sm={3}>

                    </Col>
                    <Col sm={3}>
                        <div><i>No</i>
                            <div className="windows-num">4.9</div>
                        </div>
                    </Col>
                    <Col sm={3}>
                    </Col>
                </Form.Group>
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