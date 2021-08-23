from api.repositories import project as project_repository


def get_by_user_id(user_id):
    return project_repository.get_by_user_id(user_id)


def get_by_id(id):
    return project_repository.get_by_id(id)
