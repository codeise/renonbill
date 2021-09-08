import React, {useState} from "react"
import Container from "react-bootstrap/Container";
import {Col} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import Card from "react-bootstrap/Card";
import {getPropsAreEqualFunction} from "./commonFunctions";
import {conditionalRowStyles} from "./common_styles";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import {Tab, Tabs} from "react-bootstrap";
import Header from "./Header";
import DataTable from "react-data-table-component";


function getVarsFromState(state, prefix) {
    return state
}

const Report = React.memo(function (props) {
   const dispatch = props.dispatch
   const state = props.state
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

    const investmentValues = [
        {
            columnName: "Intervention Costs",
            amount: 689153.5,
            amountPerc: "",
            refundTime: "",
            rate: "",
        },
        {
            columnName: "Loan",
            amount: 585780.5,
            amountPerc: 85,
            refundTime: 20,
            rate: 5,
        },
        {
            columnName: "Tax Incentive",
            amount: -413492.1,
            amountPerc: 60,
            refundTime: 15,
            rate: "",
        },
        {
            columnName: "Initial Investment",
            amount: 103373,
            amountPerc: "",
            refundTime: "",
            rate: "",
        },

    ]
    let investment = [
        {
            name: '',
            selector: 'columnName',
        },
        {
            name: 'amount',
            selector: 'amount',
        },
        {
            name: 'amount %',
            selector: 'amountPerc',
        },
        {
            name: 'refund time, yrs.',
            selector: 'refundTime',
        },
        {
            name: 'rate %',
            selector: 'rate',
        },

    ];

    let financialAnalysis=[
        {
            name: 'Time horizon',
            selector: 'timeHorizon',
        },
        {
            name: 'Initial Investment',
            selector: 'InitInvestment',
        },
        {
            name: 'NPV, €',
            selector: 'npv',
        },
        {
            name: 'IRR',
            selector: 'irr',
        },
        {
            name: 'PI',
            selector: 'pi',
        },
        {
            name: 'DPB, yrs.',
            selector: 'dpb',
        },

    ];
    const financialAnalysisValues = [
        {
            timeHorizon: 25,
            InitInvestment: 103373,
            npv: -82391,
            irr: -1.3,
            pi: 0.2,
            dpb: 36.8,
        },
    ]

    let projectRating=[
        {
            name: '',
            selector: 'columnName',
        },
        {
            name: 'Weights',
            selector: 'weights',
        },
        {
            name: 'min|max',
            selector: 'minMax',
        },
        {
            name: 'Values',
            selector: 'values',
        },
        {
            name: 'Confidence',
            selector: 'confidence',
        },
        {
            name: 'Ratings',
            selector: 'ratings',
        },

    ];
    const projectRatingValues = [
        {
            columnName: "Energy Savings, %",
            weights: 2,
            minMax: "5|60",
            values: 63.9,
            confidence: "n/a",
            ratings: 82.9,
        },
        {
            columnName: "NPV, €",
            weights: 5,
            minMax: "0|10000",
            values: -82391,
            confidence: "n/a",
            ratings: 0,
        },
        {
            columnName: "IRR, %",
            weights: 1,
            minMax: "7|15",
            values: -1.3,
            confidence: "n/a",
            ratings: 0,
        },
        {
            columnName: "Disc. PayBack, yrs.",
            weights: 7,
            minMax: "20|7",
            values: 36.8,
            confidence: "n/a",
            ratings: 0,
        },
        {
            columnName: "Loss Risk, %",
            weights: 3,
            minMax: "10|0",
            values: 0,
            confidence: "-",
            ratings: 100,
        },
        {
            columnName: "Churn Rate, %",
            weights: 1,
            minMax: "15|0",
            values: 6.6,
            confidence: 8.5,
            ratings: 89.3,
        },
        {
            columnName: "Default Rate, %",
            weights: 4,
            minMax: "5|0",
            values: 4.8,
            confidence: 9.8,
            ratings: 0,
        },
    ]


    return (
       <Container className="pt-3">
            <Card>
                <Card.Body className="h-100 bgi"
                           style={{backgroundColor: 'rgb(243 243 243)', backgroundImage: "url(/renonbill_home1.jpg)"}}>
                </Card.Body>
                <Card.Body className="h-100 card-min-height" style={{backgroundColor: 'transparent', zIndex: 999}}>
                    <Header dispatch={dispatch} state={state} comboboxVisible={false}/>
                    <div className="mt-4">Investment</div>
                      <Card className="mt-1">
                          <DataTable
                                data={investmentValues}
                                columns={investment}
                                customStyles={styles}
                                noHeader={true}
                                conditionalRowStyles={conditionalRowStyles}
                            />
                      </Card>
                       <div className="mt-4">Financial Analysis</div>
                      <Card className="mt-1">
                          <DataTable
                                data={financialAnalysisValues}
                                columns={financialAnalysis}
                                customStyles={styles}
                                noHeader={true}
                                conditionalRowStyles={conditionalRowStyles}
                            />
                      </Card>

                        <div className="mt-4">Project Rating</div>
                      <Card className="mt-1">
                          <DataTable
                                data={projectRatingValues}
                                columns={projectRating}
                                customStyles={styles}
                                noHeader={true}
                                conditionalRowStyles={conditionalRowStyles}
                            />
                      </Card>
                </Card.Body>
            </Card>
        </Container>
    )
}, getPropsAreEqualFunction(getVarsFromState, () => null))

export default Report