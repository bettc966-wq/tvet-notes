// Database storing standard CDACC electrical notes content
const notesData = {
    'l4-conduit': `
        <div class="modal-notes pdf-export-layout">
            <h2>Install Conduit System (Level 4)</h2>
            <p><strong>Unit Code:</strong> 071325103A</p>
            <h4>1. Overview of Conduit Systems</h4>
            <p>Conduits are protective tubing structures through which insulated electrical conductors are drawn. They provide heavy physical protection against mechanical damage and environmental elements.</p>
            <h4>2. Types of Conduits</h4>
            <ul>
                <li><strong>Heavy-Gauge PVC:</strong> Non-corrosive, easy to bend using structural springs, ideal for wet or damp locations.</li>
                <li><strong>Galvanized Iron (GI):</strong> Provides high structural mechanical protection; requires thread cutting and a machine bending tool.</li>
            </ul>
            <h4>3. Technical Bending Parameter Guidelines</h4>
            <p>During CDACC assessment verifications, you must demonstrate a sharp 90-degree bend on a PVC pipe using an internal bending spring without inducing structural kinking or reducing inner diameters. The minimum bending radius should be 2.5 times the overall outer diameter of the structural conduit line.</p>
        </div>
    `,
    'l4-pvc': `
        <div class="modal-notes pdf-export-layout">
            <h2>PVC Sheathed Cable System (Level 4)</h2>
            <p><strong>Unit Code:</strong> 071325101A</p>
            <h4>1. Surface Wiring Principles</h4>
            <p>Commonly referred to as twin-with-earth surface installations, these systems involve clipping insulated sheathed cables directly to surfaces using standard plastic clips or metal masonry nails.</p>
            <h4>2. Standard Structural Spacing Configurations</h4>
            <ul>
                <li><strong>Horizontal Runs:</strong> Cable clip spacing must not exceed 200mm intervals to prevent sag.</li>
                <li><strong>Vertical Runs:</strong> Clip spacing must not exceed 250mm intervals.</li>
                <li><strong>Terminal Points:</strong> A clip must be anchored within 50mm from any junction box, consumer framework boundary, or switch terminal point.</li>
            </ul>
            <h4>3. Installation Checklist</h4>
            <p>Ensure no insulation is snagged beneath the masonry clip hook. Cable paths must match vertical structural corners or run flat along ceiling joists.</p>
        </div>
    `,
    'l5-testing': `
        <div class="modal-notes pdf-export-layout">
            <h2>Testing of Electrical Installation (Level 5)</h2>
            <p><strong>Unit Code:</strong> 071305T4EIN</p>
            <h4>1. Importance of Structural Testing</h4>
            <p>Testing ensures an installation satisfies protective specifications before being connected to the main national grid lines.</p>
            <h4>2. Insulation Resistance (IR) Test Routine</h4>
            <p>This checks for leakage current path failures through cable insulation wrappers.</p>
            <ul>
                <li><strong>Instrument Used:</strong> Megger (Insulation Resistance Tester).</li>
                <li><strong>Test Configuration:</strong> Set test parameter output to 500V DC.</li>
                <li><strong>Pass Standard Criteria:</strong> Minimum acceptable resistance between line conductors, and between lines and earth, is 1 Megaohm (1 M&Omega;).</li>
            </ul>
            <h4>3. Continuity Verification</h4>
            <p>Ensures structural protective circuit conductors have negligible loop impedance, ensuring prompt overcurrent protection device activation during ground faults.</p>
        </div>
    `,
    'l5-maintenance': `
        <div class="modal-notes pdf-export-layout">
            <h2>Electrical System Maintenance (Level 5)</h2>
            <p><strong>Unit Code:</strong> 071305T4EOP</p>
            <h4>1. Industrial Troubleshooting Sequences</h4>
            <p>When tracking electrical machinery malfunctions or system breakdowns, apply systematic diagnostic fault isolation processes.</p>
            <h4>2. The LOTO Principle (Lock-Out, Tag-Out)</h4>
            <p>Before initiating contact with internal motor components, isolate the circuit breaker, place an exclusive safety lock on the frame, and affix an explicit warning tag. You must be the only person holding the master activation key.</p>
            <h4>3. Three-Phase Motor Starters</h4>
            <p>Familiarize yourself with Direct-On-Line (DOL) configurations and Star-Delta starters. Star configurations reduce initial inrush starting currents, while Delta operations maximize operational torque output.</p>
        </div>
    `,
    'l6-automation': `
        <div class="modal-notes pdf-export-layout">
            <h2>Automate Electrical Systems (Level 6)</h2>
            <p><strong>Unit Code:</strong> EE-L6-AUTOMATION</p>
            <h4>1. Introduction to Industrial Automation</h4>
            <p>Level 6 personnel utilize Programmable Logic Controllers (PLCs) to orchestrate machine sequences in factories via custom operational logic blocks.</p>
            <h4>2. Ladder Logic Essentials</h4>
            <ul>
                <li><strong>NO (Normally Open):</strong> Contacts that close when energized.</li>
                <li><strong>NC (Normally Closed):</strong> Contacts that break continuity when energized.</li>
                <li><strong>Coils:</strong> Represent structural outputs (relays, indicators, motor contactor coils).</li>
            </ul>
            <h4>3. Sample Sequential Logic Layout</h4>
            <p>An automation sequence typically pairs a Momentary Push Start button input with an auxiliary contact coil mapped in parallel to lock the execution circuit loop until a Stop command breaks the network path.</p>
        </div>
    `,
    'l6-power': `
        <div class="modal-notes pdf-export-layout">
            <h2>Power Generation & Transmission (Level 6)</h2>
            <p><strong>Unit Code:</strong> EE-L6-POWER</p>
            <h4>1. Power Factor Optimization (&Cos;&Theta;)</h4>
            <p>Industrial components like induction engines create massive phase shifts, dropping power factor efficiency indicators well below unity.</p>
            <p><strong>Equation:</strong> Power Factor = True Power (kW) / Apparent Power (kVA).</p>
            <h4>2. Mitigation & Balancing Networks</h4>
            <p>Trainees calculate and integrate parallel capacitor bank networks to balance out inductive lagging trends, pushing efficiency targets closer to 1.0 to prevent network penalties.</p>
            <h4>3. Transmission Infrastructure Checkpoints</h4>
            <p>High-voltage DC lines eliminate inductive line-drop reactance issues common to AC systems. Pin-type insulator layouts serve effectively on lines extending up to 33kV.</p>
        </div>
    `
};

// UI Element References
const modal = document.getElementById('notesModal');
const modalBody = document.getElementById('modalBody');
const pdfHideout = document.getElementById('pdfHideout');

// Open Online Modal View Engine
function openModal(sectionKey) {
    if(notesData[sectionKey]) {
        modalBody.innerHTML = notesData[sectionKey];
        modal.style.display = "block";
    }
}

// Close Active Modal Window
function closeModal() {
    modal.style.display = "none";
}

// Close modal if user clicks anywhere outside of the text container box
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}

// Real-Time Search Filter Functionality
function filterNotes() {
    let input = document.getElementById('searchBar').value.toLowerCase();
    let cards = document.getElementsByClassName('note-card');
    
    for (let i = 0; i < cards.length; i++) {
        let textContent = cards[i].innerText.toLowerCase();
        if (textContent.includes(input)) {
            cards[i].style.display = "flex";
        } else {
            cards[i].style.display = "none";
        }
    }
}

// Modern PDF Compilation and File Delivery Engine
function downloadPDF(sectionKey) {
    if (!notesData[sectionKey]) return;

    // Load content into a hidden container on the webpage
    pdfHideout.innerHTML = notesData[sectionKey];
    
    // Set custom page margins and formatting properties for the layout output
    const layoutSettings = {
        margin:       15,
        filename:     \`TVET-CDACC-\${sectionKey}-Notes.pdf\`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    // Execute the delivery pipeline task
    html2pdf().set(layoutSettings).from(pdfHideout).save().then(() => {
        // Clear the hidden vault out cleanly post-download
        pdfHideout.innerHTML = "";
    });
}