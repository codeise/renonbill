import React, {useEffect} from 'react'
import Row from "react-bootstrap/Row";
import {Col, Image, Button} from "react-bootstrap";
import ComboBox from "./ComboBox";
import {dispatchSetField, fetch, getKeyByValue, getKeys, getValues} from "./commonFunctions";
import {editProjectParams} from "./Services/Project";
import {fetchConsumptionData} from "./CoreFunctions";

function Header(props) {
    const prefix = "Header_"
    const dispatch = props.dispatch
    const state = props.state
    const project_params = state["Project_params"]
    const cases = props.state["Project_cases"]
    const unit_options = props.state[prefix + "unitOptions"] ? props.state[prefix + "unitOptions"].data : []
    const unit_option = project_params.unit_option

    useEffect(() => {
        fetch("http://127.0.0.1:8000/api/unit_options/", "GET", null, dispatch, prefix + "unitOptions")
    }, [dispatch, prefix])

    function onChangeUnit(e) {
        const new_unit_option = getKeyByValue(unit_options, e.target.value)
        editProjectParams(props.project_id, {...project_params, unit_option: new_unit_option})
            .then(r => {
                let case_ids
                if (cases.selectedCount > 0) {
                    case_ids = cases.selected.map(row => row.id)
                } else {
                    case_ids = null
                }
                fetchConsumptionData(dispatch, props.project_id, case_ids)
            })
        dispatchSetField(dispatch, "Project_params", "unit_option", new_unit_option)
    }

    return (
        <Row className="mb-1">
            <Button variant="link" className="logOut-label" onClick={() => window.location.href = "/logout"}>Log
                out</Button>

            <Col>
                <div className="d-flex">
                    <div className="small-combobox">
                        {props.comboboxVisible && unit_options ?
                            <ComboBox value={unit_options[unit_option]} options={getValues(unit_options)}
                                      onChange={onChangeUnit}/>
                            : ""}
                    </div>
                </div>
            </Col>
            <Col>
                <Row>
                    <Col sm="3"> </Col>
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