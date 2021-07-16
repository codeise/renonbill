from api.models import Constants


def get_by_user_id(user_id):
    return Constants.objects.get(user_id=user_id)

