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

export {uvData, energyData, billData, investData}