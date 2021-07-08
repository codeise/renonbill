from api.models import Case
from api.serializers import CaseSerializer


class CaseFunc:
    def __init__(self, case):
        self.current_U_factor = None
        self.planned_U_factor = None
        self.current_window_floor_ratio = None
        self.planned_window_floor_ratio = None

        self.wall_height = None
        self.volume = None
        self.wall_U_factor = None
        self.roof_U_factor = None
        self.floor_U_factor = None
        self.surface_volume_ratio = None
        self.s_floor = None  # this value will de dealed later on
        self.total_surface_area = None  # calculated from s_floor

        self.current_heating_type = None
        self.current_burner_type = None
        self.current_emitter_type = None
        self.current_solar_check = None
        self.current_solar_fraction = None

        self.planned_heating_type = None
        self.planned_burner_type = None
        self.planned_emitter_type = None
        self.planned_solar_check = None
        self.planned_solar_fraction = None

        self.current_DHW_type = None
        self.current_DHW_burner_type = None
        self.current_DHW_solar_check = None
        self.current_DHW_solar_fraction = None

        self.planned_DHW_type = None
        self.planned_DHW_burner_type = None
        self.planned_DHW_solar_check = None
        self.planned_DHW_solar_fraction = None

        self.current_wall_envelope_check = None
        self.current_roof_envelope_check = None
        self.current_floor_envelope_check = None
        self.planned_wall_envelope_check = None
        self.planned_roof_envelope_check = None
        self.planned_floor_envelope_check = None

        self.current_wall_envelope_conductivity = None
        self.current_roof_envelope_conductivity = None
        self.current_floor_envelope_conductivity = None
        self.current_wall_envelope_thickness = None
        self.current_roof_envelope_thickness = None
        self.current_floor_envelope_thickness = None

        self.planned_wall_envelope_conductivity = None
        self.planned_roof_envelope_conductivity = None
        self.planned_floor_envelope_conductivity = None
        self.planned_wall_envelope_thickness = None
        self.planned_roof_envelope_thickness = None
        self.planned_floor_envelope_thickness = None
        self.case = case

    def add(self, data):
        c_s = CaseSerializer(data=data)
        self.set(c_s)

    def edit(self, data):
        c_s = CaseSerializer(CaseFunc.objects.get(pk=data["id"]), data=data)
        self.set(c_s)
        pass

    def add_window_values(self, params):  # function to replace windows_addinput.
        if params["envelope_auto"]:  # value of checkbox at envelope form
            raise DefaultValueError("Default values needs to be taken")
        else:
            self.current_U_factor = params["current_U_factor"]
            self.planned_U_factor = params["planned_U_factor"]
            self.current_window_floor_ratio = params["current_window_floor_ratio"]
            self.planned_window_floor_ratio = params["planned_window_floor_ratio"]

    def add_transmittance_values(self, params):  # function to replace Transmittances_surfaces_addinput.
        """
        On virtual basic code, they check the default checkbox on thremal transmittance here.
        But this value is also assigned to index 0 for each case.
        """
        if params["transmittance_auto"]:  # value od checkbox left of thermal transmittance text
            raise DefaultValueError("Default values needs to be taken")
        else:
            self.wall_height = params["wall_height"]
            self.volume = self.wall_height * self.s_floor
            self.wall_U_factor = params["wall_U_factor"]
            self.roof_U_factor = params["roof_U_factor"]
            self.floor_U_factor = params["floor_U_factor"]
            self.surface_volume_ratio = params["surface_volume_ratio"]
            self.total_surface_area = self.volume * self.surface_volume_ratio

    def add_heating_input(self, params):  # function to replace heating_addinput.
        self.current_heating_type = params["current_heating_type"]  # 1: burner, 2: pellet, 3: heat pump
        if self.current_heating_type == 1:
            self.current_burner_type = params["current_burner_type"]
        self.current_emitter_type = params["current_emitter_type"]
        self.current_solar_check = params["current_solar_check"]
        if self.current_solar_check:
            self.current_solar_fraction = params["current_solar_fraction"]

        self.planned_heating_type = params["planned_heating_type"]  # 1: burner, 2: pellet, 3: heat pump
        if self.planned_heating_type == 1:
            self.planned_burner_type = params["planned_burner_type"]
        self.planned_emitter_type = params["planned_emitter_type"]
        self.planned_solar_check = params["planned_solar_check"]
        if self.planned_solar_check:
            self.planned_solar_fraction = params["planned_solar_fraction"]

    def add_DHW_input(self, params):  # function to replace DHW_addinput.
        self.current_DHW_type = params["current_DHW_type"]  # 0: no DHW, 1: boiler, 2: burner, 3: heat pump
        if self.current_DHW_type == 2:
            self.current_DHW_burner_type = params["current_DHW_burner_type"]
        self.current_DHW_solar_check = params["current_DHW_solar_check"]
        if self.current_DHW_solar_check:
            self.current_DHW_solar_fraction = params["current_DHW_solar_fraction"]

        self.planned_DHW_type = params["planned_DHW_type"]  # 0: no DHW, 1: boiler, 2: burner, 3: heat pump
        if self.planned_DHW_type == 2:
            self.planned_DHW_burner_type = params["planned_DHW_burner_type"]
        self.planned_DHW_solar_check = params["planned_DHW_solar_check"]
        if self.planned_DHW_solar_check:
            self.planned_DHW_solar_fraction = params["planned_DHW_solar_fraction"]

    def add_envelope_values(self, params):  # function to replace envelope_addinput.
        if params["envelope_auto"]:
            raise DefaultValueError("Default values needs to be taken")
        else:
            self.current_wall_envelope_check = params["current_wall_envelope_check"]
            self.current_roof_envelope_check = params["current_roof_envelope_check"]
            self.current_floor_envelope_check = params["current_floor_envelope_check"]

            self.current_wall_envelope_conductivity = params["current_wall_envelope_conductivity"]
            self.current_wall_envelope_thickness = params["current_wall_envelope_thickness"]
            self.current_roof_envelope_conductivity = params["current_roof_envelope_conductivity"]
            self.current_roof_envelope_thickness = params["current_roof_envelope_thickness"]
            self.current_floor_envelope_conductivity = params["current_floor_envelope_conductivity"]
            self.current_floor_envelope_thickness = params["current_floor_envelope_thickness"]

            self.planned_wall_envelope_check = params["planned_wall_envelope_check"]
            self.planned_roof_envelope_check = params["planned_roof_envelope_check"]
            self.planned_floor_envelope_check = params["planned_floor_envelope_check"]

            self.planned_wall_envelope_conductivity = params["planned_wall_envelope_conductivity"]
            self.planned_wall_envelope_thickness = params["planned_wall_envelope_thickness"]
            self.planned_roof_envelope_conductivity = params["planned_roof_envelope_conductivity"]
            self.planned_roof_envelope_thickness = params["planned_roof_envelope_thickness"]
            self.planned_floor_envelope_conductivity = params["planned_floor_envelope_conductivity"]
            self.planned_floor_envelope_thickness = params["planned_floor_envelope_thickness"]

    def set(self, c_s):
        if c_s.is_valid():
            case = c_s.save()
        else:
            return None
        case.params["dwelling_count"] = max(1, case.params["dwelling_count"])
        case.params["floor_count"] = max(1, case.params["floor_count"])

        self.add_window_values(case.params)
        self.add_transmittance_values(case.params)
        self.add_heating_input(case.params)
        self.add_DHW_input(case.params)
        self.add_envelope_values(case.params)

        """
        Using serializer, create json object of c and send it to frontend
        Lastly update cases and report on frontend and call costifissie
        """


class DefaultValueError(Exception):
    pass
