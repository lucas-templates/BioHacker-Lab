// Equipment Data
const equipmentData = [
    {
        id: 1,
        name: "CRISPR Starter Kit",
        description: "Complete kit for gene editing experiments",
        basePrice: 299,
        category: "genetics",
        options: {
            complexity: [
                { label: "Basic", price: 0 },
                { label: "Advanced", price: 100 }
            ]
        }
    },
    {
        id: 2,
        name: "Portable PCR Machine",
        description: "Compact thermal cycler for DNA amplification",
        basePrice: 599,
        category: "molecular",
        options: {
            capacity: [
                { label: "16 samples", price: 0 },
                { label: "32 samples", price: 150 },
                { label: "96 samples", price: 300 }
            ]
        }
    },
    {
        id: 3,
        name: "Gel Electrophoresis System",
        description: "DNA separation and visualization equipment",
        basePrice: 249,
        category: "molecular",
        options: {
            size: [
                { label: "Mini gel", price: 0 },
                { label: "Standard gel", price: 50 }
            ]
        }
    },
    {
        id: 4,
        name: "Microscope Pro",
        description: "High-resolution digital microscope with camera",
        basePrice: 449,
        category: "imaging",
        options: {
            magnification: [
                { label: "400x", price: 0 },
                { label: "1000x", price: 100 },
                { label: "2000x", price: 200 }
            ]
        }
    },
    {
        id: 5,
        name: "Centrifuge",
        description: "Benchtop centrifuge for sample preparation",
        basePrice: 399,
        category: "sample-prep",
        options: {
            speed: [
                { label: "3000 RPM", price: 0 },
                { label: "6000 RPM", price: 80 },
                { label: "10000 RPM", price: 150 }
            ]
        }
    },
    {
        id: 6,
        name: "Incubator",
        description: "Temperature-controlled growth chamber",
        basePrice: 349,
        category: "culture",
        options: {
            capacity: [
                { label: "Small (10L)", price: 0 },
                { label: "Medium (25L)", price: 100 },
                { label: "Large (50L)", price: 200 }
            ]
        }
    }
];

// Tutorial Data
const tutorialData = [
    {
        id: 1,
        title: "Introduction to CRISPR",
        description: "Learn the fundamentals of CRISPR-Cas9 gene editing. This tutorial covers basic concepts, safety protocols, and your first gene modification experiment.",
        difficulty: "beginner",
        duration: "2 hours",
        category: "genetics"
    },
    {
        id: 2,
        title: "DNA Extraction at Home",
        description: "Extract DNA from common household items using simple techniques. Perfect for beginners interested in molecular biology basics.",
        difficulty: "beginner",
        duration: "1 hour",
        category: "molecular"
    },
    {
        id: 3,
        title: "PCR Amplification",
        description: "Master the polymerase chain reaction technique. Learn to amplify specific DNA sequences and analyze results with gel electrophoresis.",
        difficulty: "intermediate",
        duration: "3 hours",
        category: "molecular"
    },
    {
        id: 4,
        title: "Bacterial Transformation",
        description: "Transform bacteria with plasmid DNA. This advanced tutorial covers competent cell preparation, transformation protocols, and selection.",
        difficulty: "advanced",
        duration: "4 hours",
        category: "genetics"
    },
    {
        id: 5,
        title: "Microscopy Techniques",
        description: "Explore the microscopic world. Learn proper staining techniques, slide preparation, and image analysis for various sample types.",
        difficulty: "intermediate",
        duration: "2.5 hours",
        category: "imaging"
    },
    {
        id: 6,
        title: "Protein Expression",
        description: "Express and purify proteins in your home lab. Advanced techniques for recombinant protein production and analysis.",
        difficulty: "advanced",
        duration: "6 hours",
        category: "molecular"
    }
];

// State Management
let selectedEquipment = [];
let currentConfig = {};

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    renderEquipmentList();
    renderTutorials();
    setupEventListeners();
});

// Render Equipment List
function renderEquipmentList() {
    const equipmentList = document.getElementById('equipmentList');
    equipmentList.innerHTML = '';

    equipmentData.forEach(equipment => {
        const item = document.createElement('div');
        item.className = 'equipment-item';
        item.dataset.id = equipment.id;
        item.innerHTML = `
            <h4>${equipment.name}</h4>
            <p>${equipment.description}</p>
            <div class="price">$${equipment.basePrice}</div>
        `;
        item.addEventListener('click', () => selectEquipment(equipment.id));
        equipmentList.appendChild(item);
    });
}

// Select Equipment
function selectEquipment(id) {
    const equipment = equipmentData.find(eq => eq.id === id);
    if (!equipment) return;

    // Toggle selection
    const item = document.querySelector(`.equipment-item[data-id="${id}"]`);
    const isSelected = item.classList.contains('selected');

    if (isSelected) {
        item.classList.remove('selected');
        selectedEquipment = selectedEquipment.filter(eq => eq.id !== id);
        delete currentConfig[id];
    } else {
        item.classList.add('selected');
        selectedEquipment.push({ ...equipment, selectedOptions: {} });
        currentConfig[id] = { options: {} };
    }

    updateConfigurationPanel();
    updateSummary();
}

// Update Configuration Panel
function updateConfigurationPanel() {
    const configDetails = document.getElementById('configurationDetails');
    
    if (selectedEquipment.length === 0) {
        configDetails.innerHTML = '<p class="text-muted">Select equipment to see configuration options</p>';
        return;
    }

    let html = '';
    selectedEquipment.forEach(eq => {
        html += `<div class="equipment-config mb-4">`;
        html += `<h5 class="mb-3" style="color: var(--scientific-blue);">${eq.name}</h5>`;
        
        // Render options
        Object.keys(eq.options || {}).forEach(optionKey => {
            const options = eq.options[optionKey];
            html += `<div class="config-option">`;
            html += `<label>${optionKey.charAt(0).toUpperCase() + optionKey.slice(1)}</label>`;
            html += `<select class="form-select" data-equipment-id="${eq.id}" data-option-key="${optionKey}">`;
            options.forEach(opt => {
                const selected = currentConfig[eq.id]?.options[optionKey] === opt.label ? 'selected' : '';
                html += `<option value="${opt.label}" data-price="${opt.price}" ${selected}>${opt.label} (+$${opt.price})</option>`;
            });
            html += `</select>`;
            html += `</div>`;
        });
        
        html += `</div>`;
    });

    configDetails.innerHTML = html;

    // Add event listeners to selects
    configDetails.querySelectorAll('select').forEach(select => {
        select.addEventListener('change', function() {
            const equipmentId = parseInt(this.dataset.equipmentId);
            const optionKey = this.dataset.optionKey;
            const selectedOption = this.options[this.selectedIndex];
            const price = parseFloat(selectedOption.dataset.price);

            if (!currentConfig[equipmentId]) {
                currentConfig[equipmentId] = { options: {} };
            }
            currentConfig[equipmentId].options[optionKey] = selectedOption.value;

            // Update selected equipment
            const eq = selectedEquipment.find(e => e.id === equipmentId);
            if (eq) {
                if (!eq.selectedOptions) eq.selectedOptions = {};
                eq.selectedOptions[optionKey] = { label: selectedOption.value, price: price };
            }

            updateSummary();
        });
    });
}

// Update Summary
function updateSummary() {
    let totalItems = selectedEquipment.length;
    let totalCost = 0;

    selectedEquipment.forEach(eq => {
        let itemCost = eq.basePrice;
        
        // Add option costs
        if (eq.selectedOptions) {
            Object.values(eq.selectedOptions).forEach(opt => {
                itemCost += opt.price || 0;
            });
        }
        
        totalCost += itemCost;
    });

    document.getElementById('totalItems').textContent = totalItems;
    document.getElementById('totalCost').textContent = `$${totalCost.toFixed(2)}`;
}

// Render Tutorials
function renderTutorials() {
    const tutorialsGrid = document.getElementById('tutorialsGrid');
    tutorialsGrid.innerHTML = '';

    tutorialData.forEach(tutorial => {
        const col = document.createElement('div');
        col.className = 'col-md-6 col-lg-4';
        col.innerHTML = `
            <div class="tutorial-card">
                <div class="tutorial-card-header">
                    <h3>${tutorial.title}</h3>
                </div>
                <div class="tutorial-card-body">
                    <p>${tutorial.description}</p>
                    <div class="tutorial-meta">
                        <span class="tutorial-difficulty difficulty-${tutorial.difficulty}">
                            ${tutorial.difficulty.charAt(0).toUpperCase() + tutorial.difficulty.slice(1)}
                        </span>
                        <span class="tutorial-duration">
                            <i class="bi bi-clock"></i> ${tutorial.duration}
                        </span>
                    </div>
                    <a href="#" class="btn btn-outline-primary mt-3">Start Tutorial</a>
                </div>
            </div>
        `;
        tutorialsGrid.appendChild(col);
    });
}

// Setup Event Listeners
function setupEventListeners() {
    // Add to Cart button
    document.getElementById('addToCartBtn').addEventListener('click', function() {
        if (selectedEquipment.length === 0) {
            alert('Please select at least one equipment item.');
            return;
        }
        
        const totalCost = document.getElementById('totalCost').textContent;
        alert(`Added ${selectedEquipment.length} item(s) to cart. Total: ${totalCost}`);
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

