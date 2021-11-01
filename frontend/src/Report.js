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
import _ from 'lodash'

function Report(props) {
    const {state, dispatch} = props
    const project_id = parseInt(props.match.params.id);

    const data = state["Report_data"]
    const vita = data["vita"] ?? ""
    const investment_values = data["investment_values"] ?? {}
    const financial_values = data["financial_values"] ?? {}
    const pub_rating = data["pub_rating"] ?? {}
    const energy_values = data["total_costifissi_values"] ?? {}
    const mc_values = data["monte_carlo_values"] ?? {}
    const van_mc_values = data["van_mc_values"] ?? {}
    const benefits_values = data["benefits"] ?? {}
    const dwelling_values = data["dwellings"] ?? []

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
    const qnpv = (financial_values ?? {})["qNPV"] ?? {}
    const mc_qnpv = (van_mc_values ?? {})["qNPV"] ?? {}
    const cbplus = (van_mc_values ?? {})["cb+"] ?? {}
    const cbminus = (van_mc_values ?? {})["cb-"] ?? {}

    //energy values
    const {
        total_current_fuel_energy,
        total_planned_fuel_energy,
        total_saved_fuel_energy,
        total_current_electric_energy,
        total_planned_electric_energy,
        total_saved_electric_energy,
        total_current_fuel_bill,
        total_planned_fuel_bill,
        total_saved_fuel_bill,
        total_current_electric_bill,
        total_planned_electric_bill,
        total_saved_electric_bill,
        total_current_energy_cons,
        total_planned_energy_cons,
        total_saved_energy_cons,
        total_current_energy_bill,
        total_planned_energy_bill,
        total_saved_energy_bill,
        total_current_heating_energy_loss,
        total_planned_heating_energy_loss,
        total_saved_heating_energy_loss,
        total_current_dhw_energy_loss,
        total_planned_dhw_energy_loss,
        total_saved_dhw_energy_loss,
        total_current_energy_loss,
        total_planned_energy_loss,
        total_saved_energy_loss
    } = energy_values

    //monte carlo values
    const energy_saving = mc_values["energy_saving"] ?? {}
    const bill_savings = mc_values["bill_savings"] ?? {}
    const intervention_cost = mc_values["intervention_cost"] ?? {}
    const van_npv = van_mc_values["npv"] ?? {}
    const van_irr = van_mc_values["irr"] ?? {}
    const van_dpbp = van_mc_values["dpbp"] ?? {}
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
            timeHorizon: vita ?? "",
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
            billSavings: bill_savings["value"] ?? "",
            interventionCosts: intervention_cost["value"] ?? "",
            npv: van_npv["value"] ?? "",
            irr: van_irr["value"] ?? "",
            dpbp: van_dpbp["value"] ?? "",
        },
        {
            columnName: "99 % confidence bounds",
            energySavings: energy_saving["conf_bound"] ?? "",
            billSavings: bill_savings["conf_bound"] ?? "",
            interventionCosts: intervention_cost["conf_bound"] ?? "",
            npv: van_npv["conf_bound"] ?? "",
            irr: van_irr["conf_bound"] ?? "",
            dpbp: van_dpbp["conf_bound"] ?? "",
        },
        {
            columnName: "Value at Risk",
            energySavings: energy_saving["value_at_risk"] ?? "",
            billSavings: bill_savings["value_at_risk"] ?? "",
            interventionCosts: intervention_cost["value_at_risk"] ?? "",
            npv: van_npv["value_at_risk"] ?? "",
            irr: van_irr["value_at_risk"] ?? "",
            dpbp: van_dpbp["value_at_risk"] ?? "",
        },
        {
            columnName: " Conditional Value at Risk",
            energySavings: energy_saving["cond_value_at_risk"] ?? "",
            billSavings: bill_savings["cond_value_at_risk"] ?? "",
            interventionCosts: intervention_cost["cond_value_at_risk"] ?? "",
            npv: van_npv["cond_value_at_risk"] ?? "",
            irr: van_irr["cond_value_at_risk"] ?? "",
            dpbp: van_dpbp["cond_value_at_risk"] ?? "",
        },
    ]
    const non_energy_benefits_data = [
        {
            score: project_rating ?? "",
            benefits: project_benefit ?? "",
        },
    ]
    const dwelling_data = dwelling_values.map(c => {
        return {
            indices: "#" + c.id,
            numOfDwellings: c.dwelling_count,
            nFloors: c.floor_count,
            country: c.country,
            city: c.city,
            building: c.building_type,
            age: c.building_year,
            plantArea: c.floor_area,
            costs: c.total_case_cost,
            investment: c.cost_loan_bonus,
            npv: c.qvan,
            npvm2: c.qvan_m2,
            irr: c.qirr,
            irrDrate: c.qirr_discount,
            drate: c.discount_rate,
            pi: c.quick_pi,
            dpbp: c.qpb,
        }
    })
    const zero_to_vita = _.range(0, vita + 1)
    const npv_table_data = zero_to_vita.map(year => {
        return {
            year: year,
            npv: qnpv[year],
            mc_npv: mc_qnpv[year],
            cbPlus: cbplus[year],
            cbMinus: cbminus[year],
        }
    })
    const npv_graph_data = zero_to_vita.map(year => {
        return {
            x: 0,
            y: -100500,
        }
    })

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