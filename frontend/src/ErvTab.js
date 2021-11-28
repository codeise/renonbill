import React, {useEffect} from "react"
import {Col} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import Card from "react-bootstrap/Card";
import {getPropsAreEqualFunction} from "./commonFunctions";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import CasesTable from "./CasesTable";
import {prefixUpdateAction} from "./actions";
import TextInputControl from "./TextInputControl";

function getVarsFromState(state, prefix) {
    return {
        params: state[prefix + "params"],
        project_cases: state["Project_CasesTable_cases"],
        project_params: state["Project_params"],
        cases: state[prefix + "CasesTable_cases"],
        cases_table_disabled: state[prefix + "CasesTable_disabled"],
    }
}

function getPrefix(prefix = null) {
    return "Erv_"
}

const ErvTab = React.memo(function (props) {
    const prefix = getPrefix()
    const state = getVarsFromState(props.state, prefix)
    const {dispatch, project_id} = props
    const {params, project_cases, project_params} = state
    const {time_horizon_years} = project_params //vita
    const setParam = (key, value) => {
        dispatch(prefixUpdateAction(prefix + "params", {[key]: value}))
    }

    useEffect(() => {
        dispatch(prefixUpdateAction(prefix + "CasesTable_cases",
            {...project_cases, data: project_cases.data}))
    }, [project_cases])

    function getField(label = null, alias = null, isInteger = null, min = null, max = null,
                      sub_label = null, className = null, style = null, label_className = null,
                      disabled = false, value = null, sub_label_className) {
        let input_props = {min: min, max: max};
        if (isInteger !== null) input_props["isInteger"] = isInteger;
        if (value !== null) input_props["value"] = value;

        return <Form.Group as={Row} style={style ?? {}} className={className ?? ""}>
            <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                <div className={"font-weight-bold mr-2 " + (label_className ?? "")}>{label ?? ""}</div>
                {sub_label ? <div className={"font-size-85 " + (sub_label_className ?? "")}>{sub_label}</div> : null}
            </Form.Label>
            <Col sm="6">
                <TextInputControl value={alias ? params[alias] : ""} {...input_props} disabled={disabled}
                                  onValChange={(v, id) => alias ? setParam(alias, v) : () => {
                                  }}/>
            </Col>
        </Form.Group>
    }

    function getOutputField(label, sub_label, value, className = null, style = null) {
        return getField(label, null, null, null, null, sub_label,
            className, style, "erv-result", true, value, "erv-sub-result")
    }

    function getCalculateButton() {
        return <Form.Group as={Row}>
            <Col sm="12">
                <Button className="fa-small-button rb-button rb-purple-button float-right"
                        onClick="">
                    Calculate
                </Button>
            </Col>
        </Form.Group>
    }

    return (
        <div>
            <Row>
                <Col sm="12">
                    <Card className="mt-4">
                        <CasesTable state={props.state} dispatch={dispatch} singular_selection={true}
                                    prefix={prefix} project_id={project_id} disableUI={true}/>
                    </Card>
                </Col>
                <Col sm="6" className="mt-3">
                    <Card className="h-100">
                        <Card.Body>
                            <Form className="font-size-95">
                                {getField("Average Calculation Years", "obf1_avg_calc_years", true,
                                    1, time_horizon_years)}
                                {getField("Tenure,", "obf1_tenure", true, 1, null,
                                    "years")}
                                {getField("Utility WACC", "obf1_utility_WACC", false, 0, null,
                                    null, "mb-2")}
                                {getField(null, null, null, null, null,
                                    null, "mb-2", {visibility: 'hidden'})}

                                {getCalculateButton()}

                                {getOutputField("Bill Savings,", "12 Years", 2, "mt-3")}
                                {getOutputField(" OnBill Amount,", "€ / month", 2, "mt-3")}
                            </Form>
                        </Card.Body>
                    </Card>

                </Col>
                <Col sm="6" className="mt-3">
                    <Card>
                        <Card.Body>
                            <Form className="font-size-95">
                                {getField("Average Calculation Years", "obf2_avg_calc_years", true,
                                    1, time_horizon_years)}
                                {getField("Golden rule", "obf2_golden_rule", false, 0, 100)}
                                {getField("Utility WACC", "obf2_utility_WACC", false, 0, null)}
                                {getField("OnBill Amount,", "obf2_onBill_amount", false, 1, null,
                                    "€ / month / dwill", "mt-3 mb-2")}

                                {getCalculateButton()}

                                {getOutputField("Bill Savings,", "12 Years / 5 dwill", 2, "mt-3")}
                                {getOutputField("Max OnBill,", "€ / month / dwill", 2, "mt-3")}
                                {getOutputField("Tenure,", "years", 2, "mt-3")}
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
            <Row className="mt-3">
                <Col sm="6">
                    <Card className="h-100">
                        <Card.Body>
                            <Form className="font-size-95">
                                {getField("Average Calculation Years", "obr1_avg_calc_years", true,
                                    1, time_horizon_years)}
                                {getField("Tenure,", "obr1_tenure", true, 1, null,
                                    "years")}
                                {getField("Utility Margin", "obr1_utility_margin", false, 0, null)}
                                {getField("Bank Rate", "obr1_bank_rate", false, 0, null)}
                                {getField(null, null, null, null, null,
                                    null, "mb-2", {visibility: 'hidden'})}

                                {getCalculateButton()}

                                {getOutputField("Invest. Repayment,", "€ / month", 2, "mt-3")}
                                {getOutputField("OB Amount Util", "€ / month", 2, "mt-3")}
                                {getOutputField("OB Amount Bank", "€ / month", 2, "mt-3")}
                                {getOutputField("OnBill Amount", "€ / month", 2, "mt-3")}
                                {getOutputField("Bill Savings,", "12 Years", 2, "mt-3")}
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
                <Col sm="6">
                    <Card>
                        <Card.Body>
                            <Form className="font-size-95">
                                {getField("Average Calculation Years", "obr2_avg_calc_years", true,
                                    1, time_horizon_years)}
                                {getField("Golden rule", "obr2_golden_rule", false, 0, 100)}
                                {getField("Utility Margin", "obr2_utility_margin", false, 0,
                                    null, null, "mt-3 mb-2")}
                                {getField("Bank Rate", "obr2_bank_rate", false, 0, null,
                                    null, "mt-3 mb-2")}
                                {getField("Invest. Repayment,", "obr2_invest_repayment", false, 1, null,
                                    "€ / month", "mt-3")}

                                {getCalculateButton()}

                                {getOutputField("Tenure,", "years", 2)}
                                {getOutputField("OB Amount Util", "€ / month", 2, "mt-3")}
                                {getOutputField("OB Amount Bank", "€ / month", 2, "mt-3")}
                                {getOutputField("OnBill Amount", "€ / month", 2, "mt-3")}
                                {getOutputField("Bill Savings,", "12 Years", 2, "mt-3")}
                                {getOutputField("Max OnBill,", "€ / month / dwill", 2, "mt-3")}
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </div>
    )
}, getPropsAreEqualFunction(getVarsFromState, getPrefix))

export default ErvTab