from casecalc.bp_helper_functions import get_data_from_bp_cases, get_data_from_oc_projects, \
    get_investments_by_bp_project, \
    get_data_from_bp_projects, get_investments_by_oc_project
import numpy_financial as npf


def initialize_ui_output(year, cases, bp_list, oc_list):
    case = cases.first()
    revenue_year = year + case.common_params['on_bill_component'] - 1
    ui_output = {
        'results': {
            'total_investment_cost': dict.fromkeys(range(1, year), 0),
            'government_subventions': dict.fromkeys(range(1, year), 0),
            'bank_financed_investment': dict.fromkeys(range(1, year), 0),
            'utility_financed_investment': dict.fromkeys(range(1, year), 0),
            'additional_bill_savings': dict.fromkeys(range(1, year), 0),
            'additional_energy_savings': dict.fromkeys(range(1, year), 0)
        },
        'on_bill_component': {},
        'energy_savings': {},
        'total_renovation_count': dict.fromkeys(range(1, year), 0),
        'investments': {
            'all_intervention_costs': dict.fromkeys(range(1, year), 0),
            'yearly_total_investment': dict.fromkeys(range(1, revenue_year), 0),
            'cumulative_investments': dict.fromkeys(range(1, revenue_year), 0),
        },
        'operational_costs': {
            'financial_repayment': dict.fromkeys(range(1, year), 0),
            'yearly_total_operational_costs': dict.fromkeys(range(1, revenue_year), 0),
        },
        'revenues': {
            'total_net_profit': dict.fromkeys(range(1, revenue_year), 0),
            'cumulated_net_profit': dict.fromkeys(range(1, revenue_year), 0),
        },
        'cash_values': {
            'cumulated_revenues': dict.fromkeys(range(1, revenue_year), 0),
            'cumulated_investments_costs': dict.fromkeys(range(1, revenue_year), 0),
            'cash_position': dict.fromkeys(range(1, revenue_year), 0),
        },
        'roi': dict.fromkeys(range(1, revenue_year), 0),
        'cumulative_energy_savings': dict.fromkeys(range(1, revenue_year), 0),
    }

    for case in cases:
        ui_output['on_bill_component'][case.id] = dict.fromkeys(range(1, year), 0)
        ui_output['energy_savings'][case.id] = dict.fromkeys(range(1, year), 0)
        ui_output['revenues'][case.id] = dict.fromkeys(range(1, year), 0)

    for bp_inv in bp_list:
        ui_output['investments'][bp_inv.name] = dict.fromkeys(range(1, year), 0)
    for oc_inv in oc_list:
        ui_output['operational_costs'][oc_inv.name] = dict.fromkeys(range(1, year), 0)
    return ui_output


def calc_revenue_values(project, cases, ui_output):
    case = cases.first()
    revenue_values = {
        'yearly_on_bill':
            dict.fromkeys(range(1, project.params['bp_year'] + case.common_params['on_bill_component']), 0),
        'yearly_loan_fee_payment':
            dict.fromkeys(range(1, project.params['bp_year'] + case.common_params['on_bill_component']), 0),
    }

    for i in range(1, project.params['bp_year'] + 1):
        for j in range(i, i + case.common_params['on_bill_component']):
            revenue_values['yearly_on_bill'][j] += ui_output['on_bill_component'][case.id][i]

    pmt_values = {}
    for i in range(1, project.params['bp_year'] + 1):
        pmt_values[i] = npf.pmt(float(get_data_from_oc_projects(project.id, "FI Finacing rate").value) / 100,
                                int(get_data_from_oc_projects(project.id, "FI Finacing duration").value),
                                ui_output['results']['bank_financed_investment'][i], 0, 1)

    for i in range(1, project.params['bp_year'] + 1):
        for j in range(i, i + int(get_data_from_oc_projects(project.id, "FI Finacing duration").value)):
            revenue_values['yearly_loan_fee_payment'][j] += pmt_values[i]
    return revenue_values


def calc_energy_savings(cases, project, ui_output):
    case = cases.first()
    yearly_energy_saving = {
        case.id: dict.fromkeys(range(1, project.params['bp_year'] + case.common_params['on_bill_component']), 0),
    }
    for i in range(1, project.params['bp_year'] + 1):
        for j in range(i, i + case.common_params['on_bill_component']):
            yearly_energy_saving[case.id][j] += ui_output['energy_savings'][case.id][i]
    return yearly_energy_saving


def calculate(project, cases, unitary_costs, bill_savings, energy_savings):
    bp_project_investments = get_investments_by_bp_project(project.id)
    oc_project_investments = get_investments_by_oc_project(project.id)
    ui_output = \
        initialize_ui_output(project.params['bp_year'] + 1, cases, bp_project_investments, oc_project_investments)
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

            ui_output['on_bill_component'][case.id][i] = \
                get_data_from_bp_cases(case.id, i).renovation_count * case.common_params['on_bill_component']

            ui_output['energy_savings'][case.id][i] = \
                get_data_from_bp_cases(case.id, i).renovation_count * energy_savings[case.id]

            ui_output['total_renovation_count'][i] += get_data_from_bp_cases(case.id, i).renovation_count

        ui_output['results']['bank_financed_investment'][i] = \
            ui_output['results']['government_subventions'][i] * \
            float(get_data_from_oc_projects(project.id, "% of investment financed by FI").value) / 100

        ui_output['results']['utility_financed_investment'][i] = \
            ui_output['results']['government_subventions'][i] - ui_output['results']['bank_financed_investment'][i]

    revenue_values = calc_revenue_values(project, cases, ui_output)

    for i in range(1, project.params['bp_year'] + 1):
        ui_output['investments']['all_intervention_costs'][i] = \
            ui_output['results']['bank_financed_investment'][i]
        total_bp_investments = 0

        for bp_investment in bp_project_investments:
            ui_output['investments'][bp_investment.name][i] = \
                get_data_from_bp_projects(project.id, bp_investment.name, i).value
            total_bp_investments += float(ui_output['investments'][bp_investment.name][i])

        ui_output['investments']['yearly_total_investment'][i] = \
            float(ui_output['investments']['all_intervention_costs'][i]) + total_bp_investments

        if i == 1:
            ui_output['investments']['cumulative_investments'][i] = \
                ui_output['investments']['yearly_total_investment'][i]
        else:
            ui_output['investments']['cumulative_investments'][i] = \
                ui_output['investments']['cumulative_investments'][i - 1] + \
                ui_output['investments']['yearly_total_investment'][i]

        ui_output['operational_costs']['financial_repayment'] = revenue_values['yearly_on_bill']
        ui_output['operational_costs']['yearly_total_operational_costs'][i] -= \
            ui_output['operational_costs']['financial_repayment'][i]

        for oc_investment in oc_project_investments:
            ui_output['operational_costs'][oc_investment.name][i] = \
                float(get_data_from_oc_projects(project.id, oc_investment.name).value) * \
                ui_output['total_renovation_count'][i]
            ui_output['operational_costs']['yearly_total_operational_costs'][i] -= \
                ui_output['operational_costs'][oc_investment.name][i]

    for i in range(1, project.params['bp_year'] + cases.first().common_params['on_bill_component']):
        ui_output['revenues']['total_net_profit'][i] = \
            revenue_values['yearly_on_bill'][i] + ui_output['operational_costs']['yearly_total_operational_costs'][i]
        if i == 1:
            ui_output['revenues']['cumulated_net_profit'][i] = ui_output['revenues']['total_net_profit'][i]
            ui_output['cash_values']['cumulated_revenues'][i] = revenue_values['yearly_on_bill'][i]
            ui_output['cash_values']['cumulated_investments_costs'][i] = \
                ui_output['operational_costs']['yearly_total_operational_costs'][i] - \
                ui_output['investments']['yearly_total_investment'][i]
        else:
            ui_output['revenues']['cumulated_net_profit'][i] = \
                ui_output['revenues']['cumulated_net_profit'][i - 1] + ui_output['revenues']['total_net_profit'][i]
            ui_output['cash_values']['cumulated_revenues'][i] = \
                ui_output['cash_values']['cumulated_revenues'][i - 1] + revenue_values['yearly_on_bill'][i]
            ui_output['cash_values']['cumulated_investments_costs'][i] = \
                ui_output['cash_values']['cumulated_investments_costs'][i - 1] + \
                ui_output['operational_costs']['yearly_total_operational_costs'][i] - \
                ui_output['investments']['yearly_total_investment'][i]
        ui_output['cash_values']['cash_position'][i] = \
            ui_output['cash_values']['cumulated_revenues'][i] + \
            ui_output['cash_values']['cumulated_investments_costs'][i]
        if i <= project.params['bp_year']:
            ui_output['roi'][i] = round((ui_output['revenues']['cumulated_net_profit'][i] /
                                         ui_output['investments']['cumulative_investments'][i] - 1) * 100)
        else:
            ui_output['roi'][i] = round(
                (ui_output['revenues']['cumulated_net_profit'][i] /
                 ui_output['investments']['cumulative_investments'][project.params['bp_year']] - 1) * 100)

    yearly_energy_savings = calc_energy_savings(cases, project, ui_output)
    for i in range(1, project.params['bp_year'] + cases.first().common_params['on_bill_component']):
        if i == 1:
            ui_output['cumulative_energy_savings'][i] = yearly_energy_savings[cases.first().id][i]
        elif i == 2:
            ui_output['cumulative_energy_savings'][i] = yearly_energy_savings[cases.first().id][i] + yearly_energy_savings[cases.first().id][i - 1]
        else:
            ui_output['cumulative_energy_savings'][i] = yearly_energy_savings[cases.first().id][i] + ui_output['cumulative_energy_savings'][i - 1]
    return ui_output
