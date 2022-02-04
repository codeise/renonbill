from casecalc.bp_helper_functions import get_data_from_bp_cases, get_data_from_oc_projects, \
    get_investments_by_bp_project, \
    get_data_from_bp_projects, get_investments_by_oc_project
import numpy_financial as npf


def initialize_ui_output(cases, year, bp_list, oc_list):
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
        'total_renovation_counts': dict.fromkeys(range(1, year + 1), 0)
    }

    for case in cases:
        ui_output['on_bill_components'][case.id] = dict.fromkeys(range(1, year + 1), 0)
        ui_output['energy_savings'][case.id] = dict.fromkeys(range(1, year + 1), 0)
    return ui_output


def calculate(project, cases, unitary_costs, bill_savings, energy_savings):
    bp_project_investments = get_investments_by_bp_project(project.id)
    oc_project_investments = get_investments_by_oc_project(project.id)
    ui_output = \
        initialize_ui_output(cases, project.params['bp_year'], bp_project_investments, oc_project_investments)

    for i in range(1, project.params['bp_year'] + 1):
        for case in cases:
            ui_output['total_renovation_counts'][i] += get_data_from_bp_cases(case.id, i).renovation_count

    calculate_output_results(bill_savings, cases, energy_savings, project, ui_output, unitary_costs)
    calculate_on_bill_components(cases, project, ui_output)
    calculate_energy_savings(cases, energy_savings, project, ui_output)
    revenue_values = calc_revenue_values(project, cases, ui_output)
    x = 1


def calc_revenue_values(project, cases, ui_output):
    on_bill_scheme = 0
    for case in cases:
        if case.common_params['on_bill_scheme'] > on_bill_scheme:
            on_bill_scheme = case.common_params['on_bill_scheme']
    revenue_values = {
        'yearly_on_bill':
            dict.fromkeys(range(1, project.params['bp_year'] + on_bill_scheme), 0),
        'yearly_loan_fee_payment':
            dict.fromkeys(range(1, project.params['bp_year'] + on_bill_scheme), 0),
    }
    for case in cases:
        for i in range(1, project.params['bp_year'] + 1):
            for j in range(i, i + case.common_params['on_bill_scheme']):
                if ui_output['on_bill_components'][case.id][i]:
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

