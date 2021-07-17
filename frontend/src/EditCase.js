import React, {useEffect, useState} from "react"
import Row from "react-bootstrap/Row";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import {Col, ToggleButton} from "react-bootstrap";
import ComboBox from "./ComboBox";
import ToggleButtonGroup from "./ToggleButtonGroup";
import {fetch} from "./commonFunctions";
import Button from "react-bootstrap/Button";
import {validate} from "./Services/constants";

function EditCase(props) {
    const prefix = props.prefix + "EditCase_";
    const case_info_constants = props.state[prefix + "case_info_constants"];
    const inputsDisabled = props.state.Project_cases.selectedCount > 1;

    const [country, setCountry] = useState("")
    const [city, setCity] = useState("")
    const [buildingType, setBuildingType] = useState("")
    const [buildingYear, setBuildingYear] = useState("")
    const [temporaryEditCase, setTemporaryEditCase] = useState(props.case);
    const [errors, setErrors] = useState({});

    const errorsExist = Object.keys(errors).length > 0

    function fetchCaseConstants() {
        return fetch('http://127.0.0.1:8000/api/case_info_constants/' + localStorage.getItem("user_id"), "GET", {}, props.dispatch,
            prefix + "case_info_constants")
    }

    useEffect(() => {
        if (props.dispatch) fetchCaseConstants()
    }, [props.dispatch])

    useEffect(() => {
        if (case_info_constants.data) {
            setCountry(Object.keys(case_info_constants.data)[0])
        }
    }, [case_info_constants])

    function onClickSave(e) {
        const errors = validate(temporaryEditCase)
        if (errors.length === 0) {
            // fetch()
        } else {
            setErrors(errors)
        }
    }

    function onClickCancel(e) {

    }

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
                            <ComboBox disabled={inputsDisabled}
                                      onChange={e => setCountry(e.target.value)}
                                      value={country}
                                      options={case_info_constants.data ? Object.keys(case_info_constants.data) : []}/>

                        </Col>
                    </Form.Group>
                    <Form.Group as={Row} controlId="formBasicEmail">
                        <Form.Label column sm="4" className="pr-0 pt-0">
                            City
                        </Form.Label>
                        <Col sm="8">
                            <ComboBox disabled={inputsDisabled}
                                      onChange={e => setCity(e.target.value)}
                                      value={city}
                                      options={case_info_constants.data[country] ? case_info_constants.data[country].cities : []}/>
                        </Col>
                    </Form.Group>
                    <Form.Group as={Row} controlId="formBasicEmail">
                        <Form.Label column sm="4" className="pr-0 pt-0">
                            Building Type
                        </Form.Label>
                        <Col sm="5">
                            <ComboBox disabled={inputsDisabled}
                                      onChange={e => setBuildingType(e.target.value)}
                                      value={buildingType}
                                      options={case_info_constants.data[country] ? case_info_constants.data[country].building_types : []}/>
                        </Col>
                        <Col sm="3">
                            <Form.Control disabled={inputsDisabled} size="sm" type="text" placeholder="Num"/>
                        </Col>
                    </Form.Group>
                    <Form.Group as={Row} controlId="formBasicEmail">
                        <Form.Label column sm="4" className="pr-0 pt-0">
                            Floor Position
                        </Form.Label>
                        <Col sm="8">
                            <ComboBox disabled={inputsDisabled} options={["mid", "top", "ground"]}/>
                        </Col>
                    </Form.Group>
                    <Form.Group as={Row} controlId="formBasicEmail">
                        <Form.Label column sm="4" className="pr-0 pt-0">
                            Building Year
                        </Form.Label>
                        <Col sm="8">
                            <ComboBox disabled={inputsDisabled}
                                      onChange={e => setBuildingYear(e.target.value)}
                                      value={buildingYear}
                                      options={case_info_constants.data[country] ? case_info_constants.data[country].building_years : []}/>
                        </Col>
                    </Form.Group>
                    <Form.Group as={Row} controlId="formBasicEmail">
                        <Form.Label column sm="4" className="pr-0 pt-0">
                            Floor(plant) Area
                        </Form.Label>
                        <Col sm="8">
                            <Form.Control disabled={inputsDisabled} size="sm" type="text" placeholder="Area"/>
                        </Col>
                    </Form.Group>
                    <Form.Group as={Row} controlId="formBasicEmail">
                        <Form.Label column sm="5" className="pr-0 pt-0">
                            Thermal Transmittance
                        </Form.Label>
                        <Col sm="7">
                            <Form.Check disabled={inputsDisabled} aria-label="option 1"/>
                        </Col>
                    </Form.Group>
                </Form>
                <Button disabled={inputsDisabled} onClick={onClickCancel} variant="danger">Cancel</Button>
                <Button disabled={errorsExist || inputsDisabled} onClick={onClickSave} variant="success">Save</Button>
            </Card.Body>
        </Card>
    )
}

export default EditCase