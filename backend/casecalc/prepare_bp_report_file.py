def set_formats(workbook):
    table_name = workbook.add_format({'font_name': 'Calibri', 'font_size': 24, 'align': 'center', 'valign': 'top'})
    column_name = workbook.add_format({'bold': True, 'font_name': 'Calibri', 'font_size': 20,
                                      'align': 'center', 'valign': 'top'})
    row_name = workbook.add_format({'font_name': 'Calibri', 'font_size': 24, 'align': 'center', 'valign': 'top'})
    cell = workbook.add_format({'font_name': 'Calibri', 'font_size': 24, 'align': 'center', 'valign': 'top'})
    return table_name, column_name, row_name, cell


def add_horizontal_years(worksheet, initial_x, initial_y, year, format):
    for i in range(1, year + 1):
        worksheet.write(initial_x + i - 1, initial_y, "Year " + str(i), format)


def set_inputs(worksheet, table_name, column_name, row_name, cell, input, bp_year):
    worksheet.write(0, 0, "INPUTS", table_name)
    investments_start = set_input_case_values(bp_year, cell, column_name, input, row_name, table_name, worksheet)

    worksheet.write(0, investments_start, "Investments", table_name)
    oc_start = set_input_investment_values(bp_year, cell, column_name, input, investments_start, row_name, worksheet)

    worksheet.write(0, oc_start, "Operational Costs", table_name)
    obr_start = set_input_oc_values(cell, input, oc_start, row_name, worksheet)

    worksheet.write(0, obr_start, "Considerations for OBR Schemes", table_name)
    return set_input_obr_values(cell, input, obr_start, row_name, worksheet)


def set_input_obr_values(cell, input, obr_start, row_name, worksheet):
    output_start = obr_start + 2
    for index in input["obr_list"]:
        int_index = int(index)
        worksheet.write(1, obr_start + int_index, input["obr_list"][index][0], row_name)
        worksheet.write(2, obr_start + int_index, input["obr_list"][index][1], cell)
        obr_start += 1
    return output_start


def set_input_oc_values(cell, input, oc_start, row_name, worksheet):
    obr_start = oc_start + 2
    for index in input["oc_list"]:
        int_index = int(index)
        worksheet.write(1, oc_start + int_index, input["oc_list"][index][0], row_name)
        worksheet.write(2, oc_start + int_index, input["oc_list"][index][1], cell)
        obr_start += 1
    return obr_start


def set_input_investment_values(bp_year, cell, column_name, input, investments_start, row_name, worksheet):
    oc_start = investments_start + 2
    add_horizontal_years(worksheet, 2, investments_start, bp_year, column_name)
    for index in input["bp_list"]:
        int_index = int(index)
        for key in input["bp_list"][index]:
            if key == "name":
                worksheet.write(1, investments_start + int_index, input["bp_list"][index][key], row_name)
            else:
                worksheet.write(1 + int(key), investments_start + int_index, input["bp_list"][index][key], cell)
        oc_start += 1
    return oc_start


def set_input_case_values(bp_year, cell, column_name, input, row_name, table_name, worksheet):
    investments_start = 0
    for index in input["case_values"]:
        int_index = int(index)
        starting_y = int_index + ((int_index - 1) * 8)
        worksheet.write(0, starting_y, "Case " + index, table_name)
        add_horizontal_years(worksheet, 2, starting_y, bp_year, column_name)
        worksheet.write(1, starting_y + 1, "Number of Renovations", row_name)
        worksheet.write(1, starting_y + 2, "Government Subsidy", row_name)
        worksheet.write(1, starting_y + 4, "Onbill Component", row_name)
        worksheet.write(1, starting_y + 5, "Onbill Scheme", row_name)
        worksheet.write(1, starting_y + 6, "Energy Savings", row_name)
        for i in range(0, bp_year):
            worksheet.write(2 + i, starting_y + 1, input["case_values"][index]["nr"][i], cell)
            worksheet.write(2 + i, starting_y + 2, input["case_values"][index]["gs"][i], cell)
        worksheet.write(2, starting_y + 4, input["case_values"][index]["onbill_component"], cell)
        worksheet.write(2, starting_y + 5, input["case_values"][index]["onbill_scheme"], cell)
        worksheet.write(2, starting_y + 6, input["case_values"][index]["energy_savings"], cell)
        investments_start = starting_y + 8
    return investments_start


def set_outputs(worksheet, table_name, column_name, row_name, cell, output, bp_year, scheme_year, output_start):
    worksheet.write(0, output_start, "OUTPUTS", table_name)
    output_start += 1
    worksheet.write(0, output_start, "Results", table_name)
    obc_start = set_output_results(bp_year, column_name, output, output_start, row_name, worksheet)

    worksheet.write(0, obc_start, "Onbill Components", table_name)
    esg_start = set_output_obc_values(bp_year, column_name, obc_start, output, row_name, table_name, worksheet)

    worksheet.write(0, esg_start, "Energy savings generated each year (kWh/year)", table_name)
    nor_start = set_output_esg_values(bp_year, column_name, esg_start, output, row_name, table_name, worksheet)

    worksheet.write(0, nor_start, "Number of energy efficiency renovations", table_name)
    investments_start = set_output_number_of_renovations(bp_year, column_name, nor_start, output, row_name, worksheet)

    worksheet.write(0, investments_start, "Investments", table_name)
    oc_start = set_output_investments(bp_year, column_name, investments_start, output, row_name, worksheet)

    worksheet.write(0, oc_start, "Operational Costs", table_name)
    revenues_start = set_output_operational_costs(bp_year, column_name, oc_start, output, row_name, worksheet)

    worksheet.write(0, revenues_start, "Revenues", table_name)
    cv_start = set_output_revenues(bp_year, column_name, output, revenues_start, row_name, worksheet)

    worksheet.write(0, cv_start, "Cash Values", table_name)
    est_start = set_output_cash_values(bp_year, column_name, cv_start, output, row_name, worksheet)

    worksheet.write(0, est_start, "Total Energy Savings", table_name)
    graph_start = set_output_energy_savings_total(bp_year, column_name, est_start, output, row_name, worksheet)
    x = 1


def set_output_energy_savings_total(bp_year, column_name, est_start, output, row_name, worksheet):
    graph_start = est_start + 2
    add_horizontal_years(worksheet, 2, est_start, bp_year, column_name)
    for est in output["energy_savings_total"]:
        index = 1
        for key in est:
            if key == "name":
                worksheet.write(1, est_start + index, est[key], row_name)
            else:
                int_key = int(key)
                worksheet.write(1 + int_key, est_start + index, est[key], row_name)
        graph_start += 1
    return graph_start


def set_output_cash_values(bp_year, column_name, cv_start, output, row_name, worksheet):
    est_start = cv_start + 2
    add_horizontal_years(worksheet, 2, cv_start, bp_year, column_name)
    for cv in output["cash_values"]:
        index = 1
        for key in cv:
            if key == "name":
                worksheet.write(1, cv_start + index, cv[key], row_name)
            else:
                int_key = int(key)
                worksheet.write(1 + int_key, cv_start + index, cv[key], row_name)
        est_start += 1
    return est_start


def set_output_revenues(bp_year, column_name, output, revenues_start, row_name, worksheet):
    cv_start = revenues_start + 2
    add_horizontal_years(worksheet, 2, revenues_start, bp_year, column_name)
    for rev in output["revenues"]:
        index = 1
        for key in rev:
            if key == "name":
                worksheet.write(1, revenues_start + index, rev[key], row_name)
            else:
                int_key = int(key)
                worksheet.write(1 + int_key, revenues_start + index, rev[key], row_name)
        cv_start += 1
    return cv_start


def set_output_operational_costs(bp_year, column_name, oc_start, output, row_name, worksheet):
    revenues_start = oc_start + 2
    add_horizontal_years(worksheet, 2, oc_start, bp_year, column_name)
    for oc in output["operational_costs"]:
        index = 1
        for key in oc:
            if key == "name":
                worksheet.write(1, oc_start + index, oc[key], row_name)
            else:
                int_key = int(key)
                worksheet.write(1 + int_key, oc_start + index, oc[key], row_name)
        revenues_start += 1
    return revenues_start


def set_output_investments(bp_year, column_name, investments_start, output, row_name, worksheet):
    oc_start = investments_start + 2
    add_horizontal_years(worksheet, 2, investments_start, bp_year, column_name)
    for inv in output["investments"]:
        index = 1
        for key in inv:
            if key == "name":
                worksheet.write(1, investments_start + index, inv[key], row_name)
            else:
                int_key = int(key)
                worksheet.write(1 + int_key, investments_start + index, inv[key], row_name)
        oc_start += 1
    return oc_start


def set_output_number_of_renovations(bp_year, column_name, nor_start, output, row_name, worksheet):
    investments_start = nor_start + 2
    add_horizontal_years(worksheet, 2, nor_start, bp_year, column_name)
    for nor in output["number_of_renovations"]:
        index = 1
        for key in nor:
            if key == "name":
                worksheet.write(1, nor_start + index, nor[key], row_name)
            else:
                int_key = int(key)
                worksheet.write(1 + int_key, nor_start + index, nor[key], row_name)
        investments_start += 1
    return investments_start


def set_output_esg_values(bp_year, column_name, esg_start, output, row_name, table_name, worksheet):
    nor_start = esg_start + 2
    add_horizontal_years(worksheet, 2, esg_start, bp_year, column_name)
    for esg in output["energy_savings_generated"]:
        index = 1
        for key in esg:
            if key == "name":
                worksheet.write(1, esg_start + index, esg[key], row_name)
            else:
                int_key = int(key)
                worksheet.write(1 + int_key, esg_start + index, esg[key], row_name)
        nor_start += 1
    return nor_start


def set_output_obc_values(bp_year, column_name, obc_start, output, row_name, table_name, worksheet):
    esg_start = obc_start + 2
    add_horizontal_years(worksheet, 2, obc_start, bp_year, column_name)
    for obc in output["on_bill_components"]:
        index = 1
        for key in obc:
            if key == "name":
                worksheet.write(1, obc_start + index, obc[key], row_name)
            else:
                int_key = int(key)
                worksheet.write(1 + int_key, obc_start + index, obc[key], row_name)
        esg_start += 1
    return esg_start


def set_output_results(bp_year, column_name, output, output_start, row_name, worksheet):
    obc_start = output_start + 2
    add_horizontal_years(worksheet, 2, output_start, bp_year, column_name)
    index = 1
    for result in output["results"]:
        for key in result:
            if key == "name":
                worksheet.write(1, output_start + index, result[key], row_name)
            else:
                int_key = int(key)
                worksheet.write(1 + int_key, output_start + index, result[key], row_name)
        index += 1
        obc_start += 1
    return obc_start


def create_bp_workbook(workbook, worksheet, input, output, bp_year, scheme_year):
    table_name, column_name, row_name, cell = set_formats(workbook)
    output_start = set_inputs(worksheet, table_name, column_name, row_name, cell, input, bp_year)
    set_outputs(worksheet, table_name, column_name, row_name, cell, output, bp_year, scheme_year, output_start)
