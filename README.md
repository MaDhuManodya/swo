# Smart City Transport Ontology – Semantic Web App

This project demonstrates a real-world ontology for a Smart City Public Transportation network. It includes the ontology definition, competency queries, and a custom **Bonus Front-End Integration** built with Python and a modern Web UI.

## Features
1. **OWL Ontology** (`smart_city_transport.owl`): Defines stops, routes, vehicles, schedules, passengers, and disruptions.
2. **SPARQL Queries** (`sparql_queries.rq`): Predefined competency questions and bonus queries.
3. **Web Explorer** (Bonus): A beautiful, dynamic web application to query the ontology visually.

---

## 🚀 How to Run the Application (Bonus Component)

### 1. Requirements
Ensure you have Python 3 installed. If you prefer to use the existing `venv` virtual environment in the `d:/Projects_ACA/swo/` folder, you can simply activate it. Otherwise, create a new one:

```powershell
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
```

### 2. Start the Server
Run the Flask application:

```powershell
python app.py
```
*The server will start on `http://127.0.0.1:5000`.*

### 3. Use the Explorer
- Open your browser and go to http://127.0.0.1:5000
- Use the **Competency Question Select** dropdown to auto-fill SPARQL queries.
- Click **Execute SPARQL Query** to run the query against the memory-loaded ontology and view the results dynamically!

---

## 🎥 Recording Your 3-5 Minute Demo Video

For your assignment submission, here is a suggested flow for the video demonstration:

1. **Introduction (30s):**
   - State your name and the domain you chose (Smart City Public Transportation).
   - Briefly explain the entities (Routes, Stops, Vehicles, Passengers, Disruptions).
2. **Ontology Design Review (1m):**
   - Open `smart_city_transport.owl` in Protégé (or mention it's an OWL/XML file).
   - Show the object properties (`hasStop`, `operatedBy`) and constraints/restrictions.
3. **Front-End Demo & SPARQL (2m 30s):**
   - Start the web app (`app.py`).
   - Open the browser to show the beautiful web interface you built for the bonus marks.
   - Run a few competency queries (e.g., CQ1, CQ3, CQ6).
   - Explain how the query returns data dynamically from the `rdflib` backend.
   - Run one of the Bonus Queries (e.g., Bonus Q1: Alternative routes for disrupted routes) to demonstrate complex reasoning patterns.

Enjoy your high distinction!
