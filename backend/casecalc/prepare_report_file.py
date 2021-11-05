def create_workbook(workbbok, worksheet, data):
    first_cell = workbbok.add_format({'bold': True, 'font_name': 'Calibri', 'font_size': 20})
    header = workbbok.add_format({'bold': True, 'font_name': 'Calibri', 'font_size': 26})
    sub_header = workbbok.add_format({'bold': True, 'font_name': 'Calibri', 'font_size': 14})
    part_header = workbbok.add_format({'bold': True, 'font_name': 'Calibri', 'font_size': 11})
    column_names = workbbok.add_format({'font_name': 'Calibri', 'font_size': 11, 'bg_color': '#D9E1F2'})
    text = workbbok.add_format({'font_name': 'Calibri', 'font_size': 11})
    # headers
    worksheet.write(0, 0, "Summary of Intervention", first_cell)
    # todo take these values from website
    worksheet.write(0, 4, "This will be taken from website", header)
    worksheet.write(1, 5, "This will be taken from website", sub_header)
    # general case data
    worksheet.write(3, 2, "Country", text)
    worksheet.write(3, 3, data["country"], text)
    worksheet.write(4, 2, "num of dwellings", text)
    worksheet.write(4, 3, data["number_of_dwellings"], text)
    worksheet.write(5, 2, "total surfase, m2", text)
    worksheet.write(5, 3, data["floor_area"], text)
    # 'nvestment data
    worksheet.write(8, 2, "Investment", part_header)
    worksheet.write(8, 4, "amount", column_names)
    worksheet.write(8, 5, "amount%", column_names)
    worksheet.write(8, 6, "refund time yrs.", column_names)
    worksheet.write(8, 6, "rate%", column_names)
    worksheet.write(9, 3, "Intervention cost", text)
    worksheet.write(9, 4, data["investment_values"]["total_cost"], text)
    worksheet.write(10, 3, "Loan", text)
    worksheet.write(11, 3, "Tax Incentive", text)
    worksheet.write(12, 3, "Initial Investment ", text)

