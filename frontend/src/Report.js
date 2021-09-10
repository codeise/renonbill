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
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Label,
  ResponsiveContainer,
} from 'recharts';
import CustomizedLabel from "./CustomizedLabel";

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
            minWidth:'130px',
            maxWidth:'130px'
        },
        {
            name: 'Age',
            selector: 'age',
        },
        {
            name: 'Plant Area',
            selector: 'plantArea',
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
            indices: "#1",
            numOfDwellings: 2,
            nFloors: 1,
            country: "Italy",
            city: "Roma",
            building: "apartment",
            age: "1991-2005",
            plantArea: 115,
            costs: 67945.01,
            investment: 10191.75,
            npv: -3179.00,
            npvm2: -13.82,
            irr: 0,
            irrDrate: -8,
            drate: 8,
            pi: 0.69,
            dpbp: 12.5,
        },
        {
            indices: "#2",
            numOfDwellings: 5,
            nFloors: 8,
            country: "Italy",
            city: "Torino",
            building: "multistorey",
            age: ">2005",
            plantArea: 90,
            costs: 446842.41,
            investment: 67026.36,
            npv: 150575.60,
            npvm2: 41.83,
            irr: 0.9,
            irrDrate: -4.1,
            drate: 5,
            pi: 3.25,
            dpbp: 4,
        },
        {
            indices: "#3",
            numOfDwellings: 6,
            nFloors: 1,
            country: "Italy",
            city: "Milano",
            building: "detached house",
            age: "1946-1960",
            plantArea: 125,
            costs: 174366.11,
            investment: 26154.92,
            npv: 29152.10,
            npvm2: 38.87,
            irr: 0.6,
            irrDrate: -10.4,
            drate: 11,
            pi: 2.12,
            dpbp: 4.8,
        },
    ]

    let graphTable=[
        {
            name: 'year',
            selector: 'year',
        },
        {
            name: 'NPV',
            selector: 'npv',
        },
        {
            name: 'CB+',
            selector: 'cbPlus',
        },
         {
            name: 'CB-',
            selector: 'cbMinus',
        },

    ];
    const graphTableValues = [
        {
            year: 0,
            npv: -103373.0,
            cbPlus: "",
            cbMinus: "",
        },
        {
            year: 1,
            npv: -104014.7,
            cbPlus: "0.0",
            cbMinus: "0.0",
        },
        {
            year: 2,
            npv: -104268.7,
            cbPlus: "0.0",
            cbMinus: "0.0",
        },
        {
            year: 3,
            npv: -104173.7,
            cbPlus: "0.0",
            cbMinus: "0.0",
        },
        {
            year: 4,
            npv: -103765.0,
            cbPlus: "0.0",
            cbMinus: "0.0",
        },
        {
            year: 5,
            npv: -103074.5, //rounded number is: -103074.543744691
            cbPlus: "0.0",
            cbMinus: "0.0",
        },
        {
            year: 6,
            npv: -102131.527606916,
            cbPlus: "0.0",
            cbMinus: "0.0",
        },
        {
            year: 7,
            npv: -100962.480393779,
            cbPlus: "0.0",
            cbMinus: "0.0",
        },
        {
            year: 8,
            npv: -99591.5597913602,
            cbPlus: "0.0",
            cbMinus: "0.0",
        },
        {
            year: 9,
            npv: -98040.7684253568,
            cbPlus: "0.0",
            cbMinus: "0.0",
        },
        {
            year: 10,
            npv: -96330.1520130757,
            cbPlus: "0.0",
            cbMinus: "0.0",
        },
        {
            year: 11,
            npv: -94477.9782930045,
            cbPlus: "0.0",
            cbMinus: "0.0",
        },
        {
            year: 12,
            npv: -92500.8986627148,
            cbPlus: "0.0",
            cbMinus: "0.0",
        },
        {
            year: 13,
            npv: -90414.0942589394,
            cbPlus: "0.0",
            cbMinus: "0.0",
        },
        {
            year: 14,
            npv: -88231.4080369136,
            cbPlus: "0.0",
            cbMinus: "0.0",
        },
        {
            year: 15,
            npv: -85965.4642474116,
            cbPlus: "0.0",
            cbMinus: "0.0",
        },
        {
            year: 16,
            npv: -93922.4940799527,
            cbPlus: "0.0",
            cbMinus: "0.0",
        },
        {
            year: 17,
            npv: -101239.462354945,
            cbPlus: "0.0",
            cbMinus: "0.0",
        },
        {
            year: 18,
            npv: -107961.763324861,
            cbPlus: "0.0",
            cbMinus: "0.0",
        },
        {
            year: 19,
            npv: -114131.463022815,
            cbPlus: "0.0",
            cbMinus: "0.0",
        },
        {
            year: 20,
            npv: -119787.564844844,
            cbPlus: "0.0",
            cbMinus: "0.0",
        },
        {
            year: 21,
            npv: -111777.055503153,
            cbPlus: "0",
            cbMinus: "0",
        },
        {
            year: 22,
            npv: -104043.542002067,
            cbPlus: "0",
            cbMinus: "0",
        },
        {
            year: 23,
            npv: -96575.3042599017,
            cbPlus: "0",
            cbMinus: "0",
        },
        {
            year: 24,
            npv: -89361.260306423,
            cbPlus: "0",
            cbMinus: "0",
        },
        {
            year: 25,
            npv: -82390.9237595177,
            cbPlus: "0",
            cbMinus: "0",
        },
    ]

    const data = [
      {
        x: 0,
        y: -100500,
      },
      {
        x: 1,
        y: -100550,
      },
      {
        x: 2,
        y: -100580,
      },
      {
        x: 3,
        y: -100550,
      },
      {
        x: 4,
        y: -100500,
      },
      {
        x: 5,
        y: -100300,
      },
      {
        x: 6,
        y: -98500,
      },
      {
        x: 7,
        y: -96000,
      },
      {
        x: 8,
        y: -95000,
      },
      {
        x: 9,
        y: -93000,
      },
      {
        x: 10,
        y: -92000,
      },
      {
        x: 11,
        y: -90000,
      },
      {
        x: 12,
        y: -88000,
      },
      {
        x: 13,
        y: -87000,
      },
      {
        x: 14,
        y: -85000,
      },
      {
        x: 15,
        y: -83000,
      },
      {
        x: 16,
        y: -92000,
      },
      {
        x: 17,
        y: -103000,
      },
      {
        x: 18,
        y: -112000,
      },
      {
        x: 19,
        y: -116000,
      },
      {
        x: 20,
        y: -120000,
      },
      {
        x: 21,
        y: -113000,
      },
      {
        x: 22,
        y: -107000,
      },
      {
        x: 23,
        y: -95000,
      },
      {
        x: 24,
        y: -90000,
      },
      {
        x: 25,
        y: -80000,
      },

];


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
                      <div className="mt-4">Dwelling indices</div>
                      <Card className="mt-1">
                          <DataTable
                                data={dwellingValues}
                                columns={dwelling}
                                customStyles={styles}
                                noHeader={true}
                                conditionalRowStyles={conditionalRowStyles}
                            />
                      </Card>
                      <Row>
                        <Col sm="6">
                           <Card className="mt-4">
                              <DataTable
                                    data={graphTableValues}
                                    columns={graphTable}
                                    customStyles={styles}
                                    noHeader={true}
                                    conditionalRowStyles={conditionalRowStyles}
                                />
                           </Card>
                        </Col>
                        <Col sm="6">
                        <div className="mt-4">Net Present Value, €</div>
                        <Card className="mt-1">
                           <Card.Body>
                               <ScatterChart
                                  width={500}
                                  height={350}
                                  margin={{
                                    top: 5,
                                    right: 30,
                                    left: 20,
                                    bottom: 15,
                                  }}
                                >
                                  <CartesianGrid strokeDasharray="3 3" />
                                  <XAxis type="number" dataKey="x" name="yrs" tickCount={5} domain={[0, 30]}    >
                                   <Label value="yrs"  position="insideBottomRight" />
                                  </XAxis>
                                  <YAxis type="number" dataKey="y" name="NPV" domain={[-140000, -20000]}>
                                         <Label value="NPV"  position="insideTopLeft" angle={270} />
                                  </YAxis>
                                   <ZAxis type="number" range={[100]} />
                                  <Tooltip  />
                                  <Scatter name="yrs" data={data} fill="#8884d8" line shape="dots" />
                                </ScatterChart>

                            </Card.Body>
                        </Card>

                        </Col>
                      </Row>

                </Card.Body>
            </Card>
        </Container>
    )
}, getPropsAreEqualFunction(getVarsFromState, () => null))

export default Report