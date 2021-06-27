import React from "react"
import Card from "react-bootstrap/Card";
import EquipmentBox from "./EquipmentBox";

const heatingCurrentRadios = [
    {id: "burnerRadios1", name: "burnerRadios"}, {
        id: "pelletStove1",
        name: "pelletStove"
    }, {id: "heatPump1", name: "heatPump"}
]
const heatingPlannedRadios = [
    {id: "burnerRadios2", name: "burnerRadios"}, {
        id: "pelletStove2",
        name: "pelletStove"
    }, {id: "heatPump2", name: "heatPump"}
]


function EquipmentSetup() {
    return (
        <Card style={{width: '35rem'}}>
            <Card.Header>
                Equipment Setup
            </Card.Header>
            <Card.Body>
                <EquipmentBox currentRadios={heatingCurrentRadios} plannedRadios={heatingPlannedRadios}/>
            </Card.Body>
        </Card>)
}

export default EquipmentSetup