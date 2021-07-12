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
            params = case.params
            name = case.name
            CountryCity()
            writeparam()
            readparam_VC()
            selq_d = [], selq_p = [], selq_f = [], selq_e = [], selq_s = []
            selq_DHW_p = [], selq_DHW_f = [], selq_DHW_e = [], selq_DHW_s = []
            for current in range(0, 2):
                if current == 0:
                    flag_str = "current"
                else:
                    flag_str = "planned"
                dispersed_heat_MC(case, current)
                readparam_eff(case, current)
                selq_d[current] = [params["heat_transfer_from_air_ventilation"][flag_str] +
                                   params["heat_transfer_from_walls"][flag_str] +
                                   params["heat_transfer_from_floor"][flag_str] +
                                   params["heat_transfer_from_roof"][flag_str] +
                                   params["heat_transfer_from_win"][flag_str] -
                                   params["solar_radiation_from_win"][flag_str] -
                                   params["internal_heat_source"][flag_str]]

                selq_p[current] = [selq_d[current] / params["eta_primary"]]
                selq_f[current] = [selq_d[current] / params["eta_fuel"]]
                selq_e[current] = [selq_d[current] / params["eta_electric"]]
                selq_s[current] = [selq_d[current] / params["eta_solar"]]

                selq_DHW_d = params["DHW_source"]
                selq_DHW_p[current] = selq_DHW_d / params["eta_DHW_primary"]
                selq_DHW_f[current] = selq_DHW_d / params["eta_DHW_fuel"]
                selq_DHW_e[current] = selq_DHW_d / params["eta_DHW_electric"]
                selq_DHW_s[current] = selq_DHW_d / params["eta_DHW_solar"]

            fixedcost(case, selq_d[1])

            selVC_f = []
            selVC_e = []

            for year in range(params["vita"]):
                for current in range(0, 2):
                    if current == 0:
                        heating_flag = params["current_heating_type"]
                        heating_DHW_flag = params["current_DHW_type"]
                    else:
                        heating_flag = params["planned_heating_type"]
                        heating_DHW_flag = params["planned_DHW_type"]

                    if heating_flag == 2:
                        pellet = 1
                    else:
                        pellet = 0

                    """
                    This part calculates total costs for fuel and electric
                    TODO FuelCosts, PelletCosts and ElectricCosts taking data from database
                    """
                    selVC_f[current] = selq_f(current) * FuelCosts(params["country"], year)
                    if pellet == 1:
                        selVC_f[current] = selq_f(current) * PelletCosts(params["country"], year)
                    selVC_e[current] = selq_e(current) * ElectricCosts(params["country"], year)

                quickNPV()

            params["current_energy_fuel"] = selq_f[0] + selq_DHW_f[0]
            params["planned_energy_fuel"] = selq_f[1] + selq_DHW_f[1]
            params["saved_energy_fuel"] = params["current_energy_fuel"] - params["planned_energy_fuel"]

class DefaultValueError(Exception):
    pass
