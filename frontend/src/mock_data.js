const uvData = [
    {
        name: 'Page A',
        uv: 4000,
        pv: 2400,
        amt: 2400,
    },
    {
        name: 'Page B',
        uv: 3000,
        pv: 1398,
        amt: 2210,
    },
    {
        name: 'Page C',
        uv: 2000,
        pv: 9800,
        amt: 2290,
    },
    {
        name: 'Page D',
        uv: 2780,
        pv: 3908,
        amt: 2000,
    },
    {
        name: 'Page E',
        uv: 1890,
        pv: 4800,
        amt: 2181,
    },
    {
        name: 'Page F',
        uv: 2390,
        pv: 3800,
        amt: 2500,
    },
    {
        name: 'Page G',
        uv: 3490,
        pv: 4300,
        amt: 2100,
    },
    {
        name: 'Page D',
        uv: 2000,
        pv: 4300,
        amt: 1700,
    },
    {
        name: 'Page E',
        uv: 5500,
        pv: 3000,
        amt: 2500,
    },
    {
        name: 'Page F',
        uv: 5500,
        pv: 3000,
        amt: 2500,
    },
    {
        name: 'Page G',
        uv: 5000,
        pv: 3000,
        amt: 2500,
    },
    {
        name: 'Page H',
        uv: 4000,
        pv: 3000,
        amt: 2500,
    },
];
const energyData = [
    {energy: "lost", exp: 0, confidence: "90%"},
    {energy: "fuel", exp: 0, confidence: "70%"},
    {energy: "electric", exp: 0, confidence: "70%"},
    {energy: "Total", exp: 0, confidence: "70%"},
]
const billData = [
    {bill: "fuel", exp: 0, confidence: "--%"},
    {bill: "electric", exp: 0, confidence: "--%"},
    {bill: "Total", exp: 0, confidence: "--%"},
    {bill: "Bill At Risk"},
    {bill: "VaR", exp: "0 [0]"},
    {bill: "CVaR", exp: "0 [0]"},
]
const investData = [
    {invest: "intervention cost", exp: 0, confidence: "--%"},
    {invest: "VaR", exp: "0 [0]"},
    {invest: "CVaR", exp: "0 [0]"}
]
const detailsData = [
    {
        vertical_column: "energy losses",
        current_heating: -408,
        current_dhw: 1526,
        planned_heating: 1609,
        planned_dhw: 1526,
        savings_heating: -2016,
        savings_dhw: 0,
        unit: "kWh"
    },
    {
        vertical_column: "fuel consumption",
        current_heating: 0,
        current_dhw: 2137,
        planned_heating: 0,
        planned_dhw: 0,
        savings_heating: 0,
        savings_dhw: 2137,
        unit: "kWh"
    },
    {
        vertical_column: "electric consumption",
        current_heating: 0,
        current_dhw: 0,
        planned_heating: 445,
        planned_dhw: 377,
        savings_heating: -445,
        savings_dhw: -377,
        unit: "kWh"
    },
    {
        vertical_column: "solar consumption",
        current_heating: 0,
        current_dhw: 0,
        planned_heating: 0,
        planned_dhw: 0,
        savings_heating: 0,
        savings_dhw: 0,
        unit: "kWh"
    },
    {
        vertical_column: "",
        current_heating: "",
        current_dhw: "",
        planned_heating: "",
        planned_dhw: "",
        savings_heating: "",
        savings_dhw: "",
        unit: ""
    },
    {
        vertical_column: "fuel energy bill",
        current_heating: 0,
        current_dhw: 151,
        planned_heating: 0,
        planned_dhw: 0,
        savings_heating: 0,
        savings_dhw: 151,
        unit: "€"
    },
    {
        vertical_column: "electric energy bill",
        current_heating: 0,
        current_dhw: 0,
        planned_heating: 68,
        planned_dhw: 58,
        savings_heating: -68,
        savings_dhw: -58,
        unit: "€"
    },
    {
        vertical_column: "energy bill",
        current_heating: 0,
        current_dhw: 151,
        planned_heating: 68,
        planned_dhw: 58,
        savings_heating: -68,
        savings_dhw: 93,
        unit: "€"
    },
    {
        vertical_column: "intervention cost",
        current_heating: "",
        current_dhw: "",
        planned_heating: "",
        planned_dhw: "",
        savings_heating: "",
        savings_dhw: "21618 ",
        unit: " €"
    },
    {
        vertical_column: "",
        current_heating: "current",
        current_dhw: "current",
        planned_heating: "planned",
        planned_dhw: "planned",
        savings_heating: "savings",
        savings_dhw: "savings",
        unit: ""
    },
]
const energyBalanceData = [
    {
        row_name: "Ewall = outward heat transfer (external walls)",
        current: 409,
        planned: 2425,
        difference: -2016,
        unit: "kWh"
    },
    {
        row_name: "Ewin = heat transfer across windows (conduction/convection)",
        current: 686,
        planned: 686,
        difference: 0,
        unit: "kWh"
    },
    {
        row_name: "Efloor = heat transfer through the floor",
        current: 0,
        planned: 0,
        difference: 0,
        unit: "kWh"
    },
    {
        row_name: "Eroof = heat transfer through the roof",
        current: 0,
        planned: 0,
        difference: 0,
        unit: "kWh"
    },
    {
        row_name: "Ev = heat transfer due to ventilation (air exchange)",
        current: 571,
        planned: 571,
        difference: 0,
        unit: "kWh"
    },
    {
        row_name: "Eis = internal heat source due to persons and equipment",
        current: -980,
        planned: -980,
        difference: 0,
        unit: "kWh"
    },
    {
        row_name: "Eswin = solar radiation across the windows",
        current: -1093,
        planned: -1093,
        difference: 0,
        unit: "kWh"
    },
    {
        row_name: "Heating",
        current: "",
        planned: "",
        difference: "",
        unit: ""
    },
    {
        row_name: "Ed = needed thermal energy",
        current: -408,
        planned: 1609,
        difference: -2016,
        unit: "kWh"
    },
    {
        row_name: "Ef = consumed fuel energy",
        current: 0,
        planned: 0,
        difference: 0,
        unit: "kWh"
    },
    {
        row_name: "Eel = consumed electric energy",
        current: 0,
        planned: 445,
        difference: -445,
        unit: "kWh"
    },
    {
        row_name: "Hot water",
        current: "",
        planned: "",
        difference: "",
        unit: ""
    },
    {
        row_name: "DHW Ed = needed thermal energy",
        current: 1526,
        planned: 1526,
        difference: 0,
        unit: "kWh"
    },
    {
        row_name: "DHW Ef = consumed fuel energy",
        current: 2137,
        planned: 0,
        difference: 2137,
        unit: "kWh"
    },
    {
        row_name: "DHW Eel = consumed electric energy",
        current: 0,
        planned: 377,
        difference: -377,
        unit: "kWh"
    },

]

export {uvData, energyData, billData, investData, detailsData, energyBalanceData}