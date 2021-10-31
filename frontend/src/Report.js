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
    const time_horizon_years = data["vita"] ?? ""
    const investment_values = data["investment_values"] ?? {}
    const financial_values = data["financial_values"] ?? {}
    const pub_rating = data["pub_rating"] ?? {}
    const energy_values = data["total_costifissi_values"] ?? {}
    const mc_values = data["monte_carlo_values"] ?? {}
    const benefits_values = data["benefits"] ?? {}

    //investment values
    let {
        loan_check, loan_amount, loan_refund_years, loan_rate, bonus_check, bonus_amount,
        bonus_refund_years, total_cost, total_cost_loan
    } = investment_values
    let loan_amount_p = investment_values["loan_amount_%"] ?? ""
    let bonus_amount_p = investment_values["bonus_amount_%"] ?? ""

    //project rating values
    let [weight1, weight2, weight3, weight4, weight5, weight6, weight7] = (pub_rating["weight_values"] ?? [])
    let [min1, min2, min3, min4, min5, min6, min7] = (pub_rating["min_values"] ?? [])
    let [max1, max2, max3, max4, max5, max6, max7] = (pub_rating["max_values"] ?? [])
    let [exp1, exp2, exp3, exp4, exp5, exp6, exp7] = (pub_rating["exp_values"] ?? [])
    let [cb1, cb2, cb3, cb4, cb5, cb6, cb7] = (pub_rating["cb_values"] ?? [])
    let [rating1, rating2, rating3, rating4, rating5, rating6, rating7] = (pub_rating["rating_values"] ?? [])
    const {score1, score2} = pub_rating

    //financial values
    const npv = exp2
    const irr = exp3
    let lab_pi = financial_values["LabPI"]
    let dpbp = financial_values["DPBP"]

    if (loan_check !== undefined && !loan_check) {
        loan_amount = ""
        loan_refund_years = ""
        loan_rate = ""
    }

    if (bonus_check !== undefined && !bonus_check) {
        bonus_amount = ""
        bonus_refund_years = ""
    }

    //energy values
    const {total_current_fuel_energy, total_planned_fuel_energy, total_saved_fuel_energy, total_current_electric_energy,
        total_planned_electric_energy, total_saved_electric_energy, total_current_fuel_bill, total_planned_fuel_bill,
        total_saved_fuel_bill, total_current_electric_bill, total_planned_electric_bill, total_saved_electric_bill,
        total_current_energy_cons, total_planned_energy_cons, total_saved_energy_cons, total_current_energy_bill,
        total_planned_energy_bill, total_saved_energy_bill, total_current_heating_energy_loss, total_planned_heating_energy_loss,
        total_saved_heating_energy_loss, total_current_dhw_energy_loss, total_planned_dhw_energy_loss, total_saved_dhw_energy_loss,
        total_current_energy_loss, total_planned_energy_loss, total_saved_energy_loss
    } = energy_values

    //monte carlo values
    const {energy_saving, bill_savings, intervention_cost} = mc_values

    //non energy benefits values
    const {project_rating, project_benefit} = benefits_values

    useEffect(() => {
        fetchReportData(dispatch, project_id)
    }, [dispatch, project_id])

    useEffect(() => {
        console.log("Report_data", data)
    }, [data])

    function getMinMax(min, max) {
        return (min ?? "") + " | " + (max ?? "");
    }

    const investment_data = [
        {
            columnName: "Intervention Costs",
            amount: total_cost ?? "",
            amountPerc: "",
            refundTime: "",
            rate: "",
        },
        {
            columnName: "Loan",
            amount: loan_amount ?? "",
            amountPerc: loan_amount_p ?? "",
            refundTime: loan_refund_years ?? "",
            rate: loan_rate ?? "",
        },
        {
            columnName: "Tax Incentive",
            amount: bonus_amount ?? "",
            amountPerc: bonus_amount_p ?? "",
            refundTime: bonus_refund_years ?? "",
            rate: "",
        },
        {
            columnName: "Initial Investment",
            amount: total_cost_loan ?? "",
            amountPerc: "",
            refundTime: "",
            rate: "",
        },

    ]
    const financial_analysis_data = [
        {
            timeHorizon: time_horizon_years ?? "",
            InitInvestment: total_cost_loan ?? "",
            npv: npv ?? "",
            irr: irr ?? "",
            pi: lab_pi ?? "",
            dpb: dpbp ?? "",
        },
    ]
    const project_rating_data = [
        {
            columnName: "Energy Savings, %",
            weights: weight1 ?? "",
            minMax: getMinMax(min1, max1),
            values: exp1 ?? "",
            confidence: cb1 ?? "",
            ratings: rating1 ?? "",
        },
        {
            columnName: "NPV, €",
            weights: weight2 ?? "",
            minMax: getMinMax(min2, max2),
            values: exp2 ?? "",
            confidence: cb2 ?? "",
            ratings: rating2 ?? "",
        },
        {
            columnName: "IRR, %",
            weights: weight3 ?? "",
            minMax: getMinMax(min3, max3),
            values: exp3 ?? "",
            confidence: cb3 ?? "",
            ratings: rating3 ?? "",
        },
        {
            columnName: "Disc. PayBack, yrs.",
            weights: weight4 ?? "",
            minMax: getMinMax(min4, max4),
            values: exp4 ?? "",
            confidence: cb4 ?? "",
            ratings: rating4 ?? "",
        },
        {
            columnName: "Loss Risk, %",
            weights: weight5 ?? "",
            minMax: getMinMax(min5, max5),
            values: exp5 ?? "",
            confidence: cb5 ?? "",
            ratings: rating5 ?? "",
        },
        {
            columnName: "Churn Rate, %",
            weights: weight6 ?? "",
            minMax: getMinMax(min6, max6),
            values: exp6 ?? "",
            confidence: cb6 ?? "",
            ratings: rating6 ?? "",
        },
        {
            columnName: "Default Rate, %",
            weights: weight7 ?? "",
            minMax: getMinMax(min7, max7),
            values: exp7 ?? "",
            confidence: cb7 ?? "",
            ratings: rating7 ?? "",
        },
    ]
    const energy_analysis_data = [
        {
            columnName: "current",
            fuelCons: total_current_fuel_energy ?? "",
            electricCons: total_current_electric_energy ?? "",
            fuelBill: total_current_fuel_bill ?? "",
            electricBill: total_current_electric_bill ?? "",
            consumption: total_current_energy_cons ?? "",
            bill: total_current_energy_bill ?? "",
        },
        {
            columnName: "planned",
            fuelCons: total_planned_fuel_energy ?? "",
            electricCons: total_planned_electric_energy ?? "",
            fuelBill: total_planned_fuel_bill ?? "",
            electricBill: total_planned_electric_bill ?? "",
            consumption: total_planned_energy_cons ?? "",
            bill: total_planned_energy_bill ?? "",
        },
        {
            columnName: "savings",
            fuelCons: total_saved_fuel_energy ?? "",
            electricCons: total_saved_electric_energy ?? "",
            fuelBill: total_saved_fuel_bill ?? "",
            electricBill: total_saved_electric_bill ?? "",
            consumption: total_saved_energy_cons ?? "",
            bill: total_saved_energy_bill ?? "",
        },
    ]
    const energy_losses_data = [
        {
            columnName: "current",
            heatingLosses: total_current_heating_energy_loss ?? "",
            dhwLosses: total_current_dhw_energy_loss ?? "",
            energyLosses: total_current_energy_loss ?? "",
        },
        {
            columnName: "planned",
            heatingLosses: total_planned_heating_energy_loss ?? "",
            dhwLosses: total_planned_dhw_energy_loss ?? "",
            energyLosses: total_planned_energy_loss ?? "",
        },
        {
            columnName: "savings",
            heatingLosses: total_saved_heating_energy_loss ?? "",
            dhwLosses: total_saved_dhw_energy_loss ?? "",
            energyLosses: total_saved_energy_loss ?? "",
        },
    ]
    const monte_carlo_data = [
        {
            columnName: "value",
            energySavings: energy_saving["value"] ?? "",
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
            score: project_rating ?? "",
            benefits: project_benefit ?? "",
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