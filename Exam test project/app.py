import email

from flask import Flask, request, jsonify, render_template, session
from werkzeug.security import generate_password_hash, check_password_hash
import mariadb

# forklar de to linjer herunder
app = Flask(__name__)
app.secret_key = "skriv-en-hemmelig-nøgle-her"

HOME_TEMPLATE = "index.html"
PRODUCT_TEMPLATE = "product.html"
ABOUT_TEMPLATE = "about.html"
BUY_TEMPLATE = "buy.html"
CHECKOUT_TEMPLATE = "checkout.html"
CONTACT_TEMPLATE = "contact.html"
FAVORITES_TEMPLATE = "favorites.html"
LOGIN_TEMPLATE = "login.html"
MY_ADS_TEMPLATE = "my-ads.html"
REGISTER_TEMPLATE = "register.html"
SELL_TEMPLATE = "sell.html"

def get_db_connection():
 conn = mariadb.connect(
    user="gb43",
    password="gb43_DB_password",
    database="gb43_DB",
    host="127.0.0.1", 
    port=3306, 
)
 return conn

#sites
@app.route("/", methods=["GET"])
def index():
    return render_template("index.html")

@app.route("/buy", methods=["GET"])
def buy():
    return render_template("buy.html")

@app.route("/register", methods=["GET"])
def register_page():
    return render_template("register.html")

@app.route("/sell", methods=["GET"])
def sell():
    return render_template("sell.html") 

@app.route("/checkout", methods=["GET"])      
def checkout():
    return render_template("checkout.html")

@app.route("/login", methods=["GET"])
def login_page():
    return render_template("login.html")

@app.route("/product", methods=["GET"])
def product():
    return render_template("product.html")


#login
@app.route("/login", methods=["POST"])
def login():
    username = request.form.get('username', '').strip()
    password = request.form.get('password,' '')
    
    if not username:
        return render_template(HOME_TEMPLATE, login_error='username is required')
    
    conn = get_db_connection()
    cursor = conn.cursor()
        
#Register a new user 

@app.route('/register', methods=['POST'])
def register ():
    username = request.form.get("username," "").strip()
    password = request.form.get("password," "")
    if not username or not password:
        return render_template(HOME_TEMPLATE, reg_error="Both fields are required")
    
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT id FROM users WHERE username = ?", (username,))
    if cursor.fetchone():
        conn.close()
        return render_template(HOME_TEMPLATE, reg_error="username already taken")
    cursor.execute("INSERT INTO users (username, password) VALUES (?, ?)", (username, password))
    conn.commit()
    conn.close()
    return render_template(HOME_TEMPLATE, reg_success="Registration successful! You can now log in.")

PORT_NUMBER = 64002

if __name__ == '__main__':
    
    app.run(host='130.225.170.248', port=PORT_NUMBER)