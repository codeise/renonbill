from casecalc.bp_helper_functions import get_data_from_bp_cases, get_data_from_oc_projects, get_investments_by_project, \
    get_data_from_bp_projects


def initialize_ui_output(year, cases):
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
        'total_renovations': dict.fromkeys(range(1, year), 0),
        'total_intervention_cost': {},
        'yearly_total_investment': {},
        'cumulated_investments': dict.fromkeys(range(1, year), 0),
    }

    for case in cases:
        ui_output['on_bill_component'][case.id] = dict.fromkeys(range(1, year), 0)
        ui_output['energy_savings'][case.id] = dict.fromkeys(range(1, year), 0)

    return ui_output


def calculate(project, cases, unitary_costs, bill_savings, energy_savings):
    ui_output = initialize_ui_output(project.params['bp_year'] + 1, cases)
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

            ui_output['total_renovations'] += get_data_from_bp_cases(case.id, i).renovation_count

        ui_output['bank_financed_investment'][i] = \
            ui_output['results']['government_subventions'][i] * \
            get_data_from_oc_projects(project.id, "% of investment financed by FI")

        ui_output['utility_financed_investment'][i] = \
            ui_output['government_subventions'][i] - ui_output['bank_financed_investment'][i]

    project_investments = get_investments_by_project(project.id)
    for i in range(1, project.params['bp_year'] + 1):
        ui_output['total_intervention_cost']['Intervention costs of all dwellings'][i] = \
            ui_output['results']['bank_financed_investment'][i]
        total_investments = 0

        for investment in project_investments:
            ui_output['total_intervention_cost'][investment.name][i] = \
                get_data_from_bp_projects(project.id, investment.name, i).value
            total_investments += ui_output['total_intervention_cost'][investment.name][i]

        ui_output['yearly_total_investment'][i] = \
            ui_output['total_intervention_cost']['Intervention costs of all dwellings'][i] + total_investments

        if i == 0:
            ui_output['cumulated_investments'][i] = ui_output['yearly_total_investment'][i]
        else:
            ui_output['cumulated_investments'][i] = \
                ui_output['cumulated_investments'][i - 1] + ui_output['yearly_total_investment'][i]
    return ui_output