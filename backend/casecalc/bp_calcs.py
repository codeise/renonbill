from casecalc.bp_helper_functions import get_renovation_count_from_bp_cases, get_value_from_oc_projects, \
    get_investments_by_bp_project, get_value_from_bp_projects, get_investments_by_oc_project, \
    get_government_subsidy_from_bp_cases
import numpy_financial as npf


def initialize_ui_output(cases, year, bp_list, oc_list, scheme_year, financing_duration):
    financing_year = year + financing_duration
    max_year = scheme_year
    if financing_year > max_year:
        max_year = financing_year
    ui_output = {
        'max_year': scheme_year - 1,
        'financing_year': year + financing_duration - 1,
        'results': [
            {'name': 'Investment cost of interventions for all buildings'} | dict.fromkeys(range(1, year + 1), 0),
            {'name': 'Investment cost of  interventions for all (taking into account government subventions)'} |
            dict.fromkeys(range(1, year + 1), 0),
            {'name': 'Investment financed by the bank'} | dict.fromkeys(range(1, year + 1), 0),
            {'name': 'Remaining investment financed by the utility'} | dict.fromkeys(range(1, year + 1), 0),
            {'name': 'Additional Annual bill savings generated (€/year) '} | dict.fromkeys(range(1, year + 1), 0),
            {'name': 'Additional Yearly energy savings generated (kWh/year)'} | dict.fromkeys(range(1, year + 1), 0)
        ],
        'on_bill_components': [],
        'energy_savings': [],
        'total_renovation_counts': [{'name': 'Total Renovation Counts'} | dict.fromkeys(range(1, year + 1), 0)],
        'investments': [
            {'name': 'Intervention costs of all dwellings (also considering government schemes)'} |
            dict.fromkeys(range(1, year + 1), 0),
            {'name': 'TOTAL INVESTMENTS PER YEAR'} | dict.fromkeys(range(1, year + 1), 0),
            {'name': 'CUMULATED INVESTMENTS'} | dict.fromkeys(range(1, year + 1), 0),
        ],
        'operational_costs': [
            {'name': 'Financial Repayments'} | dict.fromkeys(range(1, scheme_year), 0),
            {'name': 'Total Operational Costs'} | dict.fromkeys(range(1, scheme_year), 0)
        ],
        'revenues': [
            {'name': 'Total Net Profits'} | dict.fromkeys(range(1, scheme_year), 0),
            {'name': 'Cumulated Net Profits'} | dict.fromkeys(range(1, scheme_year), 0),
            {'name': 'Rate of Interests'} | dict.fromkeys(range(1, scheme_year), 0),
            {'name': 'Total Revenues'}
        ],
        'cash_values': [
            {'name': 'Cumulated Investments and Costs'} | dict.fromkeys(range(1, scheme_year), 0),
            {'name': 'Cumulated Revenues'} | dict.fromkeys(range(1, scheme_year), 0),
            {'name': 'Cash Positions'} | dict.fromkeys(range(1, scheme_year), 0),
        ],
        'energy_savings_generated': [
            {'name': 'Total Energy Savings'} | dict.fromkeys(range(1, max_year), 0),
            {'name': 'Cumulated Energy Savings'} | dict.fromkeys(range(1, max_year), 0),
        ],
    }

    for i in range(0, cases.count()):
        ui_output['on_bill_components'].append(dict.fromkeys(range(1, year + 1), 0))
        ui_output['energy_savings'].append(dict.fromkeys(range(1, max_year), 0))
        ui_output['energy_savings_generated'].append({'name': i + 1} | dict.fromkeys(range(1, max_year), 0))
    for bp_inv in bp_list:
        ui_output['investments'].append({'name': bp_inv.name} | dict.fromkeys(range(1, year + 1), 0))
    for oc_inv in oc_list:
        ui_output['operational_costs'].append({'name': oc_inv.name} | dict.fromkeys(range(1, scheme_year + 1), 0))
    return ui_output


def calculate(project, cases, unitary_costs, bill_savings, energy_savings):
    ordered_cases = cases.order_by('id')
    scheme_year = 0
    for case in ordered_cases:
        if int(case.common_params['on_bill_scheme']) > scheme_year:
            scheme_year = case.common_params['on_bill_scheme']
    scheme_year += project.params['bp_year']
    financing_duration = int(get_value_from_oc_projects(project.id, "FI Financing duration"))
    bp_project_investments = get_investments_by_bp_project(project.id)
    oc_project_investments = get_investments_by_oc_project(project.id)
    ui_output = \
        initialize_ui_output(ordered_cases, project.params['bp_year'], bp_project_investments,
                             oc_project_investments, scheme_year, financing_duration)

    for i in range(1, project.params['bp_year'] + 1):
        for case in ordered_cases:
            ui_output['total_renovation_counts'][0][i] += get_renovation_count_from_bp_cases(case.id, i)

    calculate_output_results(bill_savings, ordered_cases, energy_savings, project, ui_output, unitary_costs)
    calculate_on_bill_components(ordered_cases, project, ui_output)
    calculate_energy_savings(ordered_cases, energy_savings, project, ui_output)
    revenue_values = calc_revenue_values(project, ordered_cases, ui_output, scheme_year, financing_duration)
    calculate_investment_values(bp_project_investments, project, ui_output)
    calculate_operational_costs(oc_project_investments, project, revenue_values, ui_output, scheme_year)
    calculate_revenues(scheme_year, project, revenue_values, ui_output)
    calculate_cash_position_values(scheme_year, project, ui_output)
    calculate_energy_savings_generated(ordered_cases, scheme_year, project, ui_output)
    return ui_output


def calculate_energy_savings_generated(cases, scheme_year, project, ui_output):
    for i in range(0, len(cases)):
        for j in range(1, project.params['bp_year'] + 1):
            for k in range(j, j + scheme_year - project.params['bp_year']):
                ui_output['energy_savings_generated'][i + 2][k] += ui_output['energy_savings'][i][j]

    for i in range(0, len(cases)):
        for j in range(1, scheme_year):
            ui_output['energy_savings_generated'][0][j] += ui_output['energy_savings_generated'][i][j]
    for i in range(1, scheme_year):
        if i == 1:
            ui_output['energy_savings_generated'][1][i] = ui_output['energy_savings_generated'][0][i]
        else:
            ui_output['energy_savings_generated'][1][i] = \
                ui_output['energy_savings_generated'][1][i - 1] + ui_output['energy_savings_generated'][0][i]


def calculate_cash_position_values(max_year, project, ui_output):
    for i in range(1, max_year):
        if i == 1:
            ui_output['cash_values'][0][i] = ui_output['operational_costs'][1][i] - ui_output['investments'][1][i]
            ui_output['cash_values'][1][i] = ui_output['revenues'][3][i]
        elif i <= project.params['bp_year']:
            ui_output['cash_values'][0][i] = ui_output['operational_costs'][1][i] - \
                                             ui_output['investments'][1][i] + ui_output['cash_values'][0][i - 1]
            ui_output['cash_values'][1][i] = ui_output['cash_values'][1][i - 1] + ui_output['revenues'][3][i]
        else:
            ui_output['cash_values'][0][i] = ui_output['operational_costs'][1][i] + ui_output['cash_values'][0][i - 1]
            ui_output['cash_values'][1][i] = ui_output['cash_values'][1][i - 1] + ui_output['revenues'][3][i]
        ui_output['cash_values'][2][i] = ui_output['cash_values'][0][i] + ui_output['cash_values'][1][i]


def calculate_revenues(max_year, project, revenue_values, ui_output):
    ui_output['revenues'][3].update(revenue_values['yearly_on_bill'])
    for i in range(1, max_year):
        if i <= project.params['bp_year']:
            ui_output['revenues'][0][i] = ui_output['revenues'][3][i] + ui_output['operational_costs'][1][i]
        else:
            ui_output['revenues'][0][i] = ui_output['revenues'][3][i]
        if i == 1:
            ui_output['revenues'][1][i] = ui_output['revenues'][0][i]
        else:
            ui_output['revenues'][1][i] = ui_output['revenues'][1][i - 1] + ui_output['revenues'][0][i]
        if i > project.params['bp_year']:
            ui_output['revenues'][2][i] = round(((ui_output['revenues'][1][i] /
                                                  ui_output['investments'][2][project.params['bp_year']]) - 1) * 100)
        else:
            ui_output['revenues'][2][i] = round(((ui_output['revenues'][1][i] /
                                                  ui_output['investments'][2][i]) - 1) * 100)


def calculate_operational_costs(oc_project_investments, project, revenue_values, ui_output, max_year):
    for i in range(1, max_year):
        ui_output['operational_costs'][0][i] = revenue_values['yearly_loan_fee_payment'][i] * -1
    for i in range(1, project.params['bp_year'] + 1):
        for j in range(2, len(oc_project_investments) + 2):
            ui_output['operational_costs'][j][i] = \
                round(float(get_value_from_oc_projects(project.id, list(oc_project_investments)[j - 2].name)) *
                      ui_output['total_renovation_counts'][0][i], 2)
            ui_output['operational_costs'][1][i] -= ui_output['operational_costs'][j][i]

    for i in range(1, max_year):
        ui_output['operational_costs'][1][i] -= ui_output['operational_costs'][0][i]


def calculate_investment_values(bp_project_investments, project, ui_output):
    for i in range(1, project.params['bp_year'] + 1):
        ui_output['investments'][0][i] = ui_output['results'][3][i]
        total_bp_investments = 0
        for j in range(3, 3 + len(bp_project_investments)):
            ui_output['investments'][j][i] = get_value_from_bp_projects(project.id, list(bp_project_investments)[j - 3].name, i)
            total_bp_investments += round(float(ui_output['investments'][j][i]), 2)

        ui_output['investments'][1][i] = round(float(ui_output['investments'][0][i]) + total_bp_investments, 2)
        if i == 1:
            ui_output['investments'][2][i] = ui_output['investments'][1][i]
        else:
            ui_output['investments'][2][i] = ui_output['investments'][2][i - 1] + ui_output['investments'][1][i]


def calc_revenue_values(project, cases, ui_output, max_year, financing_duration):
    revenue_year = financing_duration
    if max_year > financing_duration:
        revenue_year = max_year
    revenue_values = {
        'yearly_on_bill': dict.fromkeys(range(1, revenue_year), 0),
        'yearly_loan_fee_payment': dict.fromkeys(range(1, revenue_year), 0),
    }
    case_index = 0
    for case in cases:
        revenue_values[case_index] = dict.fromkeys(range(1, revenue_year), 0)
        for i in range(1, project.params['bp_year'] + 1):
            for j in range(i, i + case.common_params['on_bill_scheme']):
                revenue_values[case_index][j] += ui_output['on_bill_components'][case_index][i]
                revenue_values['yearly_on_bill'][j] += ui_output['on_bill_components'][case_index][i]
        case_index += 1

    pmt_values = {}
    for i in range(1, project.params['bp_year'] + 1):
        pmt_values[i] = round(npf.pmt(float(get_value_from_oc_projects(project.id, "FI Financing rate")) / 100,
                                      financing_duration, ui_output['results'][2][i], 0, 1), 2)
    for i in range(1, project.params['bp_year'] + 1):
        for j in range(i, i + int(get_value_from_oc_projects(project.id, "FI Financing duration"))):
            if j < revenue_year:
                revenue_values['yearly_loan_fee_payment'][j] += pmt_values[i]
    return revenue_values


def calculate_energy_savings(cases, energy_savings, project, ui_output):
    for i in range(1, project.params['bp_year'] + 1):
        case_index = 0
        for case in cases:
            ui_output['energy_savings'][case_index][i] = \
                round(get_renovation_count_from_bp_cases(case.id, i) * energy_savings[case.id], 2)
            case_index += 1


def calculate_on_bill_components(cases, project, ui_output):
    for i in range(1, project.params['bp_year'] + 1):
        case_index = 0
        for case in cases:
            ui_output['on_bill_components'][case_index][i] = round(
                get_renovation_count_from_bp_cases(case.id, i) * case.common_params['on_bill_component'], 2)
            case_index += 1


def calculate_output_results(bill_savings, cases, energy_savings, project, ui_output, unitary_costs):
    for i in range(1, project.params['bp_year'] + 1):
        for case in cases:
            ui_output['results'][0][i] += \
                round(get_renovation_count_from_bp_cases(case.id, i) * unitary_costs[case.id], 2)
            ui_output['results'][1][i] += \
                round(get_renovation_count_from_bp_cases(case.id, i) * unitary_costs[case.id] *
                      (1 - get_government_subsidy_from_bp_cases(case.id, i) / 100), 2)
            ui_output['results'][4][i] += \
                round(get_renovation_count_from_bp_cases(case.id, i) * bill_savings[case.id], 2)
            ui_output['results'][5][i] += \
                round(get_renovation_count_from_bp_cases(case.id, i) * energy_savings[case.id], 2)
        ui_output['results'][2][i] = round(ui_output['results'][1][i] *
                (float(get_value_from_oc_projects(project.id, '% of investment financed by FI')) / 100), 2)
        ui_output['results'][3][i] = round(ui_output['results'][1][i] - ui_output['results'][2][i], 2)

