from flask import Flask, jsonify, request

class MenuItem:
    def __init__(self, id, name, price, category):
        self.id = id
        self.name = name
        self.price = price
        self.category = category


class Menu:
    def __init__(self):
        self.items = []

    def add_item(self, item):
        self.items.append(item)

    def to_dict(self):
        return [item.__dict__ for item in self.items]
app = Flask(__name__)

menu = Menu()
menu.add_item(MenuItem(1, "Burger", 10, "food"))
menu.add_item(MenuItem(2, "Fries", 5, "food"))

@app.route("/menu")
def get_menu():
    return jsonify(menu.to_dict())

app.run()