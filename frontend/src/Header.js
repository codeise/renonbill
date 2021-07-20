import React from 'react'
import Row from "react-bootstrap/Row";
import {Col, Image, Button} from "react-bootstrap";
import ComboBox from "./ComboBox";

function Header(props) {
    return (
        <Row className="mb-1">
            <Button variant="link" className="logOut-label" onClick={() => window.location.href="/logout"}>Log out</Button>

            <Col>
                <div className="d-flex">
                    <div className="small-combobox">
                        {props.comboboxVisible ?
                            <ComboBox
                                options={["MJ/m2", "MJ", "kWh/m2", "kWh"]}/>
                            : ""}
                    </div>
                </div>
            </Col>
            <Col>
                <Row>
                    <Col sm="3"></Col>
                    <Col sm="5">
                    </Col>
                    <Col sm="4" className="center"> <Image src="/renonbill_logo.png"
                                                           className="rb-logo"/>
                    </Col>
                </Row>
            </Col>
        </Row>
    )
}

export default Header