import React from "react"
import Card from "react-bootstrap/Card";
import EquipmentRadiosBox from "./EquipmentRadiosBox";
import EquipmentCheckboxBox from "./EquipmentCheckboxBox";
import {Col} from "react-bootstrap";
import Row from "react-bootstrap/Row";

const heatingCurrentRadios = [
    {id: "heatingCurrentRadios1", name: "heatingCurrentRadios",label:"burner"}, {
        id: "heatingCurrentRadios2",
        name: "heatingCurrentRadios",label:"pallet stove"
    }, {id: "heatingCurrentRadios3", name: "heatingCurrentRadios", label:"heat pump (splitter)"}
]
const heatingPlannedRadios = [
    {id: "heatingPlannedRadios1", name: "heatingPlannedRadios"}, {
        id: "heatingPlannedRadios2",
        name: "heatingPlannedRadios"
    }, {id: "heatingPlannedRadios3", name: "heatingPlannedRadios"}
]
const DHWCurrentRadios = [
    {id: "DHWCurrentRadios1", name: "DHWCurrentRadios", label: "no device"}, {
        id: "DHWCurrentRadios2",
        name: "DHWCurrentRadios",label: "electric boiler"
    }, {id: "DHWCurrentRadios3", name: "DHWCurrentRadios", label: "gas burner"},
    {id: "DHWCurrentRadios4", name: "DHWCurrentRadios", label: "heat pump"}

]
const DHWPlannedRadios = [
    {id: "DHWPlannedRadios1", name: "DHWPlannedRadios"}, {
        id: "DHWPlannedRadios2",
        name: "DHWPlannedRadios"
    }, {id: "DHWPlannedRadios3", name: "DHWPlannedRadios"},
    {id: "DHWPlannedRadios4", name: "DHWPlannedRadios"}
]
const envelopeCurrentCheckbox=[
    {id: "envelopCurrentCheckbox1", name: "envelopeCurrentCheckbox1", label: "insul. walls"},
    {id: "envelopeCurrentCheckbox2", name: "envelopeCurrentCheckbox2", label: "insul. roof"},
    {id: "envelopeCurrentCheckbox3", name: "envelopeCurrentCheckbox3", label: "insul. floor"}
]
const envelopePlannedCheckbox=[
    {id: "envelopePlannedCheckbox1", name: "envelopePlannedCheckbox1"},
    {id: "envelopePlannedCheckbox2", name: "envelopePlannedCheckbox2"},
    {id: "envelopePlannedCheckbox3", name: "envelopePlannedCheckbox3"}
]

function EquipmentSetup() {
    return (
        <Card style={{width: '35rem'}}>
            <Card.Header>
                Equipment Setup
            </Card.Header>
            <Card.Body>
                <Row className="ml-2 mb-3">
                    <Col sm={2}><Row></Row></Col>
                    <Col sm={3} className="center">Current</Col>
                    <Col sm={3} className="center">Planned</Col>
                    <Col sm={4} className="center">Extended Setup</Col>

                </Row>
                <EquipmentRadiosBox currentRadios={heatingCurrentRadios} plannedRadios={heatingPlannedRadios}/>
                <EquipmentRadiosBox currentRadios={DHWCurrentRadios} plannedRadios={DHWPlannedRadios}/>
                <EquipmentCheckboxBox currentCheckbox={envelopeCurrentCheckbox} plannedCheckbox={envelopePlannedCheckbox}/>
            </Card.Body>
        </Card>)
}

export default EquipmentSetup