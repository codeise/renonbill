import React from "react"
import {Col} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import Card from "react-bootstrap/Card";
import {getPropsAreEqualFunction} from "./commonFunctions";
import Form from "react-bootstrap/Form";


function getVarsFromState(state, prefix) {
    return {
        headerLabel: state[prefix + "headerLabel"],
        subHeaderLabel: state[prefix + "subHeaderLabel"],
    }
}

function getPrefix(prefix = null) {
    return "Erv_"
}

const ErvTab = React.memo(function (props) {

    return (
        <div>
            <Card>
                <Card.Body>
                    <Row>
                        <Col sm="6">
                            <Form.Label>Header</Form.Label>

                        </Col>
                        <Col sm="6">

                        </Col>
                    </Row>

                </Card.Body>
            </Card>
        </div>
    )
}, getPropsAreEqualFunction(getVarsFromState, getPrefix))

export default ErvTab