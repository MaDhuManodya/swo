const queries = {
    cq1: `PREFIX sct: <http://www.semanticweb.org/smartcity/transport#>
SELECT ?stopName ?stopCode ?zoneName
WHERE {
    sct:Route_42  sct:hasStop     ?stop .
    ?stop         sct:stopName    ?stopName .
    ?stop         sct:stopCode    ?stopCode .
    OPTIONAL {
        ?stop     sct:inZone      ?zone .
        ?zone     sct:zoneName    ?zoneName .
    }
}
ORDER BY ?stopCode`,

    cq2: `PREFIX sct: <http://www.semanticweb.org/smartcity/transport#>
PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
SELECT ?routeNumber ?routeName ?transportMode
WHERE {
    ?route  rdf:type          sct:Route .
    ?route  sct:hasStop       sct:Stop_Central .
    ?route  sct:hasStop       sct:Stop_Westfield .
    ?route  sct:routeNumber   ?routeNumber .
    ?route  sct:routeName     ?routeName .
    ?route  sct:transportMode ?transportMode .
}
ORDER BY ?routeNumber`,

    cq3: `PREFIX sct: <http://www.semanticweb.org/smartcity/transport#>
PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
SELECT ?routeNumber ?routeName ?vehicleID ?vehicleType ?capacity
WHERE {
    ?route    rdf:type          sct:Route .
    ?route    sct:routeNumber   ?routeNumber .
    ?route    sct:routeName     ?routeName .
    ?route    sct:operatedBy    ?vehicle .
    ?vehicle  sct:vehicleID     ?vehicleID .
    ?vehicle  sct:capacity      ?capacity .
    ?vehicle  sct:isActive      ?active .
    FILTER(?active = true)
    BIND(
        IF(EXISTS { ?vehicle rdf:type sct:Bus   }, "Bus",
        IF(EXISTS { ?vehicle rdf:type sct:Train }, "Train", "Unknown"))
        AS ?vehicleType
    )
}
ORDER BY ?routeNumber ?vehicleID`,

    cq4: `PREFIX sct: <http://www.semanticweb.org/smartcity/transport#>
PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
SELECT ?serviceDay ?departureTime ?arrivalTime
WHERE {
    ?sched  rdf:type           sct:Schedule .
    ?sched  sct:isScheduleFor  sct:Route_42 .
    ?sched  sct:atStop         sct:Stop_Central .
    ?sched  sct:departureTime  ?departureTime .
    ?sched  sct:arrivalTime    ?arrivalTime .
    ?sched  sct:serviceDay     ?serviceDay .
}
ORDER BY ?serviceDay ?departureTime`,

    cq5: `PREFIX sct: <http://www.semanticweb.org/smartcity/transport#>
PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
SELECT ?routeNumber ?routeName ?disruptionType ?startTime
WHERE {
    ?disruption  rdf:type                  sct:Disruption .
    ?disruption  sct:isActive_disruption   ?active .
    ?disruption  sct:affectsRoute          ?route .
    ?disruption  sct:disruptionType        ?disruptionType .
    ?disruption  sct:startTime             ?startTime .
    ?route       sct:routeNumber           ?routeNumber .
    ?route       sct:routeName             ?routeName .
    FILTER(?active = true)
}
ORDER BY ?startTime`,

    cq6: `PREFIX sct: <http://www.semanticweb.org/smartcity/transport#>
PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
SELECT DISTINCT ?passengerName ?cardID ?routeNumber ?stopName ?disruptionType
WHERE {
    ?disruption  rdf:type                 sct:Disruption .
    ?disruption  sct:isActive_disruption  ?active .
    ?disruption  sct:affectsStop          ?disruptedStop .
    ?disruption  sct:disruptionType       ?disruptionType .
    FILTER(?active = true)

    ?passenger   rdf:type           sct:Passenger .
    ?passenger   sct:hasJourneyOn   ?route .
    ?passenger   sct:passengerName  ?passengerName .
    ?passenger   sct:cardID         ?cardID .

    ?route       sct:hasStop        ?disruptedStop .
    ?route       sct:routeNumber    ?routeNumber .
    ?disruptedStop sct:stopName     ?stopName .
}
ORDER BY ?passengerName`,

    bq1: `PREFIX sct: <http://www.semanticweb.org/smartcity/transport#>
PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
SELECT DISTINCT ?disruptedRouteNo ?altRouteNo ?altRouteName ?altMode
WHERE {
    ?disruption  rdf:type                 sct:Disruption .
    ?disruption  sct:isActive_disruption  ?active .
    ?disruption  sct:affectsRoute         ?disruptedRoute .
    FILTER(?active = true)

    ?disruptedRoute  sct:routeNumber         ?disruptedRouteNo .
    ?disruptedRoute  sct:hasAlternativeRoute  ?altRoute .
    ?altRoute        sct:routeNumber          ?altRouteNo .
    ?altRoute        sct:routeName            ?altRouteName .
    ?altRoute        sct:transportMode        ?altMode .
}`,

    bq2: `PREFIX sct: <http://www.semanticweb.org/smartcity/transport#>
PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
SELECT ?stopName ?stopCode ?routeNumber ?routeName
WHERE {
    ?stop   rdf:type       sct:TransportStop .
    ?stop   sct:stopName   ?stopName .
    ?stop   sct:stopCode   ?stopCode .
    ?stop   sct:inZone     sct:Zone_A .
    ?route  sct:hasStop    ?stop .
    ?route  sct:routeNumber ?routeNumber .
    ?route  sct:routeName   ?routeName .
}
ORDER BY ?stopName ?routeNumber`,

    bq3: `PREFIX sct: <http://www.semanticweb.org/smartcity/transport#>
PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
SELECT ?vehicleID ?capacity ?routeNumber ?routeName
WHERE {
    ?vehicle  rdf:type        sct:Vehicle .
    ?vehicle  sct:vehicleID   ?vehicleID .
    ?vehicle  sct:capacity    ?capacity .
    ?vehicle  sct:operatesOn  ?route .
    ?route    sct:routeNumber ?routeNumber .
    ?route    sct:routeName   ?routeName .
    FILTER(?capacity > 100)
}
ORDER BY DESC(?capacity)`
};

const DEFAULT_PREFIXES = `PREFIX sct: <http://www.semanticweb.org/smartcity/transport#>
PREFIX owl: <http://www.w3.org/2002/07/owl#>
PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>

SELECT * WHERE {
  ?s ?p ?o
} LIMIT 10`;

document.addEventListener('DOMContentLoaded', () => {
    const querySelect = document.getElementById('query-select');
    const sparqlEditor = document.getElementById('sparql-editor');
    const runBtn = document.getElementById('run-btn');
    const clearBtn = document.getElementById('clear-btn');
    const errorMsg = document.getElementById('error-message');
    const tableHead = document.getElementById('table-head');
    const tableBody = document.getElementById('table-body');
    const resultsCount = document.getElementById('results-count');
    const spinner = document.querySelector('.spinner');
    const btnText = document.querySelector('.btn-text');

    // Handle dropdown selection
    querySelect.addEventListener('change', (e) => {
        const val = e.target.value;
        if (val === 'custom') {
            sparqlEditor.value = DEFAULT_PREFIXES;
        } else if (queries[val]) {
            sparqlEditor.value = queries[val];
        }
    });

    // Handle Clear
    clearBtn.addEventListener('click', () => {
        sparqlEditor.value = DEFAULT_PREFIXES;
        querySelect.value = 'custom';
        clearResults();
    });

    function showLoading(isLoading) {
        if (isLoading) {
            btnText.classList.add('hidden');
            spinner.classList.remove('hidden');
            runBtn.disabled = true;
        } else {
            btnText.classList.remove('hidden');
            spinner.classList.add('hidden');
            runBtn.disabled = false;
        }
    }

    function showError(msg) {
        if (msg) {
            errorMsg.textContent = msg;
            errorMsg.classList.remove('hidden');
        } else {
            errorMsg.classList.add('hidden');
        }
    }

    function clearResults() {
        tableHead.innerHTML = '<th>Ready to query</th>';
        tableBody.innerHTML = '<tr><td class="empty-state">Execute a query to see results here</td></tr>';
        resultsCount.classList.add('hidden');
        showError(null);
    }

    function formatValue(value) {
        if (!value) return '';
        // Check if it looks like a URI
        if (value.startsWith('http://') || value.startsWith('https://')) {
            // Extract the fragment or last path segment for readability
            let shortName = value;
            if (value.includes('#')) {
                shortName = value.split('#').pop();
            } else {
                shortName = value.split('/').pop();
            }
            return `<span class="resource-uri" title="${value}">${shortName}</span>`;
        }
        return `<span class="literal-value">${escapeHtml(value)}</span>`;
    }

    function escapeHtml(unsafe) {
        return unsafe
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    // Execute query
    runBtn.addEventListener('click', async () => {
        const query = sparqlEditor.value.trim();
        if (!query) return;

        showLoading(true);
        showError(null);

        try {
            const response = await fetch('/api/query', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ query })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Server error occurred');
            }

            // Render table headers
            if (data.variables && data.variables.length > 0) {
                tableHead.innerHTML = data.variables.map(v => `<th>?${v}</th>`).join('');

                // Render table rows
                if (data.results && data.results.length > 0) {
                    tableBody.innerHTML = data.results.map(row => {
                        return `<tr>${data.variables.map(v => `<td>${formatValue(row[v])}</td>`).join('')}</tr>`;
                    }).join('');
                } else {
                    tableBody.innerHTML = `<tr><td colspan="${data.variables.length}" class="empty-state">No results found</td></tr>`;
                }

                resultsCount.textContent = `${data.count} result${data.count !== 1 ? 's' : ''}`;
                resultsCount.classList.remove('hidden');
            } else {
                // E.g., for ASK/CONSTRUCT/DESCRIBE queries which we aren't supporting directly in this UI
                tableHead.innerHTML = '<th>Result</th>';
                tableBody.innerHTML = `<tr><td>Query executed successfully but returned in an unexpected format.</td></tr>`;
            }

        } catch (err) {
            showError(err.message);
            console.error(err);
        } finally {
            showLoading(false);
        }
    });

    // Prevent tab from leaving textarea
    sparqlEditor.addEventListener('keydown', function (e) {
        if (e.key == 'Tab') {
            e.preventDefault();
            var start = this.selectionStart;
            var end = this.selectionEnd;
            this.value = this.value.substring(0, start) +
                "  " + this.value.substring(end);
            this.selectionStart =
                this.selectionEnd = start + 2;
        }
    });
});
