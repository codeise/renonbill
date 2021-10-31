import React, {useEffect} from "react"
import Container from "react-bootstrap/Container";
import {Col} from "react-bootstrap";
import Row from "react-bootstrap/Row";
import Card from "react-bootstrap/Card";
import {conditionalRowStyles, project_styles} from "./common_styles";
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
    Label,
} from 'recharts';
import {fetchReportData} from "./CoreFunctions";
import {
    dwelling_columns,
    energy_analysis_columns, energy_losses_columns,
    financial_analysis_columns,
    investment_columns, monte_carlo_columns, non_energy_benefits_columns, npv_table_columns,
    project_rating_columns
} from "./report_tables_columns";

function Report(props) {
    const {state, dispatch} = props
    const project_id = parseInt(props.match.params.id);

    const data = state["Report_data"]
    const investment_values = data["investment_values"] ?? {}
    const financial_values = data["financial_values"] ?? {}

    let loan_check = investment_values["loan_check"]
    let loan_amount = investment_values["loan_amount"] ?? ""
    let loan_refund_years = investment_values["loan_refund_years"] ?? ""
    let loan_amount_p = investment_values["loan_amount_%"] ?? ""
    let loan_rate = investment_values["loan_rate"] ?? ""
    let bonus_check = investment_values["bonus_check"]
    let bonus_amount = investment_values["bonus_amount"] ?? ""
    let bonus_amount_p = investment_values["bonus_amount_%"] ?? ""
    let bonus_refund_years = investment_values["bonus_refund_years"] ?? ""
    let total_cost = investment_values["total_cost"] ?? ""
    let total_cost_loan = investment_values["total_cost_loan"] ?? ""


    if (loan_check !== undefined && !loan_check) {
        loan_amount = ""
        loan_refund_years = ""
        loan_rate = ""
    }

    if (bonus_check !== undefined && !bonus_check) {
        bonus_amount = ""
        bonus_refund_years = ""
    }

    useEffect(() => {
        fetchReportData(dispatch, project_id)
    }, [dispatch, project_id])

    useEffect(() => {
        console.log("Report_data", data)
    }, [data])

    const investment_data = [
        {
            columnName: "Intervention Costs",
            amount: total_cost,
            amountPerc: "",
            refundTime: "",
            rate: "",
        },
        {
            columnName: "Loan",
            amount: loan_amount,
            amountPerc: loan_amount_p,
            refundTime: loan_refund_years,
            rate: loan_rate,
        },
        {
            columnName: "Tax Incentive",
            amount: bonus_amount,
            amountPerc: bonus_amount_p,
            refundTime: bonus_refund_years,
            rate: "",
        },
        {
            columnName: "Initial Investment",
            amount: total_cost_loan,
            amountPerc: "",
            refundTime: "",
            rate: "",
        },

    ]
    const financial_analysis_data = [
        {
            timeHorizon: 25,
            InitInvestment: 103373,
            npv: -82391,
            irr: -1.3,
            pi: 0.2,
            dpb: 36.8,
        },
    ]
    const project_rating_data = [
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
    const energy_analysis_data = [
        {
            columnName: "current",
            fuelCons: 288281.7,
            electricCons: 73073.7,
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
    const energy_losses_data = [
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
    const monte_carlo_data = [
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
    const non_energy_benefits_data = [
        {
            score: "47.28%",
            benefits: 325864.57,
        },
    ]
    const dwelling_data = [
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
    const npv_table_data = [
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
    const npv_graph_data = [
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

    function getTablePart(title, data, columns) {
        return <React.Fragment>
            {title ? <div className="mt-4">{title}</div> : null}
            <Card className="mt-1">
                <DataTable
                    data={data}
                    columns={columns}
                    customStyles={project_styles}
                    noHeader={true}
                    conditionalRowStyles={conditionalRowStyles}
                />
            </Card></React.Fragment>
    }

    return (
        <Container className="pt-3">
            <Card>
                <Card.Body className="h-100 bgi"
                           style={{backgroundColor: 'rgb(243 243 243)', backgroundImage: "url(/renonbill_home1.jpg)"}}>
                </Card.Body>
                <Card.Body className="h-100 card-min-height" style={{backgroundColor: 'transparent', zIndex: 999}}>
                    <Header dispatch={dispatch} state={state} comboboxVisible={false} project_id={project_id}/>
                    {getTablePart("Investment", investment_columns, investment_data)}
                    {getTablePart("Financial Analysis", financial_analysis_columns, financial_analysis_data)}
                    {getTablePart("Project Rating", project_rating_columns, project_rating_data)}
                    {getTablePart("Energy Analysis", energy_analysis_columns, energy_analysis_data)}
                    {getTablePart(null, energy_losses_columns, energy_losses_data)}
                    {getTablePart("Monte Carlo & At Risk Analysis", monte_carlo_columns, monte_carlo_data)}
                    {getTablePart("Non Energy Benefits", non_energy_benefits_columns, non_energy_benefits_data)}
                    {getTablePart("Dwelling indices", dwelling_columns, dwelling_data)}
                    <Row>
                        <Col sm="6">
                            {getTablePart(null, npv_table_columns, npv_table_data)}
                        </Col>
                        <Col sm="6">
                            <Card className="mt-4">
                                <Card.Body>
                                    <ScatterChart
                                        width={500}
                                        height={350}
                                        margin={{
                                            top: 35,
                                            right: 30,
                                            left: 20,
                                            bottom: 15,
                                        }}
                                    >
                                        <CartesianGrid strokeDasharray="3 3"/>
                                        <XAxis type="number" dataKey="x" name="yrs" tickCount={5} domain={[0, 30]}>
                                            <Label value="yrs" position="insideBottomRight" offset={-10}/>
                                        </XAxis>
                                        <YAxis type="number" dataKey="y" name="NPV" domain={[-140000, -20000]}>
                                            <Label value="Net Present Value, €" position="insideTopLeft" /*angle={-90}*/
                                                   offset={-25} dx={20} dy={-10}/>
                                        </YAxis>
                                        <ZAxis type="number" range={[100]}/>
                                        <Tooltip/>
                                        <Scatter name="yrs" data={npv_graph_data} fill="#8884d8" line shape="dots"/>
                                    </ScatterChart>
                                </Card.Body>
                            </Card>

                        </Col>
                    </Row>

                </Card.Body>
            </Card>
        </Container>
    )
}

export default Report