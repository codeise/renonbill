from casecalc.bp_helper_functions import get_renovation_count_from_bp_cases, get_value_from_oc_projects, \
    get_investments_by_bp_project, get_value_from_bp_projects, get_investments_by_oc_project, \
    get_government_subsidy_from_bp_cases
import numpy_financial as npf


def initialize_ui_output(cases, year, bp_list, oc_list, max_year):
    ui_output = {
        'max_year': max_year - 1,
        'results': {
            'total_investment_cost': {'name': 'Total Investment Costs'} | dict.fromkeys(range(1, year + 1), 0),
            'government_subventions': {'name': 'Government Subventions'} | dict.fromkeys(range(1, year + 1), 0),
            'bank_financed_investment': {'name': 'Bank Financed Investment'} | dict.fromkeys(range(1, year + 1), 0),
            'utility_financed_investment': {'name': 'Utility Financed Investment'} | dict.fromkeys(range(1, year + 1), 0),
            'additional_bill_savings': {'name': 'Additional Bill Savings'} | dict.fromkeys(range(1, year + 1), 0),
            'additional_energy_savings': {'name': 'Additional Energy Savings'} | dict.fromkeys(range(1, year + 1), 0)
        },
        'on_bill_components': {},
        'energy_savings': {},
        'total_renovation_counts': {'name': 'Total Renovation Counts'} | dict.fromkeys(range(1, year + 1), 0),
        'investments': {
            'all_intervention_costs': {'name': 'All Intervention Costs'} | dict.fromkeys(range(1, year + 1), 0),
            'yearly_total_investment': {'name': 'Yearly Total Investments'} | dict.fromkeys(range(1, year + 1), 0),
            'cumulated_investments': {'name': 'Cumulated Investments'} | dict.fromkeys(range(1, year + 1), 0),
        },
        'operational_costs': {
            'financial_repayment': {'name': 'Financial Repayments'} | dict.fromkeys(range(1, max_year), 0),
            'total_operational_costs': {'name': 'Total Operational Costs'} | dict.fromkeys(range(1, max_year), 0)
        },
        'revenues': {
            'total_net_profits': {'name': 'Total Net Profits'} | dict.fromkeys(range(1, max_year), 0),
            'cumulated_net_profits': {'name': 'Cumulated Net Profits'} | dict.fromkeys(range(1, max_year), 0),
            'rate_of_interest': {'name': 'Rate of Interests'} | dict.fromkeys(range(1, max_year), 0),
        },
        'cash_values': {
            'cumulated_investments_and_costs':
                {'name': 'Cumulated Investments and Costs'} | dict.fromkeys(range(1, max_year), 0),
            'cumulated_revenues': {'name': 'Cumulated Revenues'} | dict.fromkeys(range(1, max_year), 0),
            'cash_position': {'name': 'Cash Positions'} | dict.fromkeys(range(1, max_year), 0),
        },
        'energy_savings_generated': {
            'total_energy_savings': {'name': 'Total Energy Savings'} | dict.fromkeys(range(1, max_year), 0),
            'cumulated_energy_savings': {'name': 'Cumulated Energy Savings'} | dict.fromkeys(range(1, max_year), 0),
        }
    }

    for case in cases:
        ui_output['on_bill_components'][case.id] = dict.fromkeys(range(1, year + 1), 0)
        ui_output['energy_savings'][case.id] = dict.fromkeys(range(1, year + 1), 0)
        ui_output['energy_savings_generated'][case.id] = dict.fromkeys(range(1, max_year), 0)
    for bp_inv in bp_list:
        ui_output['investments'][bp_inv.name] = {'name': bp_inv.name} | dict.fromkeys(range(1, year + 1), 0)
    for oc_inv in oc_list:
        ui_output['operational_costs'][oc_inv.name] = {'name': oc_inv.name} | dict.fromkeys(range(1, year + 1), 0)
    return ui_output


def calculate(project, cases, unitary_costs, bill_savings, energy_savings):
    max_year = 0
    for case in cases:
        if case.common_params['on_bill_scheme'] > max_year:
            max_year = case.common_params['on_bill_scheme']
    max_year += project.params['bp_year']
    bp_project_investments = get_investments_by_bp_project(project.id)
    oc_project_investments = get_investments_by_oc_project(project.id)
    ui_output = \
        initialize_ui_output(cases, project.params['bp_year'], bp_project_investments,
                             oc_project_investments, max_year)

    for i in range(1, project.params['bp_year'] + 1):
        for case in cases:
            ui_output['total_renovation_counts'][i] += get_renovation_count_from_bp_cases(case.id, i)

    calculate_output_results(bill_savings, cases, energy_savings, project, ui_output, unitary_costs)
    calculate_on_bill_components(cases, project, ui_output)
    calculate_energy_savings(cases, energy_savings, project, ui_output)
    revenue_values = calc_revenue_values(project, cases, ui_output, max_year)
    calculate_investment_values(bp_project_investments, project, ui_output)
    calculate_operational_costs(oc_project_investments, project, revenue_values, ui_output, max_year)
    calculate_revenues(max_year, project, revenue_values, ui_output)
    calculate_cash_position_values(max_year, project, ui_output)
    calculate_energy_savings_generated(cases, max_year, project, ui_output)
    return ui_output


def calculate_energy_savings_generated(cases, max_year, project, ui_output):
    for case in cases:
        for i in range(1, project.params['bp_year'] + 1):
            for j in range(i, i + case.common_params['on_bill_scheme']):
                ui_output['energy_savings_generated'][case.id][j] += \
                    ui_output['energy_savings'][case.id][i]
    for case in cases:
        for i in range(1, max_year):
            ui_output['energy_savings_generated']['total_energy_savings'][i] += \
                ui_output['energy_savings_generated'][case.id][i]
    for i in range(1, max_year):
        if i == 1:
            ui_output['energy_savings_generated']['cumulated_energy_savings'][i] = \
                ui_output['energy_savings_generated']['cumulated_energy_savings'][i]
        else:
            ui_output['energy_savings_generated']['cumulated_energy_savings'][i] = \
                ui_output['energy_savings_generated']['cumulated_energy_savings'][i - 1] + \
                ui_output['energy_savings_generated']['cumulated_energy_savings'][i]


def calculate_cash_position_values(max_year, project, ui_output):
    for i in range(1, max_year):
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


def calculate_revenues(max_year, project, revenue_values, ui_output):
    ui_output['revenues']['total_revenues'] = revenue_values['yearly_on_bill']
    for i in range(1, max_year):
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
                round((ui_output['revenues']['cumulated_net_profits'][i] /
                       ui_output['investments']['cumulated_investments'][project.params['bp_year']]) - 1)
        else:
            ui_output['revenues']['rate_of_interest'][i] = \
                round((ui_output['revenues']['cumulated_net_profits'][i] /
                       ui_output['investments']['cumulated_investments'][i]) - 1)


def calculate_operational_costs(oc_project_investments, project, revenue_values, ui_output, max_year):
    for i in range(1, max_year):
        ui_output['operational_costs']['financial_repayment'][i] = revenue_values['yearly_loan_fee_payment'][i] * -1
    for i in range(1, project.params['bp_year'] + 1):
        for oc_inv in oc_project_investments:
            ui_output['operational_costs'][oc_inv.name][i] = \
                round(float(get_value_from_oc_projects(project.id, oc_inv.name)) *
                      ui_output['total_renovation_counts'][i], 2)
            ui_output['operational_costs']['total_operational_costs'][i] -= \
                ui_output['operational_costs'][oc_inv.name][i]
    for i in range(1, max_year):
        ui_output['operational_costs']['total_operational_costs'][i] -= \
            ui_output['operational_costs']['financial_repayment'][i]


def calculate_investment_values(bp_project_investments, project, ui_output):
    for i in range(1, project.params['bp_year'] + 1):
        ui_output['investments']['all_intervention_costs'][i] = ui_output['results']['utility_financed_investment'][i]
        total_bp_investments = 0
        for bp_inv in bp_project_investments:
            ui_output['investments'][bp_inv.name][i] = get_value_from_bp_projects(project.id, bp_inv.name, i)
            total_bp_investments += round(float(ui_output['investments'][bp_inv.name][i]), 2)
        ui_output['investments']['yearly_total_investment'][i] = \
            round(float(ui_output['investments']['all_intervention_costs'][i]) + total_bp_investments, 2)
        if i == 1:
            ui_output['investments']['cumulated_investments'][i] = \
                ui_output['investments']['yearly_total_investment'][i]
        else:
            ui_output['investments']['cumulated_investments'][i] = \
                ui_output['investments']['cumulated_investments'][i - 1] + \
                ui_output['investments']['yearly_total_investment'][i]


def calc_revenue_values(project, cases, ui_output, max_year):
    revenue_values = {
        'yearly_on_bill':
            dict.fromkeys(range(1, max_year), 0),
        'yearly_loan_fee_payment':
            dict.fromkeys(range(1, max_year), 0),
    }
    for case in cases:
        revenue_values[case.id] = dict.fromkeys(range(1, max_year), 0)
        for i in range(1, project.params['bp_year'] + 1):
            for j in range(i, i + case.common_params['on_bill_scheme']):
                if ui_output['on_bill_components'][case.id][i]:
                    revenue_values[case.id][j] += ui_output['on_bill_components'][case.id][i]
                    revenue_values['yearly_on_bill'][j] += ui_output['on_bill_components'][case.id][i]

    pmt_values = {}
    for i in range(1, project.params['bp_year'] + 1):
        pmt_values[i] = round(npf.pmt(float(get_value_from_oc_projects(project.id, "FI Financing rate")) / 100,
                                      int(get_value_from_oc_projects(project.id, "FI Financing duration")),
                                      ui_output['results']['bank_financed_investment'][i], 0, 1), 2)
    for i in range(1, project.params['bp_year'] + 1):
        for j in range(i, i + int(get_value_from_oc_projects(project.id, "FI Financing duration"))):
            revenue_values['yearly_loan_fee_payment'][j] += pmt_values[i]
    return revenue_values


def calculate_energy_savings(cases, energy_savings, project, ui_output):
    for i in range(1, project.params['bp_year'] + 1):
        for case in cases:
            ui_output['energy_savings'][case.id][i] = \
                round(get_renovation_count_from_bp_cases(case.id, i) * energy_savings[case.id], 2)


def calculate_on_bill_components(cases, project, ui_output):
    for i in range(1, project.params['bp_year'] + 1):
        for case in cases:
            ui_output['on_bill_components'][case.id][i] = \
                round(get_renovation_count_from_bp_cases(case.id, i) * case.common_params['on_bill_component'], 2)


def calculate_output_results(bill_savings, cases, energy_savings, project, ui_output, unitary_costs):
    for i in range(1, project.params['bp_year'] + 1):
        for case in cases:
            ui_output['results']['total_investment_cost'][i] += \
                round(get_renovation_count_from_bp_cases(case.id, i) * unitary_costs[case.id], 2)
            ui_output['results']['government_subventions'][i] += \
                round(get_renovation_count_from_bp_cases(case.id, i) * unitary_costs[case.id] *
                      (1 - get_government_subsidy_from_bp_cases(case.id, i) / 100), 2)
            ui_output['results']['additional_bill_savings'][i] += \
                round(get_renovation_count_from_bp_cases(case.id, i) * bill_savings[case.id], 2)
            ui_output['results']['additional_energy_savings'][i] += \
                round(get_renovation_count_from_bp_cases(case.id, i) * energy_savings[case.id], 2)
        ui_output['results']['bank_financed_investment'][i] = \
            round(ui_output['results']['government_subventions'][i] *
                (float(get_value_from_oc_projects(project.id, '% of investment financed by FI')) / 100), 2)
        ui_output['results']['utility_financed_investment'][i] = \
            round(ui_output['results']['government_subventions'][i] -
                  ui_output['results']['bank_financed_investment'][i], 2)

