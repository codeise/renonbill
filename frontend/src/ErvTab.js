import React from "react"
import {Col} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import Card from "react-bootstrap/Card";
import {_parseInputFloat, dispatchSetField, getPropsAreEqualFunction} from "./commonFunctions";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import CasesTable from "./CasesTable";
import {prefixUpdateAction} from "./actions";


function getVarsFromState(state, prefix) {
    return {
        params: state[prefix + "params"],
        cases: state["Project_CasesTable_cases"],
        cases_table_disabled: state["Project_CasesTable_disabled"]
    }
}

function getPrefix(prefix = null) {
    return "Erv_"
}


const ErvTab = React.memo(function (props) {
    const prefix = getPrefix()
    const state = getVarsFromState(props.state, prefix)
    const dispatch = props.dispatch
    const {params} = state
    const selected_cases_ids = state["cases"].selected.map(c => c.id)
    const setParam = (key, value) => {
        dispatch(prefixUpdateAction(prefix + "params", {[key]: value}))

    }
    return (
        <div>
            <Row>
                <Col sm="12">
                    <Card className="mt-4">
                        <CasesTable state={props.state} dispatch={dispatch} project_id={props.project_id}
                                    disableUI={true} prefix={"Project_"}/>
                    </Card>
                </Col>
                <Col sm="6" className="mt-3">
                    <Card className="h-100">
                        <Card.Body>
                            <Form className="font-size-95">
                                <Form.Group as={Row}>
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="font-weight-bold mr-2">Average Calculation Years</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obf1_avg_calc_years"]}
                                                      onChange={e => {
                                                          setParam("obf1_avg_calc_years", e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row}>
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="font-weight-bold mr-2">Tenure,</div>
                                        <div className="font-size-85">years</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obf1_tenure"]}
                                                      onChange={e => {
                                                          setParam("obf1_tenure", e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row} className="mb-2">
                                    <Form.Label column sm="6" className="pr-0 pt-0">
                                        <div className="font-weight-bold">Utility WACC</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obf1_utility_WACC"]}
                                                      onChange={e => {
                                                          setParam("obf1_utility_WACC",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row} className="mb-2" style={{visibility: 'hidden'}}>
                                    <Form.Label column sm="6" className="pr-0 pt-0">
                                        <div className="font-weight-bold"></div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value="2"
                                                      onChange={e => {
                                                          console.log("changed")
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row}>
                                    <Col sm="12">
                                        <Button className="fa-small-button rb-button rb-purple-button float-right"
                                                onClick="">
                                            Calculate
                                        </Button>
                                    </Col>
                                </Form.Group>

                                <Form.Group as={Row} className="mt-3">
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="mr-2 font-weight-bold erv-result">Bill Savings,</div>
                                        <div className="font-size-85">12 Years</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obf1_bill_savings"]}
                                                      onChange={e => {
                                                          setParam("obf1_bill_savings",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row} className="mt-3">
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="mr-2 font-weight-bold erv-result"> OnBill Amount,</div>
                                        <div className="font-size-85">€ / month</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obf1_onBill_amount"]}
                                                      onChange={e => {
                                                          setParam("obf1_onBill_amount",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                            </Form>
                        </Card.Body>
                    </Card>

                </Col>
                <Col sm="6" className="mt-3">
                    <Card>
                        <Card.Body>
                            <Form className="font-size-95">
                                <Form.Group as={Row}>
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="font-weight-bold mr-2">Average Calculation Years</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obf2_avg_calc_years"]}
                                                      onChange={e => {
                                                          setParam("obf2_avg_calc_years",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row}>
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="font-weight-bold">Golden rule</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obf2_golden_rule"]}
                                                      onChange={e => {
                                                          setParam("obf2_golden_rule",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row}>
                                    <Form.Label column sm="6" className="pr-0 pt-0">
                                        <div className="font-weight-bold">Utility WACC</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obf2_utility_WACC"]}
                                                      onChange={e => {
                                                          setParam("obf2_utility_WACC",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row} className="mt-3 mb-2">
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="mr-2 font-weight-bold"> OnBill Amount,</div>
                                        <div className="font-size-85">€ / month / dwill</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obf2_onBill_amount"]}
                                                      onChange={e => {
                                                          setParam("obf2_onBill_amount",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row}>
                                    <Col sm="12">
                                        <Button className="fa-small-button rb-button rb-purple-button float-right"
                                                onClick="">
                                            Calculate
                                        </Button>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row} className="mt-3">
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="mr-2 font-weight-bold erv-result">Bill Savings,</div>
                                        <div className="font-size-85">12 Years / 5 dwill</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obf2_bill_savings"]}
                                                      onChange={e => {
                                                          setParam("obf2_bill_savings",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row} className="mt-3">
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="mr-2 font-weight-bold erv-result">Max OnBill,</div>
                                        <div className="font-size-85">€ / month / dwill</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obf2_max_onBill"]}
                                                      onChange={e => {
                                                          setParam("obf2_max_onBill",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row} className="mt-3">
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="font-weight-bold mr-2 erv-result">Tenure,</div>
                                        <div className="font-size-85">years</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obf2_tenure"]}
                                                      onChange={e => {
                                                          setParam("obf2_tenure",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>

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
                                <Form.Group as={Row}>
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="font-weight-bold mr-2">Average Calculation Years</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obr1_avg_calc_years"]}
                                                      onChange={e => {
                                                          setParam("obr1_avg_calc_years",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row}>
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="font-weight-bold mr-2">Tenure,</div>
                                        <div className="font-size-85">years</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obr1_tenure"]}
                                                      onChange={e => {
                                                          setParam("obr1_tenure",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row} className="mt-3 mb-2">
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="mr-2 font-weight-bold"> Utility Margin</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obr1_utility_margin"]}
                                                      onChange={e => {
                                                          setParam("obr1_utility_margin",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row} className="mt-3 mb-2">
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="mr-2 font-weight-bold"> Bank Rate</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obr1_bank_rate"]}
                                                      onChange={e => {
                                                          setParam("obr1_bank_rate",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row} className="mb-2" style={{visibility: 'hidden'}}>
                                    <Form.Label column sm="6" className="pr-0 pt-0">
                                        <div className="font-weight-bold"></div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value="2"
                                                      onChange={e => {
                                                          console.log("changed")
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row}>
                                    <Col sm="12">
                                        <Button className="fa-small-button rb-button rb-purple-button float-right"
                                                onClick="">
                                            Calculate
                                        </Button>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row} className="mt-3">
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="mr-2 erv-sub-result">Invest. Repayment,</div>
                                        <div className="font-size-85">€ / month</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obr1_invest_repayment"]}
                                                      onChange={e => {
                                                          setParam("obr1_invest_repayment",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row} className="mt-3">
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="mr-2 erv-sub-result">OB Amount Util</div>
                                        <div className="font-size-85">€ / month</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obr1_amount_util"]}
                                                      onChange={e => {
                                                          setParam("obr1_amount_util",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row} className="mt-3">
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="mr-2 erv-sub-result">OB Amount Bank</div>
                                        <div className="font-size-85">€ / month</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obr1_amount_bank"]}
                                                      onChange={e => {
                                                          setParam("obr1_amount_bank",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row} className="mt-3">
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="mr-2 font-weight-bold erv-result">OnBill Amount</div>
                                        <div className="font-size-85">€ / month</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obr1_onBill_amount"]}
                                                      onChange={e => {
                                                          setParam("obr1_onBill_amount",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row} className="mt-3">
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="mr-2 font-weight-bold erv-result">Bill Savings,</div>
                                        <div className="font-size-85">12 Years</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obr1_bill_savings"]}
                                                      onChange={e => {
                                                          setParam("obr1_bill_savings",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>

                            </Form>
                        </Card.Body>
                    </Card>

                </Col>
                <Col sm="6">
                    <Card>
                        <Card.Body>
                            <Form className="font-size-95">
                                <Form.Group as={Row}>
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="font-weight-bold mr-2">Average Calculation Years</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obr2_avg_calc_years"]}
                                                      onChange={e => {
                                                          setParam("obr2_avg_calc_years",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row}>
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="font-weight-bold">Golden rule</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obr2_golden_rule"]}
                                                      onChange={e => {
                                                          setParam("obr2_golden_rule",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>

                                <Form.Group as={Row} className="mt-3 mb-2">
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="mr-2 font-weight-bold"> Utility Margin</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obr2_utility_margin"]}
                                                      onChange={e => {
                                                          setParam("obr2_utility_margin",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row} className="mt-3 mb-2">
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="mr-2 font-weight-bold"> Bank Rate</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obr2_bank_rate"]}
                                                      onChange={e => {
                                                          setParam("obr2_bank_rate",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row} className="mt-3">
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="mr-2 font-weight-bold">Invest. Repayment,</div>
                                        <div className="font-size-85">€ / month</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obr2_invest_repayment"]}
                                                      onChange={e => {
                                                          setParam("obr2_invest_repayment",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row}>
                                    <Col sm="12">
                                        <Button className="fa-small-button rb-button rb-purple-button float-right"
                                                onClick="">
                                            Calculate
                                        </Button>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row}>
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="font-weight-bold mr-2 erv-result">Tenure,</div>
                                        <div className="font-size-85">years</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obr2_tenure"]}
                                                      onChange={e => {
                                                          setParam("obr2_tenure",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row} className="mt-3">
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="font-weight-bold mr-2 erv-result">OB Amount Util</div>
                                        <div className="font-size-85">€ / month</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obr2_amount_util"]}
                                                      onChange={e => {
                                                          setParam("obr2_amount_util",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row} className="mt-3">
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="font-weight-bold mr-2 erv-result">OB Amount Bank</div>
                                        <div className="font-size-85">€ / month</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obr2_amount_bank"]}
                                                      onChange={e => {
                                                          setParam("obr2_amount_bank",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row} className="mt-3">
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="mr-2 font-weight-bold erv-result">OnBill Amount</div>
                                        <div className="font-size-85">€ / month</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obr2_onBill_amount"]}
                                                      onChange={e => {
                                                          setParam("obr2_onBill_amount",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row} className="mt-3">
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="mr-2 font-weight-bold erv-result">Bill Savings,</div>
                                        <div className="font-size-85">12 Years</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obr2_bill_savings"]}
                                                      onChange={e => {
                                                          setParam("obr2_bill_savings",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row} className="mt-3">
                                    <Form.Label column sm="6" className="pr-0 pt-0 d-flex">
                                        <div className="mr-2 font-weight-bold erv-result">Max OnBill,</div>
                                        <div className="font-size-85">€ / month / dwill</div>
                                    </Form.Label>
                                    <Col sm="6">
                                        <Form.Control value={params["obr2_max_onBill"]}
                                                      onChange={e => {
                                                          setParam("obr2_max_onBill",e.target.value)
                                                      }}
                                                      size="sm" type="number" min={0} placeholder=""/>
                                    </Col>
                                </Form.Group>

                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>


        </div>
    )
}, getPropsAreEqualFunction(getVarsFromState, getPrefix))

export default ErvTab