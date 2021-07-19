import React, {useEffect, useState} from "react"
import Row from "react-bootstrap/Row";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import {Col} from "react-bootstrap";
import ComboBox from "./ComboBox";
import {fetch, getErrorsHTML} from "./commonFunctions";
import Button from "react-bootstrap/Button";
import {keyValueUpdateAction, prefixUpdateAction} from "./actions";
import {deleteCase, deselectAllCases, editCase, fetchCases, validateCase} from "./Services/Case";
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

function EditCase(props) {
    const MySwal = withReactContent(Swal)

    const prefix = props.prefix + "EditCase_";
    const caseInfoConstants = props.state[prefix + "caseInfoConstants"];
    const temporaryCase = props.state[prefix + "temporaryCase"];
    const {
        country,
        city,
        buildingType,
        numberOfApartments,
        numberOfFloors,
        floorPosition,
        buildingYear,
        floorPlantArea,
        bareWallTrans,
        bareRoofTrans,
        bareFloorTrans,
        svRatio,
        height,
        shape,
        volume
    } = temporaryCase;
    const caseToEdit = props.caseToEdit;
    const inputsDisabled = caseToEdit === null;

    const [thermalTransmittanceOn, setThermalTransmittanceOn] = useState(false)
    const [errors, setErrors] = useState({});

    function fetchCaseConstants() {
        return fetch('http://127.0.0.1:8000/api/case_info_constants/' + localStorage.getItem("user_id"),
            "GET", {}, props.dispatch, prefix + "caseInfoConstants")
    }

    function dispatchSetField(field_name, value) {
        return props.dispatch(prefixUpdateAction(prefix + "temporaryCase", {[field_name]: value}))
    }

    function loadCaseToEditInput() {
        if (caseToEdit) {
            props.dispatch(prefixUpdateAction(prefix + "temporaryCase", caseToEdit.common_params))
        }
    }

    function onChangeCountry(country, state, dispatch) {
        const caseInfoConstants = state["Project_EditCase_caseInfoConstants"];
        if (caseInfoConstants.data[country]) {
            dispatch(prefixUpdateAction("Project_EditCase_temporaryCase", {
                country: country,
                city: caseInfoConstants.data[country]['cities'][0],
                buildingType: caseInfoConstants.data[country]['building_types'][0],
                buildingYear: caseInfoConstants.data[country]['building_years'][0],
            }))
        }
    }

    function loadDefaultInput(state, dispatch) {
        const caseInfoConstants = state["Project_EditCase_caseInfoConstants"];
        if (caseInfoConstants.data) {
            onChangeCountry(Object.keys(caseInfoConstants.data)[0], state, dispatch)
        }
    }

    useEffect(() => {
        if (props.dispatch) fetchCaseConstants()
    }, [props.dispatch])

    useEffect(() => {
        console.log("caseToEdit", caseToEdit)
        loadCaseToEditInput()
    }, [caseToEdit])

    useEffect(() => {
        loadDefaultInput(props.state, props.dispatch)
    }, [caseInfoConstants])

    function onClickSave(e) {
        const errors = validateCase(temporaryCase)
        if (Object.keys(errors).length === 0) {
            setErrors({})
            editCase(caseToEdit.id, caseToEdit.project_id, temporaryCase).then(r => {
                if (r.status !== 200) {
                    MySwal.fire({
                        title: "Errors occurred!",
                        html: getErrorsHTML(r.data)
                    })
                } else {
                    fetchCases(caseToEdit.project_id, props.dispatch)
                        .then(() => {
                            deselectAllCases(props.dispatch)
                            loadDefaultInput(props.state, props.dispatch)
                            props.dispatch(keyValueUpdateAction("Project_lastAddedCaseID", null))
                        })
                }
            })
        } else {
            setErrors(errors)
        }
    }

    function onClickCancel(e) {
        deselectAllCases(props.dispatch)
        loadDefaultInput(props.state, props.dispatch)
        const lastAddedCaseID = props.state["Project_lastAddedCaseID"];
        if (lastAddedCaseID) {
            deleteCase(lastAddedCaseID).then(r => {
                props.dispatch(keyValueUpdateAction("Project_lastAddedCaseID", null))
                fetchCases(caseToEdit.project_id, props.dispatch)
            })
        }
    }

    return (
        <Card style={{width: '100%', backgroundColor: '#fffffff2'}} className="small-border-radius">
            <Card.Header className="my-card-header bold-headers">
                Case details
            </Card.Header>
            <Card.Body>
                <Form className="font-size-95">
                    <Form.Group as={Row}>
                        <Form.Label column sm="4" className="pr-0 pt-0">
                            Country
                        </Form.Label>
                        <Col sm="8">
                            <ComboBox disabled={inputsDisabled}
                                      onChange={e => onChangeCountry(e.target.value, props.state, props.dispatch)}
                                      value={country}
                                      options={caseInfoConstants.data ? Object.keys(caseInfoConstants.data) : []}/>

                        </Col>
                    </Form.Group>
                    <Form.Group as={Row}>
                        <Form.Label column sm="4" className="pr-0 pt-0">
                            City
                        </Form.Label>
                        <Col sm="8">
                            <ComboBox disabled={inputsDisabled}
                                      onChange={e => dispatchSetField("city", e.target.value)}
                                      value={city}
                                      options={caseInfoConstants.data[country] ? caseInfoConstants.data[country].cities : []}/>
                        </Col>
                    </Form.Group>
                    <Form.Group as={Row}>
                        <Form.Label column sm="4" className="pr-0 pt-0">
                            Building Type
                        </Form.Label>
                        <Col sm="5">
                            <ComboBox disabled={inputsDisabled}
                                      onChange={e => dispatchSetField("buildingType", e.target.value)}
                                      value={buildingType}
                                      options={caseInfoConstants.data[country] ? caseInfoConstants.data[country].building_types : []}/>
                        </Col>

                        <Col sm="3">
                            <Form.Control disabled={inputsDisabled} value={numberOfApartments}
                                          onChange={e => dispatchSetField("numberOfApartments", e.target.value)}
                                          size="sm" type="number" min={0} placeholder="Num"/>
                        </Col>
                    </Form.Group>
                    <Form.Group as={Row}>
                        <Form.Label column sm="4" className="pr-0 pt-0">
                            Floor Position
                        </Form.Label>
                        <Col sm="8">
                            <ComboBox disabled={inputsDisabled}
                                      onChange={e => dispatchSetField("floorPosition", e.target.value)}
                                      value={floorPosition} options={["mid", "top", "ground"]}/>
                        </Col>
                    </Form.Group>

                    <Form.Group as={Row}>
                        <Form.Label column sm="4" className="pr-0 pt-0">
                            Building Year
                        </Form.Label>
                        <Col sm="8">
                            <ComboBox disabled={inputsDisabled}
                                      onChange={e => dispatchSetField("buildingYear", e.target.value)}
                                      value={buildingYear}
                                      options={caseInfoConstants.data[country] ? caseInfoConstants.data[country].building_years : []}/>
                        </Col>
                    </Form.Group>
                    <Form.Group as={Row}>
                        <Form.Label column sm="4" className="pr-0 pt-0">
                            Floor(plant) Area
                        </Form.Label>
                        <Col sm="8">
                            <Form.Control disabled={inputsDisabled} value={floorPlantArea}
                                          onChange={e => dispatchSetField("floorPlantArea", e.target.value)}
                                          size="sm" type="number" min={0} placeholder="Area"/>
                        </Col>
                    </Form.Group>

                    <Form.Group as={Row}>
                        <Col sm="6">
                            {buildingType === "multistorey" ? <div className="d-flex flex-row-reverse">
                                <div style={{width: "50px"}} className="ml-2 mr-3">
                                    <Form.Control disabled={inputsDisabled} value={numberOfFloors}
                                                  onChange={e => dispatchSetField("numberOfFloors", e.target.value)}
                                                  className="input-style"
                                                  size="sm" type="text" placeholder="0"/>
                                </div>
                                <Form.Label className="pr-0 pt-0">
                                    Num of Floors
                                </Form.Label>
                            </div> : null}
                        </Col>
                        <Col sm="6">
                            <div className="d-flex flex-row-reverse">
                                <div style={{width: "50px"}} className="ml-2">
                                    <Form.Control disabled={true} className="input-style" size="sm" type="text"
                                                  value={volume || ""}/>
                                </div>
                                <Form.Label className="pr-0 pt-0">
                                    Vol
                                </Form.Label>
                                <div style={{width: "50px"}} className="ml-2 mr-3">
                                    <Form.Control disabled={true} className="input-style" size="sm" type="text"
                                                  value={shape || ""}/>
                                </div>
                                <Form.Label className="pr-0 pt-0">
                                    Shape
                                </Form.Label>
                            </div>
                        </Col>
                    </Form.Group>
                    <Form.Group as={Row}>
                        <Col sm="7" className="mt-2">
                            <Form.Check checked={thermalTransmittanceOn}
                                        onChange={e => setThermalTransmittanceOn(e.target.checked)}
                                        disabled={inputsDisabled}
                                        label="Thermal Transmittance"/>
                        </Col>
                    </Form.Group>
                    {thermalTransmittanceOn ? <div>
                        <Form.Group as={Row}>
                            <Form.Label column sm="4" className="pr-0 pt-0">
                                Bare Wall trans
                            </Form.Label>
                            <Col sm="2">
                                <div style={{width: "50px"}}>
                                    <Form.Control disabled={inputsDisabled} value={bareWallTrans}
                                                  onChange={e => dispatchSetField("bareWallTrans", e.target.value)}
                                                  className="input-style" size="sm" type="number" step={0.01} min={0}/>
                                </div>
                            </Col>
                            <Col sm="6" className="d-flex flex-row-reverse">
                                <div style={{width: "50px"}} className="ml-4">
                                    <Form.Control disabled={inputsDisabled} value={svRatio}
                                                  onChange={e => dispatchSetField("svRatio", e.target.value)}
                                                  className="input-style" size="sm" type="number" step={0.01} min={0}/>
                                </div>
                                <Form.Label className="pr-0 pt-0">
                                    S/V ratio
                                </Form.Label>
                            </Col>
                        </Form.Group>
                        <Form.Group as={Row}>
                            <Form.Label column sm="4" className="pr-0 pt-0">
                                Bare Roof trans
                            </Form.Label>
                            <Col sm="2">
                                <div style={{width: "50px"}}>
                                    <Form.Control disabled={inputsDisabled} value={bareRoofTrans}
                                                  onChange={e => dispatchSetField("bareRoofTrans", e.target.value)}
                                                  className="input-style" size="sm" type="number" step={0.01} min={0}/>
                                </div>
                            </Col>
                            <Col sm="6" className="d-flex flex-row-reverse">
                                <div style={{width: "50px"}} className="ml-4">
                                    <Form.Control disabled={inputsDisabled} value={height}
                                                  onChange={e => dispatchSetField("height", e.target.value)}
                                                  className="input-style" size="sm" type="number" step={0.01} min={0}/>
                                </div>
                                <Form.Label className="pr-0 pt-0">
                                    h
                                </Form.Label>
                            </Col>
                        </Form.Group>
                        <Form.Group as={Row}>
                            <Form.Label column sm="4" className="pr-0 pt-0">
                                Bare Floor trans
                            </Form.Label>
                            <Col sm="8">
                                <div style={{width: "50px"}}>
                                    <Form.Control disabled={inputsDisabled} value={bareFloorTrans}
                                                  onChange={e => dispatchSetField("bareFloorTrans", e.target.value)}
                                                  className="input-style" size="sm" type="number" step={0.01} min={0}/>
                                </div>
                            </Col>
                        </Form.Group>
                    </div> : null}
                </Form>
                <div>
                    {
                        Object.keys(errors).map((key, index) => <p>{key}: {errors[key]}</p>)
                    }
                </div>

                <Button disabled={inputsDisabled} onClick={onClickCancel} variant="danger">Cancel</Button>
                <Button disabled={inputsDisabled} onClick={onClickSave} variant="success">Save</Button>
            </Card.Body>
        </Card>
    )
}

export default EditCase