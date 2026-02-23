from flask import Flask, request, jsonify, send_from_directory
import rdflib
import os

app = Flask(__name__, static_folder='static')

# Load the ontology into an rdflib graph
print("Loading ontology...")
g = rdflib.Graph()
# Load as RDF/XML since the file is an OWL file in XML format
g.parse("smart_city_transport.owl", format="xml")

# Fix invalid QNames in rdf:about (e.g., sct:Route_M1 interpreted literally as scheme sct:)
# We convert them to proper URIs matching the SPARQL PREFIX setup.
print("Patching invalid QName URIs...")
sct_ns = "http://www.semanticweb.org/smartcity/transport#"

def fix_term(t):
    if isinstance(t, rdflib.URIRef) and str(t).startswith("sct:"):
        # Replace the literal "sct:" prefix with the actual namespace
        return rdflib.URIRef(str(t).replace("sct:", sct_ns, 1))
    return t

fixed_triples = []
for s, p, o in list(g):
    g.remove((s, p, o))
    fixed_triples.append((fix_term(s), fix_term(p), fix_term(o)))

for t in fixed_triples:
    g.add(t)

print(f"Ontology loaded and patched. {len(g)} triples ready.")

@app.route('/')
def serve_index():
    return send_from_directory('static', 'index.html')

@app.route('/api/query', methods=['POST'])
def query_ontology():
    data = request.json
    if not data or 'query' not in data:
        return jsonify({"error": "No query provided"}), 400
    
    query_str = data['query']
    
    try:
        # Execute the SPARQL query
        qres = g.query(query_str)
        
        # Format the results
        results = []
        variables = [str(v) for v in qres.vars] if hasattr(qres, 'vars') and qres.vars else []
        
        for row in qres:
            row_dict = {}
            for var in variables:
                val = row.get(rdflib.Variable(var))
                if val is not None:
                    row_dict[var] = str(val)
            results.append(row_dict)
            
        return jsonify({
            "variables": variables,
            "results": results,
            "count": len(results)
        })
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
