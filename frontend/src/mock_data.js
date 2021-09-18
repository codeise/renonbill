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
    {energy: "Energy At Risk"},
    {energy: "VaR", exp: "0 [0]"},
    {energy: "CVaR", exp: "0 [0]"},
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

const negativeData = [
    {
        name: '',
        pv: -3000,
    },
    {
        name: '',
        pv: -3100,
    },
    {
        name: '',
        pv: -3150,
    },
    {
        name: '',
        pv: -3150,

    },
    {
        name: '',
        pv: -3100,
    },
    {
        name: '',
        pv: -3000,
    },
    {
        name: '',
        pv: -2800,
    },
    {
        name: '',
        pv: -2650,
    },
    {
        name: '',
        pv: -2500,
    },
    {
        name: '',
        pv: -2300,
    },
    {
        name: '',
        pv: -2100,
    },
    {
        name: '',
        pv: -1900,
    },
    {
        name: '',
        pv: -1600,
    },
    {
        name: '',
        pv: -1200,
    },
    {
        name: '',
        pv: -1000,
    },
    {
        name: '',
        pv: -1900,
    },
    {
        name: '',
        pv: -2400,
    },
    {
        name: '',
        pv: -2800,
    },
    {
        name: '',
        pv: -3400,
    },
    {
        name: '',
        pv: -4000,
    },
];
const verticalData = [
    {
        name: 'Page A',
        pv: 0,
    },
    {
        name: 'Page B',
        pv: 100,
    },
    {
        name: 'Page C',
        pv: 100,
    },
    {
        name: 'Page D',
        pv: 100,
    },
    {
        name: 'Page E',
        pv: 0,
    },
    {
        name: 'Page F',
        pv: 350,
    },
    {
        name: 'Page G',
        pv: 150,
    },
    {
        name: 'Page H',
        pv: 230,
    },
    {
        name: 'Page I',
        pv: 230,
    },
    {
        name: 'Page J',
        pv: 230,
    },
    {
        name: 'Page K',
        pv: 300,
    },
    {
        name: 'Page L',
        pv: 100,
    },
    {
        name: 'Page M',
        pv: 150,
    },
    {
        name: 'Page N',
        pv: 250,
    },
    {
        name: 'Page O',
        pv: 650,
    },
    {
        name: 'Page P',
        pv: 450,
    },
    {
        name: 'Page R',
        pv: 300,
    },
    {
        name: 'Page S',
        pv: 450,
    },
    {
        name: 'Page T',
        pv: 250,
    },
    {
        name: 'Page U',
        pv: 400,
    },
    {
        name: 'Page V',
        pv: 700,
    },
    {
        name: 'Page Z',
        pv: 600,
    },
    {
        name: 'x',
        pv: 550,
    },
    {
        name: 'x1',
        pv: 700,
    },
    {
        name: 'x2',
        pv: 550,
    },
    {
        name: 'x3',
        pv: 700,
    },
    {
        name: 'x4',
        pv: 500,
    },
    {
        name: 'x5',
        pv: 400,
    },
    {
        name: 'x6',
        pv: 450,
    },
    {
        name: 'x7',
        pv: 300,
    },
    {
        name: 'x8',
        pv: 350,
    },
    {
        name: 'x9',
        pv: 370,
    },
    {
        name: 'x10',
        pv: 400,
    },
];
const dotsData = [
    {x: 15, y: -400, z: 200},
    {x: 20, y: -392, z: 260},
    {x: 25, y: -385, z: 200},
    {x: 30, y: -377, z: 280},
    {x: 35, y: -369, z: 500},
    {x: 40, y: -361, z: 500},
    {x: 45, y: -353, z: 500},
    {x: 50, y: -346, z: 500},
    {x: 55, y: -338, z: 500},
    {x: 60, y: -329, z: 500},
    {x: 65, y: -321, z: 500},
    {x: 70, y: -313, z: 500},
    {x: 75, y: -305, z: 500},
    {x: 80, y: -297, z: 500},
    {x: 85, y: -305, z: 500},
    {x: 90, y: -313, z: 500},
    {x: 95, y: -321, z: 100},
    {x: 100, y: -329, z: 200},
];
const greenDotsData = [

    {x: 55, y: -417, z: 500},
    {x: 60, y: -409, z: 500},
    {x: 65, y: -401, z: 500},
    {x: 70, y: -393, z: 500},
    {x: 75, y: -385, z: 500},
    {x: 82, y: -415, z: 500},

];
const values = [
    {npv: -119788 + " Є", irr: ".%", pi: "-.16", pbp: 11.1, dpbp: -1.2},

]
const mcValues = [
    {type: "NPV", expValues: -119560, confidence: "± " + 7919, symbol: "Є"},
    {type: "IRR", expValues: -.1, confidence: "±.", symbol: "%"},
    {type: "PI", expValues: -.14, confidence: "± " + .54},
    {type: "PBP", expValues: 10.9, confidence: "± " + 6.77, symbol: "yrs."},
    {type: "DPBP", expValues: -2.7, confidence: "± " + 28.52, symbol: "yrs."},

]
const mcRiskValues = [
    {type: "NPV", var: "-172200 [-52639]", cvar: "-183545 [-63985]", symbol: "Є"},
    {type: "IRR", var: ". [.1]", cvar: "-1.94 [-1.84]", symbol: "%"},
    {type: "DPBP", var: "4.7 [7.4]", cvar: "6.0 [8.8]", symbol: "yrs."},
]
let npvColumns = [
    {
        name: 'NPV',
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
        name: 'PBP',
        selector: 'pbp',
    },
    {
        name: 'DPBP',
        selector: 'dpbp',
    },


];
let mcNpvColumns = [
    {
        name: '',
        selector: 'type',
        maxWidth: "73px",
        minWidth: "73px"
    },
    {
        name: 'exp.values',
        selector: 'expValues',
        minWidth: "135px"
    },
    {
        name: '99% confidence',
        selector: 'confidence',
        minWidth: "135px"
    },
    {
        name: '',
        selector: 'symbol',
        maxWidth: "57px",
        minWidth: "57px"
    },

];
let mcNpvRiskColumns = [
    {
        name: '',
        selector: 'type',
        maxWidth: "73px",
        minWidth: "73px"
    },
    {
        name: 'VaR',
        selector: 'var',
    },
    {
        name: 'CVaR',
        selector: 'cvar',
    },
    {
        name: '',
        selector: 'symbol',
        maxWidth: "57px",
        minWidth: "57px"
    },

];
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
            /*   paddingLeft: '8px', // override the cell padding for data cells
               paddingRight: '8px',*/
        },
    }
};

export {
    uvData, energyData, billData, investData,
    negativeData, verticalData, dotsData, greenDotsData, values, mcValues,
    mcRiskValues, npvColumns, mcNpvColumns, mcNpvRiskColumns, styles
}