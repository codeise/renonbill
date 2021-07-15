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
    const current_user = props.state ? props.state[prefix + "current_user"] : null;

    const [constants, setConstants] = useState({});

    function fetchCurrentUser() {
        return fetch('http://127.0.0.1:8000/api/users/' + localStorage.getItem("user_id"), "GET", {}, props.dispatch,
            prefix + "current_user")
    }

    useEffect(() => {
        if (props.dispatch) fetchCurrentUser()
    }, [props.dispatch])

    useEffect(() => {
            console.log(current_user)
            // const constants = current_user.data.constants;
            // const cities = [];
            // const countries = constants.city_climate.map(c => {
            //     cities[c.country] = c.city;
            //     return c.country;
            // });
            // setConstants({
            //     countries: countries,
            //     cities: cities,
            // })
    }, [current_user])

    return (
        constants ? <Card style={{width: '30rem'}}>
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
                            <ComboBox
                                options={constants.countries ? constants.countries : []}/>
                        </Col>
                    </Form.Group>
                    <Form.Group as={Row} controlId="formBasicEmail">
                        <Form.Label column sm="4" className="pr-0 pt-0">
                            City
                        </Form.Label>
                        <Col sm="8">
                            <ComboBox options={constants.cities ? constants.cities : []}/>
                        </Col>
                    </Form.Group>
                    <Form.Group as={Row} controlId="formBasicEmail">
                        <Form.Label column sm="4" className="pr-0 pt-0">
                            Building Type
                        </Form.Label>
                        <Col sm="5">
                            <ComboBox options={["apartment", "flat"]}/>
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
                            <ComboBox options={["mid", "top"]}/>
                        </Col>
                    </Form.Group>
                    <Form.Group as={Row} controlId="formBasicEmail">
                        <Form.Label column sm="4" className="pr-0 pt-0">
                            Building Year
                        </Form.Label>
                        <Col sm="8">
                            <ComboBox options={["1991-2005", "2006-2021"]}/>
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
        </Card> : null
    )
}

export default EditCase