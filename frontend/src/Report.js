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
            name: 'min | max',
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
            minMax: "5 | 60",
            values: 63.9,
            confidence: "n/a",
            ratings: 82.9,
        },
        {
            columnName: "NPV, €",
            weights: 5,
            minMax: "0 | 10000",
            values: -82391,
            confidence: "n/a",
            ratings: 0,
        },
        {
            columnName: "IRR, %",
            weights: 1,
            minMax: "7 | 15",
            values: -1.3,
            confidence: "n/a",
            ratings: 0,
        },
        {
            columnName: "Disc. PayBack, yrs.",
            weights: 7,
            minMax: "20 | 7",
            values: 36.8,
            confidence: "n/a",
            ratings: 0,
        },
        {
            columnName: "Loss Risk, %",
            weights: 3,
            minMax: "10 | 0",
            values: 0,
            confidence: "-",
            ratings: 100,
        },
        {
            columnName: "Churn Rate, %",
            weights: 1,
            minMax: "15 | 0",
            values: 6.6,
            confidence: 8.5,
            ratings: 89.3,
        },
        {
            columnName: "Default Rate, %",
            weights: 4,
            minMax: "5 | 0",
            values: 4.8,
            confidence: 9.8,
            ratings: 0,
        },
    ]

    let energyAnalysis=[
        {
            name: '',
            selector: 'columnName',
        },
        {
            name: 'Fuel Energy consumption, k Wh',
            selector: 'fuelCons',
        },
        {
            name: 'Electric Energy consumption, k Wh',
            selector: 'electricCons',
        },
        {
            name: 'Fuel Energy Bill, €',
            selector: 'fuelBill',
        },
        {
            name: 'Electric Energy Bill',
            selector: 'electricBill',
        },
        {
            name: 'Energy Consumption, k Wh',
            selector: 'consumption',
        },
         {
            name: 'Energy Bill, €',
            selector: 'bill',
        },

    ];
    const energyAnalysisValues = [
        {
            columnName: "current",
            fuelCons: 288281.7,
            electricCons:73073.7,
            fuelBill: 29354.2,
            electricBill: 17982.8,
            consumption: 361355.4,
            bill: 47337,
        },
         {
            columnName: "planned",
            fuelCons: 103504.5,
            electricCons: 26883.5,
            fuelBill: 10589.2,
            electricBill: 6615.8,
            consumption: 130388.1,
            bill: 17205,
        },
         {
            columnName: "savings",
            fuelCons: 184777.2,
            electricCons: 46190.2,
            fuelBill: 18765,
            electricBill: 11367,
            consumption: 230967.4,
            bill: 301301.9,
        },

    ]

    let energyAnalysisLosses=[
        {
            name: '',
            selector: 'columnName',
        },
        {
            name: 'Heating Energy losses, k Wh',
            selector: 'heatingLosses',
        },
        {
            name: 'DHW Energy losses, k Wh',
            selector: 'dhwLosses',
        },
        {
            name: 'Energy losses',
            selector: 'energyLosses',
        },

    ];
    const energyAnalysisLossesValues = [
        {
            columnName: "current",
            heatingLosses: 208604.2,
            dhwLosses: 69910.5,
            energyLosses: 278514.7,
        },
        {
            columnName: "planned",
            heatingLosses: 140491.5,
            dhwLosses: 69910.5,
            energyLosses: 210402,
        },
        {
            columnName: "savings",
            heatingLosses: 68112.7,
            dhwLosses: 0,
            energyLosses: 68112.7,
        },
    ]

     let monteCarlo=[
        {
            name: '',
            selector: 'columnName',
            minWidth: '270px',
            maxWidth: '270px'
        },
        {
            name: 'Energy Savings',
            selector: 'energySavings',
        },
        {
            name: 'Bill Savings',
            selector: 'billSavings',
        },
        {
            name: 'Intervention Costs',
            selector: 'interventionCosts',
             minWidth: '170px',
            maxWidth: '170px'
        },
        {
            name: 'NPV',
            selector: 'npv',
        },
        {
            name: 'IRR',
            selector: 'irr',
        },
        {
            name: 'DPBP',
            selector: 'dpbp',
        },

    ];
    const monteCarloValues = [
        {
            columnName: "value",
            energySavings: 0,
            billSavings: 0,
            interventionCosts: 0,
            npv: 0,
            irr: 0,
            dpbp: 0,
        },
        {
            columnName: "99 % confidence bounds",
            energySavings: 0,
            billSavings: 0,
            interventionCosts: 0,
            npv: 0,
            irr: 0,
            dpbp: 0,
        },
        {
            columnName: "Value at Risk",
            energySavings: 0,
            billSavings: 0,
            interventionCosts: 0,
            npv: 0,
            irr: 0,
            dpbp: 0,
        },
        {
            columnName: " Conditional Value at Risk",
            energySavings: 0,
            billSavings: 0,
            interventionCosts: 0,
            npv: 0,
            irr: 0,
            dpbp: 0,
        },
    ]

    let nonEnergyBenefits=[
        {
            name: 'score',
            selector: 'score',
        },
        {
            name: 'benefits',
            selector: 'benefits',
        },

    ];
    const nonEnergyBenefitsValues = [
        {
            score: "47.28%",
            benefits: 325864.57,
        },
    ]

    let dwelling=[
        {
            name: 'dwelling indices',
            selector: 'indices',
        },
        {
            name: 'num of dwelling',
            selector: 'numOfDwellings',
        },
        {
            name: 'n floors',
            selector: 'nFloors',
        },
        {
            name: 'Country',
            selector: 'country',
        },
        {
            name: 'City',
            selector: 'city',
        },
        {
            name: 'Building',
            selector: 'building',
        },
        {
            name: 'Age',
            selector: 'age',
        },
        {
            name: 'Plant Area',
            selector: 'building',
        },
        {
            name: 'Costs',
            selector: 'costs',
        },
        {
            name: 'Investment',
            selector: 'investment',
        },
        {
            name: 'NPV',
            selector: 'npv',
        },
        {
            name: 'NPV/m2',
            selector: 'npvm2',
        },
        {
            name: 'IRR',
            selector: 'irr',
        },
        {
            name: 'IRR-Drate',
            selector: 'irrDrate',
        },
        {
            name: 'Drate',
            selector: 'drate',
        },
        {
            name: 'PI',
            selector: 'pi',
        },
        {
            name: 'DPBP',
            selector: 'dpbp',
        },

    ];
    const dwellingValues = [
        {
            score: "47.28%",
            benefits: 325864.57,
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
                       <div className="mt-4">Energy Analysis</div>
                      <Card className="mt-1">
                          <DataTable
                                data={energyAnalysisValues}
                                columns={energyAnalysis}
                                customStyles={styles}
                                noHeader={true}
                                conditionalRowStyles={conditionalRowStyles}
                            />
                      </Card>
                      <Card className="mt-3">
                          <DataTable
                                data={energyAnalysisLossesValues}
                                columns={energyAnalysisLosses}
                                customStyles={styles}
                                noHeader={true}
                                conditionalRowStyles={conditionalRowStyles}
                            />
                      </Card>
                      <div className="mt-4">Monte Carlo & At Risk Analysis</div>
                      <Card className="mt-1">
                          <DataTable
                                data={monteCarloValues}
                                columns={monteCarlo}
                                customStyles={styles}
                                noHeader={true}
                                conditionalRowStyles={conditionalRowStyles}
                            />
                      </Card>
                       <div className="mt-4">Non Energy Benefits</div>
                      <Card className="mt-1">
                          <DataTable
                                data={nonEnergyBenefitsValues}
                                columns={nonEnergyBenefits}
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