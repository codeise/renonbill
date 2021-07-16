import React, {useEffect, useState} from "react"
import Row from "react-bootstrap/Row";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import {Col} from "react-bootstrap";
import ComboBox from "./ComboBox";
import ToggleButtonGroup from "./ToggleButtonGroup";
import {fetch} from "./commonFunctions";

function EditCase(props) {
    const prefix = props.prefix + "EditCase_";
    const case_info_constants = props.state[prefix + "case_info_constants"];

    const [selectedCountry, setSelectedCountry] = useState("");

    function fetchCaseConstants() {
        return fetch('http://127.0.0.1:8000/api/case_info_constants/' + localStorage.getItem("user_id"), "GET", {}, props.dispatch,
            prefix + "case_info_constants")
    }

    useEffect(() => {
        if (props.dispatch) fetchCaseConstants()
    }, [props.dispatch])

    useEffect(() => {
        if (case_info_constants.data.countries) {
            setSelectedCountry(case_info_constants.data.countries[0])
        }
        console.log(case_info_constants)
    }, [case_info_constants])

    return (
        <Card style={{width: '30rem'}}>
            <Card.Header>
                <ToggleButtonGroup/>
            </Card.Header>
            <Card.Body>
                <Form>
                    <Form.Group as={Row} controlId="formBasicEmail">
                        <Form.Label column sm="4" className="pr-0 pt-0">
                            Country
                        </Form.Label>
                        <Col sm="8">
                            <ComboBox controlId="countries_combobox" onChange={c => setSelectedCountry(c.target.value)}
                                      options={case_info_constants.data.countries || []}/>
                        </Col>
                    </Form.Group>
                    <Form.Group as={Row} controlId="formBasicEmail">
                        <Form.Label column sm="4" className="pr-0 pt-0">
                            City
                        </Form.Label>
                        <Col sm="8">
                            <ComboBox options={case_info_constants.data.cities && selectedCountry !== "" ?
                                                case_info_constants.data.cities[selectedCountry] : []}/>
                        </Col>
                    </Form.Group>
                    <Form.Group as={Row} controlId="formBasicEmail">
                        <Form.Label column sm="4" className="pr-0 pt-0">
                            Building Type
                        </Form.Label>
                        <Col sm="5">
                            <ComboBox options={case_info_constants.data.building_types || []}/>
                        </Col>
                        <Col sm="3">
                            <Form.Control size="sm" type="text" placeholder="Num"/>
                        </Col>
                    </Form.Group>
                    <Form.Group as={Row} controlId="formBasicEmail">
                        <Form.Label column sm="4" className="pr-0 pt-0">
                            Floor Position
                        </Form.Label>
                        <Col sm="8">
                            <ComboBox options={["mid", "top", "ground"]}/>
                        </Col>
                    </Form.Group>
                    <Form.Group as={Row} controlId="formBasicEmail">
                        <Form.Label column sm="4" className="pr-0 pt-0">
                            Building Year
                        </Form.Label>
                        <Col sm="8">
                            <ComboBox options={case_info_constants.data.building_years || []}/>
                        </Col>
                    </Form.Group>
                    <Form.Group as={Row} controlId="formBasicEmail">
                        <Form.Label column sm="4" className="pr-0 pt-0">
                            Floor(plant) Area
                        </Form.Label>
                        <Col sm="8">
                            <Form.Control size="sm" type="text" placeholder="Area"/>
                        </Col>
                    </Form.Group>
                    <Form.Group as={Row} controlId="formBasicEmail">
                        <Form.Label column sm="5" className="pr-0 pt-0">
                            Thermal Transmittance
                        </Form.Label>
                        <Col sm="7">
                            <Form.Check aria-label="option 1"/>
                        </Col>
                    </Form.Group>
                </Form>

            </Card.Body>
        </Card>
    )
}

export default EditCase