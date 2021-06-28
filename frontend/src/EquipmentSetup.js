import React from "react"
import Card from "react-bootstrap/Card";
import EquipmentBox from "./EquipmentBox";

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