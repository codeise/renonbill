import React from "react"
import Card from "react-bootstrap/Card";
import EquipmentBox from "./EquipmentBox";

const heatingCurrentRadios = [
    {id: "burnerRadios1", name: "burnerRadios",label:"burner"}, {
        id: "pelletStove1",
        name: "pelletStove",label:"pallet stove"
    }, {id: "heatPump1", name: "heatPump", label:"heat pump (splitter)"}
]
const heatingPlannedRadios = [
    {id: "burnerRadios2", name: "burnerRadios"}, {
        id: "pelletStove2",
        name: "pelletStove"
    }, {id: "heatPump2", name: "heatPump"}
]
const DHWCurrentRadios = [
    {id: "noDevice1", name: "noDevice", label: "no device"}, {
        id: "electricBoiler1",
        name: "electricBoiler",label: "electric boiler"
    }, {id: "gasBurner1", name: "gasBurner", label: "gas burner"},
    {id: "DHWheatPump1", name: "DHWheatPump", label: "heat pump"}

]
const DHWPlannedRadios = [
    {id: "noDevice2", name: "noDevice"}, {
        id: "electricBoiler2",
        name: "electricBoiler"
    }, {id: "gasBurner2", name: "gasBurner"},
    {id: "DHWheatPump2", name: "DHWheatPump"}
]


function EquipmentSetup() {
    return (
        <Card style={{width: '35rem'}}>
            <Card.Header>
                Equipment Setup
            </Card.Header>
            <Card.Body>
                <EquipmentBox currentRadios={heatingCurrentRadios} plannedRadios={heatingPlannedRadios}/>
                <EquipmentBox currentRadios={DHWCurrentRadios} plannedRadios={DHWPlannedRadios}/>
            </Card.Body>
        </Card>)
}

export default EquipmentSetup