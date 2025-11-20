import mysql.connector

from flask import render_template, request, session, redirect, url_for

from app import app

def get_db_connection():
    connection = mysql.connector.connect(
        host="localhost",
        # Note: insert your own database user and password here or read it from an environment variable
        user="hello_javascript",
        password="bananenboot",
        database="bfw_kleinanzeigen"
    )

    return connection

@app.route('/')
@app.route('/index')
def index():
    return render_template('index.html')

@app.route('/search')
def search():
    search_term = ''

    if request.args.get('search_term') != None:
        search_term = request.args.get('search_term')
    search_term = '%' + search_term + '%'

    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)
    cursor.execute("SELECT * FROM  anzeige WHERE UPPER(titel) LIKE UPPER(%s) OR UPPER(beschreibung) LIKE UPPER(%s)", (search_term, search_term))
    results = cursor.fetchall()
    return results

