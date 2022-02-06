from casecalc.bp_helper_functions import get_data_from_bp_cases, get_data_from_oc_projects, \
    get_investments_by_bp_project, \
    get_data_from_bp_projects, get_investments_by_oc_project
import numpy_financial as npf


def initialize_ui_output(cases, year, bp_list, oc_list, max_on_bill_scheme):
    ui_output = {
        'results': {
            'total_investment_cost': dict.fromkeys(range(1, year + 1), 0),
            'government_subventions': dict.fromkeys(range(1, year + 1), 0),
            'bank_financed_investment': dict.fromkeys(range(1, year + 1), 0),
            'utility_financed_investment': dict.fromkeys(range(1, year + 1), 0),
            'additional_bill_savings': dict.fromkeys(range(1, year + 1), 0),
            'additional_energy_savings': dict.fromkeys(range(1, year + 1), 0)
        },
        'on_bill_components': {},
        'energy_savings': {},
        'total_renovation_counts': dict.fromkeys(range(1, year + 1), 0),
        'investments': {
            'all_intervention_costs': dict.fromkeys(range(1, year + 1), 0),
            'yearly_total_investment': dict.fromkeys(range(1, year + 1), 0),
            'cumulated_investments': dict.fromkeys(range(1, year + 1), 0),
        },
        'operational_costs': {
            'financial_repayment': dict.fromkeys(range(1, max_on_bill_scheme + 1), 0),
            'total_operational_costs': dict.fromkeys(range(1, max_on_bill_scheme + 1), 0)
        },
        'revenues': {
            'total_net_profits': dict.fromkeys(range(1, max_on_bill_scheme + 1), 0),
            'cumulated_net_profits': dict.fromkeys(range(1, max_on_bill_scheme + 1), 0),
            'rate_of_interest': dict.fromkeys(range(1, max_on_bill_scheme + 1), 0),
        },
        'cash_values': {
            'cumulated_investments_and_costs': dict.fromkeys(range(1, max_on_bill_scheme + 1), 0),
            'cumulated_revenues': dict.fromkeys(range(1, max_on_bill_scheme + 1), 0),
            'cash_position': dict.fromkeys(range(1, max_on_bill_scheme + 1), 0),
        }
    }

    for case in cases:
        ui_output['on_bill_components'][case.id] = dict.fromkeys(range(1, year + 1), 0)
        ui_output['energy_savings'][case.id] = dict.fromkeys(range(1, year + 1), 0)
    for bp_inv in bp_list:
        ui_output['investments'][bp_inv.name] = dict.fromkeys(range(1, year + 1), 0)
    for oc_inv in oc_list:
        ui_output['operational_costs'][oc_inv.name] = dict.fromkeys(range(1, year + 1), 0)
    return ui_output


def calculate(project, cases, unitary_costs, bill_savings, energy_savings):
    max_on_bill_scheme = 0
    for case in cases:
        if case.common_params['on_bill_scheme'] > max_on_bill_scheme:
            max_on_bill_scheme = case.common_params['on_bill_scheme']
        max_on_bill_scheme += project.params['bp_year']
    bp_project_investments = get_investments_by_bp_project(project.id)
    oc_project_investments = get_investments_by_oc_project(project.id)
    ui_output = \
        initialize_ui_output(cases, project.params['bp_year'], bp_project_investments,
                             oc_project_investments, max_on_bill_scheme)

    for i in range(1, project.params['bp_year'] + 1):
        for case in cases:
            ui_output['total_renovation_counts'][i] += get_data_from_bp_cases(case.id, i).renovation_count

    calculate_output_results(bill_savings, cases, energy_savings, project, ui_output, unitary_costs)
    calculate_on_bill_components(cases, project, ui_output)
    calculate_energy_savings(cases, energy_savings, project, ui_output)
    revenue_values = calc_revenue_values(project, cases, ui_output, max_on_bill_scheme)
    calculate_investment_values(bp_project_investments, project, ui_output)
    calculate_operational_costs(oc_project_investments, project, revenue_values, ui_output, max_on_bill_scheme)
    calculate_revenues(max_on_bill_scheme, project, revenue_values, ui_output)
    calculate_cash_position_values(max_on_bill_scheme, project, ui_output)


def calculate_cash_position_values(max_on_bill_scheme, project, ui_output):
    for i in range(1, max_on_bill_scheme + 1):
        if i == 1:
            ui_output['cash_values']['cumulated_investments_and_costs'][i] = \
                ui_output['operational_costs']['total_operational_costs'][i] - \
                ui_output['investments']['yearly_total_investment'][i]
            ui_output['cash_values']['cumulated_revenues'][i] = ui_output['revenues']['total_revenues'][i]
        elif i <= project.params['bp_year']:
            ui_output['cash_values']['cumulated_investments_and_costs'][i] = \
                ui_output['operational_costs']['total_operational_costs'][i] - \
                ui_output['investments']['yearly_total_investment'][i] + \
                ui_output['cash_values']['cumulated_investments_and_costs'][i - 1]
            ui_output['cash_values']['cumulated_revenues'][i] = \
                ui_output['cash_values']['cumulated_revenues'][i - 1] + ui_output['revenues']['total_revenues'][i]
        else:
            ui_output['cash_values']['cumulated_investments_and_costs'][i] = \
                ui_output['operational_costs']['total_operational_costs'][i] + \
                ui_output['cash_values']['cumulated_investments_and_costs'][i - 1]
            ui_output['cash_values']['cumulated_revenues'][i] = \
                ui_output['cash_values']['cumulated_revenues'][i - 1] + ui_output['revenues']['total_revenues'][i]
        ui_output['cash_values']['cash_position'][i] = \
            ui_output['cash_values']['cumulated_investments_and_costs'][i] + \
            ui_output['cash_values']['cumulated_revenues'][i]


def calculate_revenues(max_on_bill_scheme, project, revenue_values, ui_output):
    ui_output['revenues']['total_revenues'] = revenue_values['yearly_on_bill']
    for i in range(1, max_on_bill_scheme + 1):
        if i <= project.params['bp_year']:
            ui_output['revenues']['total_net_profits'][i] = \
                ui_output['revenues']['total_revenues'][i] + \
                ui_output['operational_costs']['total_operational_costs'][i]
        else:
            ui_output['revenues']['total_net_profits'][i] = \
                ui_output['revenues']['total_revenues'][i]
        if i == 1:
            ui_output['revenues']['cumulated_net_profits'][i] = ui_output['revenues']['total_net_profits'][i]
        else:
            ui_output['revenues']['cumulated_net_profits'][i] = \
                ui_output['revenues']['cumulated_net_profits'][i - 1] + ui_output['revenues']['total_net_profits'][i]
        if i > project.params['bp_year']:
            ui_output['revenues']['rate_of_interest'][i] = \
                (ui_output['revenues']['cumulated_net_profits'][i] /
                 ui_output['investments']['cumulated_investments'][project.params['bp_year']]) - 1
        else:
            ui_output['revenues']['rate_of_interest'][i] = \
                (ui_output['revenues']['cumulated_net_profits'][i] /
                 ui_output['investments']['cumulated_investments'][i]) - 1


def calculate_operational_costs(oc_project_investments, project, revenue_values, ui_output, max_on_bill_scheme):
    for i in range(1, project.params['bp_year'] + 1):
        ui_output['operational_costs']['financial_repayment'][i] = revenue_values['yearly_loan_fee_payment'][i]
        for oc_inv in oc_project_investments:
            ui_output['operational_costs'][oc_inv.name][i] = \
                float(get_data_from_oc_projects(project.id, oc_inv.name).value) * \
                ui_output['total_renovation_counts'][i]
            ui_output['operational_costs']['total_operational_costs'][i] -= \
                ui_output['operational_costs'][oc_inv.name][i]
    for i in range(1, max_on_bill_scheme + 1):
        ui_output['operational_costs']['total_operational_costs'][i] -= \
            ui_output['operational_costs']['financial_repayment'][i]


def calculate_investment_values(bp_project_investments, project, ui_output):
    for i in range(1, project.params['bp_year'] + 1):
        ui_output['investments']['all_intervention_costs'][i] = ui_output['results']['utility_financed_investment'][i]
        total_bp_investments = 0
        for bp_inv in bp_project_investments:
            ui_output['investments'][bp_inv.name][i] = get_data_from_bp_projects(project.id, bp_inv.name, i).value
            total_bp_investments += float(ui_output['investments'][bp_inv.name][i])
        ui_output['investments']['yearly_total_investment'][i] = \
            float(ui_output['investments']['all_intervention_costs'][i]) + total_bp_investments
        if i == 1:
            ui_output['investments']['cumulated_investments'][i] = \
                ui_output['investments']['yearly_total_investment'][i]
        else:
            ui_output['investments']['cumulated_investments'][i] = \
                ui_output['investments']['cumulated_investments'][i - 1] + \
                ui_output['investments']['yearly_total_investment'][i]


def calc_revenue_values(project, cases, ui_output, max_on_bill_scheme):
    revenue_values = {
        'yearly_on_bill':
            dict.fromkeys(range(1, project.params['bp_year'] + max_on_bill_scheme), 0),
        'yearly_loan_fee_payment':
            dict.fromkeys(range(1, project.params['bp_year'] + max_on_bill_scheme), 0),
    }
    for case in cases:
        revenue_values[case.id] = dict.fromkeys(range(1, max_on_bill_scheme + 1), 0)
        for i in range(1, project.params['bp_year'] + 1):
            for j in range(i, i + case.common_params['on_bill_scheme']):
                if ui_output['on_bill_components'][case.id][i]:
                    revenue_values[case.id][j] += ui_output['on_bill_components'][case.id][i]
                    revenue_values['yearly_on_bill'][j] += ui_output['on_bill_components'][case.id][i]

    pmt_values = {}
    for i in range(1, project.params['bp_year'] + 1):
        pmt_values[i] = npf.pmt(float(get_data_from_oc_projects(project.id, "FI Financing rate").value) / 100,
                                int(get_data_from_oc_projects(project.id, "FI Financing duration").value),
                                ui_output['results']['bank_financed_investment'][i], 0, 1)
    for i in range(1, project.params['bp_year'] + 1):
        for j in range(i, i + int(get_data_from_oc_projects(project.id, "FI Financing duration").value)):
            revenue_values['yearly_loan_fee_payment'][j] += pmt_values[i]
    return revenue_values


def calculate_energy_savings(cases, energy_savings, project, ui_output):
    for i in range(1, project.params['bp_year'] + 1):
        for case in cases:
            ui_output['energy_savings'][case.id][i] = \
                get_data_from_bp_cases(case.id, i).renovation_count * energy_savings[case.id]


def calculate_on_bill_components(cases, project, ui_output):
    for i in range(1, project.params['bp_year'] + 1):
        for case in cases:
            ui_output['on_bill_components'][case.id][i] = \
                get_data_from_bp_cases(case.id, i).renovation_count * case.common_params['on_bill_scheme']


def calculate_output_results(bill_savings, cases, energy_savings, project, ui_output, unitary_costs):
    for i in range(1, project.params['bp_year'] + 1):
        for case in cases:
            ui_output['results']['total_investment_cost'][i] += \
                get_data_from_bp_cases(case.id, i).renovation_count * unitary_costs[case.id]
            ui_output['results']['government_subventions'][i] += \
                get_data_from_bp_cases(case.id, i).renovation_count * unitary_costs[case.id] * \
                (1 - get_data_from_bp_cases(case.id, i).government_subsidy / 100)
            ui_output['results']['additional_bill_savings'][i] += \
                get_data_from_bp_cases(case.id, i).renovation_count * bill_savings[case.id]
            ui_output['results']['additional_energy_savings'][i] += \
                get_data_from_bp_cases(case.id, i).renovation_count * energy_savings[case.id]
        ui_output['results']['bank_financed_investment'][i] = \
            ui_output['results']['government_subventions'][i] * \
            (float(get_data_from_oc_projects(project.id, '% of investment financed by FI').value) / 100)
        ui_output['results']['utility_financed_investment'][i] = \
            ui_output['results']['government_subventions'][i] - ui_output['results']['bank_financed_investment'][i]

