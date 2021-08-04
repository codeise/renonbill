const cc_columns = [
    {
        name: 'Country',
        selector: 'country',
    },
    {
        name: 'City',
        selector: 'city',
    },
    {
        name: 'HDD',
        selector: 'hdd',
    },
    {
        name: 'Zone',
        selector: 'zone',
    },
    {
        name: 'Heating on/off',
        selector: 'heatingonoff',
    },
    {
        name: 'Average Daily Solar Rad',
        selector: 'average_daily',
    },
    {
        name: 'January',
        selector: 'january',
    },
    {
        name: 'February',
        selector: 'february',
    },
    {
        name: 'March',
        selector: 'march',
    },
    {
        name: 'April',
        selector: 'April',
    },
    {
        name: 'May',
        selector: 'may',
    },
    {
        name: 'June',
        selector: 'june',
    },
    {
        name: 'July',
        selector: 'july',
    },
    {
        name: 'August',
        selector: 'august',
    },
    {
        name: 'September',
        selector: 'september',
    },
    {
        name: 'October',
        selector: 'october',
    },
    {
        name: 'November',
        selector: 'november',
    },
    {
        name: 'December',
        selector: 'december',
    },
]
const td_columns = [
    {
        name: 'Country',
        selector: 'country',
    },
    {
        name: 'Building Type',
        selector: 'building_type',
    },
    {
        name: 'Age',
        selector: 'building_year',
    },
    {
        name: 'Wall thermal transmittance [W/(m2K)',
        selector: 'wall_trans',
    },
    {
        name: 'Roof thermal transmittance [W/(m2K)',
        selector: 'roof_trans',
    },
    {
        name: 'Floor thermal transmittance [W/(m2K)',
        selector: 'floor_trans',
    },
    {
        name: 'S disp/V',
        selector: 'disp_v_ratio',
    },
    {
        name: 'Windows thermal transmittance [W/(m2K)',
        selector: 'windows_trans',
    },
    {
        name: 'Swin/Sfloor',
        selector: 'win_floor_ratio',
    },
    {
        name: 'height',
        selector: 'height',
    },
]
const ew_table_1_columns = [
    {
        name: 'External Insulation',
        selector: 'external_insulation',
    },
    {
        name: 'Thermal Conductivity',
        selector: 'thermal_conductivity',
    },
    {
        name: 'Thickness',
        selector: 'thickness',
    },
    {
        name: 'Material Cost €/m2',
        selector: 'material_cost',
    },
    {
        name: 'Installation Cost € /m2',
        selector: 'installation_cost',
    },
]
const ew_table_2_columns = [
    {
        name: 'Cost',
        selector: "cost",
    },
    {
        name: 'Value',
        selector: "value",
    },
]
const du_table_1_columns = [
    {
        name: 'Simplified Manager',
        selector: 'simplified_manager',
    },
    {
        name: 'Check',
        selector: 'check',
    },
    {
        name: 'Confidence Today',
        selector: 'conf_today',
    },
    {
        name: 'Confidence Year',
        selector: 'conf_year',
    },
]
const du_table_2_columns = []
const du_table_3_columns = []
const du_table_4_columns = []
export {
    cc_columns, td_columns, du_table_1_columns, ew_table_1_columns, ew_table_2_columns,
    du_table_2_columns, du_table_3_columns, du_table_4_columns
}