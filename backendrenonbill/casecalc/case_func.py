class CaseFunc:
    def __init__(self, user, project, cases):
        self.user = user
        self.project = project
        self.cases = cases
        pass

    def costifissi(self, loan_check, loan_value, bonus_check, bonus_value):  # TODO function needs to be renamed
        if loan_check:
            loan = min(loan_value / 100, 1)
        else:
            loan = 0
        if bonus_check:
            bonus = min(bonus_value / 100, 1)  # bonus also mentioned as tax incentive int he code
        else:
            bonus = 0
        self.project.params["bonus"] = bonus

        for case in self.cases:
            common_params = case.common_params
            name = case.name
            country_city()
            write_param()
            read_param_VC()
            selq_d = [], selq_p = [], selq_f = [], selq_e = [], selq_s = []
            selq_DHW_p = [], selq_DHW_f = [], selq_DHW_e = [], selq_DHW_s = []
            params = None
            for current in range(0, 2):
                if current == 0:
                    params = case.current_params
                else:
                    params = case.planned_params
                dispersed_heat_MC(case, current)
                readparam_eff(case, current)
                selq_d[current] = [params["heat_transfer_from_air_ventilation"] +
                                   params["heat_transfer_from_walls"] +
                                   params["heat_transfer_from_floor"] +
                                   params["heat_transfer_from_roof"] +
                                   params["heat_transfer_from_win"] -
                                   params["solar_radiation_from_win"] -
                                   params["internal_heat_source"]]

                selq_p[current] = [selq_d[current] / params["eta_primary"]]
                selq_f[current] = [selq_d[current] / params["eta_fuel"]]
                selq_e[current] = [selq_d[current] / params["eta_electric"]]
                selq_s[current] = [selq_d[current] / params["eta_solar"]]

                selq_DHW_d = params["DHW_source"]
                selq_DHW_p[current] = selq_DHW_d / params["eta_DHW_primary"]
                selq_DHW_f[current] = selq_DHW_d / params["eta_DHW_fuel"]
                selq_DHW_e[current] = selq_DHW_d / params["eta_DHW_electric"]
                selq_DHW_s[current] = selq_DHW_d / params["eta_DHW_solar"]

            fixedcost(case, selq_d[1])  # Fixed cost variables will be added to params here

            selVC_f = []
            selVC_e = []
            selVC_DHW_f = []
            selVC_DHW_e = []

            for year in range(common_params["vita"]):
                for current in range(0, 2):
                    if current == 0:
                        heating_flag = case.current_params["current_heating_type"]
                        heating_DHW_flag = case.current_params["current_DHW_type"]
                    else:
                        heating_flag = case.planned_params["planned_heating_type"]
                        heating_DHW_flag = case.planned_params["planned_DHW_type"]

                    if heating_flag == 2:  # pellet stove
                        pellet = 1
                    else:
                        pellet = 0

                    """
                    This part calculates total costs for fuel and electric
                    TODO FuelCosts, PelletCosts and ElectricCosts taking data from database
                    """
                    selVC_f[current] = selq_f[current] * FuelCosts(case.common_params["country"], year)
                    if pellet == 1:
                        selVC_f[current] = selq_f[current] * PelletCosts(case.common_params["country"], year)
                    selVC_e[current] = selq_e[current] * ElectricCosts(case.common_params["country"], year)

                    selVC_DHW_f[current] = selq_DHW_f[current] * FuelCosts(case.common_params["country"], year)
                    if pellet == 1 and heating_DHW_flag == 0:  # no heating | no dedicated system and pellet heating
                        selVC_DHW_f[current] = selq_DHW_f * PelletCosts(case.common_params["country"], year)
                    selVC_DHW_e[current] = selq_DHW_e * ElectricCosts(case.common_params["country"], year)

                quickNPV()

            case.current_params["energy_fuel"] = selq_f[0] + selq_DHW_f[0]
            case.planned_params["energy_fuel"] = selq_f[1] + selq_DHW_f[1]
            case.common_params["energy_fuel"] = case.cuurnt_params["energy_fuel"] - case.planned_params["energy_fuel"]

            case.current_params["fuel_bill"] = selVC_f[0] + selVC_DHW_f[0]
            case.planned_params["fuel_bill"] = selVC_f[1] + selVC_DHW_f[1]
            case.common_params["fuel_bill"] = case.current_params["fuel_bill"] - case.planned_params["fuel_bill"]

            case.current_params["energy_electric"] = selq_e[0] + selq_DHW_e[0]
            case.planned_params["energy_electric"] = selq_e[1] + selq_DHW_e[1]
            case.common_params["energy_electric"] = case.current_params["energy_electric"] - case.planned_params["energy_electric"]


class DefaultValueError(Exception):
    pass
