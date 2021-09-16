import React, {useEffect}  from 'react'
import {useState}  from 'react'
import Row from "react-bootstrap/Row";
import {Col, Image, Button} from "react-bootstrap";
import ComboBox from "./ComboBox";
import {dispatchSetField, fetch, getKeyByValue, getKeys, getPropsAreEqualFunction, getValues} from "./commonFunctions";
import {editProjectParams} from "./Services/Project";
import {fetchConsumptionData} from "./CoreFunctions";
import DiscountRateManagerModal from "./DiscountRateManagerModal";
import {BASE_URL} from "./environment_vars";

function getVarsFromState(state, prefix) {
    return {
        project_params: state["Project_params"],
        project_cases: state["Project_cases"],
        unitOptions: state[prefix + "unitOptions"],
    }
}

function getPrefix(prefix = null) {
    return "Header_"
}

const Header = React.memo(function (props) {
    const prefix = getPrefix()
    const dispatch = props.dispatch
    const state = getVarsFromState(props.state, prefix)
    const project_params = state["project_params"]
    const cases = state["project_cases"]
    const unit_options = state["unitOptions"] ? state["unitOptions"].data : []
    const unit_option = project_params.unit_option

    useEffect(() => {
        fetch(BASE_URL + "api/unit_options/", "GET", null, dispatch, prefix + "unitOptions")
    }, [dispatch, prefix])

    const [showDiscountRate, setShowDiscountRate] = useState(false);
    const handleDiscountRateClose = () => {
        setShowDiscountRate(false)
    }
    const handleDiscountRateShow = () => {
        setShowDiscountRate(true)
    };

    const styles = {
        table: {
            style: {
                backgroundColor: "transparent",
            },
        },
        rows: {
            style: {
                backgroundColor: "transparent",
                minHeight: '26px',
            }
        },
        headCells: {
            style: {
                fontSize: '13px',
                fontWeight: 500,
            },
        },
        headRow: {
            style: {
                backgroundColor: '#e6ebff',
                minHeight: '32px',
            },
        },
        cells: {
            style: {
                backgroundColor: "transparent",
                fontSize: '12px',
            },
        }
    };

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
                    <div className="ml-3"><Button className="rb-button rb-purple-button" onClick={handleDiscountRateShow}>Discount Rate Manager </Button></div>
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
            {
                    showDiscountRate ? <DiscountRateManagerModal handleClose={handleDiscountRateClose}
                                                                         styles={styles}/> : null
            }
        </Row>
    )
}, getPropsAreEqualFunction(getVarsFromState, getPrefix))

export default Header