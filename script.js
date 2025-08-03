// BMI Calculator JavaScript

class BMICalculator {
    constructor() {
        this.isMetric = true;
        this.initializeElements();
        this.attachEventListeners();
        this.updateUnits();
    }

    initializeElements() {
        // Unit toggle buttons
        this.metricBtn = document.getElementById('metric-btn');
        this.imperialBtn = document.getElementById('imperial-btn');
        
        // Form elements
        this.form = document.getElementById('bmi-form');
        this.heightInput = document.getElementById('height');
        this.weightInput = document.getElementById('weight');
        this.ageInput = document.getElementById('age');
        this.genderSelect = document.getElementById('gender');
        this.calculateBtn = document.querySelector('.calculate-btn');
        
        // Unit labels
        this.heightUnit = document.getElementById('height-unit');
        this.weightUnit = document.getElementById('weight-unit');
        
        // Result elements
        this.resultSection = document.getElementById('result-section');
        this.bmiValue = document.getElementById('bmi-value');
        this.bmiCategory = document.getElementById('bmi-category');
        this.bmiInterpretation = document.getElementById('bmi-interpretation');
        this.healthRecommendations = document.getElementById('health-recommendations');
    }

    attachEventListeners() {
        // Unit toggle listeners
        this.metricBtn.addEventListener('click', () => this.switchToMetric());
        this.imperialBtn.addEventListener('click', () => this.switchToImperial());
        
        // Form submission
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Input validation
        this.heightInput.addEventListener('input', () => this.validateInput(this.heightInput));
        this.weightInput.addEventListener('input', () => this.validateInput(this.weightInput));
        this.ageInput.addEventListener('input', () => this.validateInput(this.ageInput));
    }

    switchToMetric() {
        if (!this.isMetric) {
            this.isMetric = true;
            this.metricBtn.classList.add('active');
            this.imperialBtn.classList.remove('active');
            this.updateUnits();
            this.convertValues();
        }
    }

    switchToImperial() {
        if (this.isMetric) {
            this.isMetric = false;
            this.imperialBtn.classList.add('active');
            this.metricBtn.classList.remove('active');
            this.updateUnits();
            this.convertValues();
        }
    }

    updateUnits() {
        if (this.isMetric) {
            this.heightUnit.textContent = 'cm';
            this.weightUnit.textContent = 'kg';
            this.heightInput.placeholder = '170';
            this.weightInput.placeholder = '70';
        } else {
            this.heightUnit.textContent = 'ft/in';
            this.weightUnit.textContent = 'lbs';
            this.heightInput.placeholder = '5.7';
            this.weightInput.placeholder = '154';
        }
    }

    convertValues() {
        const heightValue = parseFloat(this.heightInput.value);
        const weightValue = parseFloat(this.weightInput.value);

        if (heightValue && weightValue) {
            if (this.isMetric) {
                // Convert from imperial to metric
                this.heightInput.value = this.feetToGram(heightValue).toFixed(1);
                this.weightInput.value = this.lbsToKg(weightValue).toFixed(1);
            } else {
                // Convert from metric to imperial
                this.heightInput.value = this.cmToFeet(heightValue).toFixed(1);
                this.weightInput.value = this.kgToLbs(weightValue).toFixed(1);
            }
        }
    }

    validateInput(input) {
        const value = parseFloat(input.value);
        let isValid = true;

        if (input === this.heightInput) {
            if (this.isMetric) {
                isValid = value >= 50 && value <= 300; // cm
            } else {
                isValid = value >= 1.6 && value <= 9.8; // feet
            }
        } else if (input === this.weightInput) {
            if (this.isMetric) {
                isValid = value >= 20 && value <= 300; // kg
            } else {
                isValid = value >= 44 && value <= 660; // lbs
            }
        } else if (input === this.ageInput) {
            isValid = value >= 1 && value <= 120;
        }

        if (!isValid && input.value !== '') {
            input.style.borderColor = '#f44336';
        } else {
            input.style.borderColor = '#e9ecef';
        }

        return isValid;
    }

    handleSubmit(e) {
        e.preventDefault();
        
        const height = parseFloat(this.heightInput.value);
        const weight = parseFloat(this.weightInput.value);
        
        if (!height || !weight) {
            this.showError('Please enter both height and weight');
            return;
        }

        if (!this.validateInput(this.heightInput) || !this.validateInput(this.weightInput)) {
            this.showError('Please enter valid values');
            return;
        }

        this.calculateBMI(height, weight);
    }

    calculateBMI(height, weight) {
        // Show loading state
        this.calculateBtn.classList.add('loading');
        
        setTimeout(() => {
            // Convert to metric if needed
            let heightInMeters, weightInKg;
            
            if (this.isMetric) {
                heightInMeters = height / 100; // cm to meters
                weightInKg = weight;
            } else {
                heightInMeters = height * 0.3048; // feet to meters
                weightInKg = weight * 0.453592; // lbs to kg
            }

            // Calculate BMI
            const bmi = weightInKg / (heightInMeters * heightInMeters);
            
            // Display results
            this.displayResults(bmi);
            
            // Remove loading state
            this.calculateBtn.classList.remove('loading');
        }, 500);
    }

    displayResults(bmi) {
        // Update BMI value
        this.bmiValue.textContent = bmi.toFixed(1);
        
        // Get category and interpretation
        const category = this.getBMICategory(bmi);
        const interpretation = this.getBMIInterpretation(bmi);
        
        // Update category display
        this.bmiCategory.textContent = category.name;
        this.bmiCategory.className = `bmi-category ${category.class}`;
        
        // Update interpretation
        this.bmiInterpretation.textContent = interpretation;
        
        // Show health recommendations
        this.showHealthRecommendations(category.class);
        
        // Show result section with animation
        this.resultSection.classList.add('show');
        
        // Scroll to results
        this.resultSection.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'nearest' 
        });
    }

    getBMICategory(bmi) {
        if (bmi < 18.5) {
            return { name: 'Underweight', class: 'underweight' };
        } else if (bmi >= 18.5 && bmi < 25) {
            return { name: 'Normal Weight', class: 'normal' };
        } else if (bmi >= 25 && bmi < 30) {
            return { name: 'Overweight', class: 'overweight' };
        } else {
            return { name: 'Obese', class: 'obese' };
        }
    }

    getBMIInterpretation(bmi) {
        const age = parseInt(this.ageInput.value);
        const gender = this.genderSelect.value;
        
        let interpretation = '';
        
        if (bmi < 18.5) {
            interpretation = 'Your BMI indicates that you are underweight. This may increase the risk of certain health problems.';
        } else if (bmi >= 18.5 && bmi < 25) {
            interpretation = 'Your BMI is in the healthy weight range. This is associated with the lowest risk of health problems.';
        } else if (bmi >= 25 && bmi < 30) {
            interpretation = 'Your BMI indicates that you are overweight. This may increase the risk of developing health problems.';
        } else {
            interpretation = 'Your BMI indicates obesity. This significantly increases the risk of serious health problems.';
        }
        
        if (age && age >= 65) {
            interpretation += ' Note: BMI categories may be interpreted differently for adults over 65.';
        }
        
        return interpretation;
    }

    showHealthRecommendations(category) {
        const recommendations = this.getRecommendations(category);
        
        let html = `<h4>Health Recommendations</h4><ul>`;
        recommendations.forEach(rec => {
            html += `<li>${rec}</li>`;
        });
        html += '</ul>';
        
        this.healthRecommendations.innerHTML = html;
    }

    getRecommendations(category) {
        const recommendations = {
            underweight: [
                'Consult with a healthcare provider to rule out underlying causes',
                'Focus on nutrient-dense, calorie-rich foods',
                'Consider strength training to build muscle mass',
                'Eat frequent, smaller meals throughout the day',
                'Avoid skipping meals'
            ],
            normal: [
                'Maintain your current healthy lifestyle',
                'Continue regular physical activity (150 minutes/week)',
                'Eat a balanced diet rich in fruits and vegetables',
                'Stay hydrated and get adequate sleep',
                'Monitor your weight regularly'
            ],
            overweight: [
                'Aim for gradual weight loss (1-2 pounds per week)',
                'Increase physical activity to 300 minutes/week',
                'Focus on portion control and mindful eating',
                'Choose whole foods over processed foods',
                'Consider consulting a nutritionist'
            ],
            obese: [
                'Consult with a healthcare provider for a comprehensive plan',
                'Set realistic, achievable weight loss goals',
                'Combine diet changes with regular exercise',
                'Consider working with a registered dietitian',
                'Monitor for obesity-related health conditions'
            ]
        };
        
        return recommendations[category] || [];
    }

    showError(message) {
        // Create error notification
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.cssText = `
            background: #ffebee;
            color: #d32f2f;
            padding: 12px 16px;
            border-radius: 8px;
            margin-top: 10px;
            border-left: 4px solid #d32f2f;
            font-size: 0.9rem;
        `;
        errorDiv.textContent = message;
        
        // Remove existing error messages
        const existingError = this.form.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // Add new error message
        this.form.appendChild(errorDiv);
        
        // Remove error message after 5 seconds
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.remove();
            }
        }, 5000);
    }

    // Unit conversion utilities
    cmToFeet(cm) {
        return cm * 0.0328084;
    }

    feetToGram(feet) {
        return feet * 30.48;
    }

    kgToLbs(kg) {
        return kg * 2.20462;
    }

    lbsToKg(lbs) {
        return lbs * 0.453592;
    }
}

// Initialize the BMI Calculator when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new BMICalculator();
});

// Add some utility functions for enhanced user experience
document.addEventListener('DOMContentLoaded', () => {
    // Add smooth scrolling for better UX
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Add keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && e.target.type === 'number') {
            const form = e.target.closest('form');
            if (form) {
                const inputs = Array.from(form.querySelectorAll('input[type="number"]'));
                const currentIndex = inputs.indexOf(e.target);
                const nextInput = inputs[currentIndex + 1];
                
                if (nextInput) {
                    nextInput.focus();
                } else {
                    form.querySelector('button[type="submit"]').focus();
                }
            }
        }
    });

    // Add input formatting
    const numberInputs = document.querySelectorAll('input[type="number"]');
    numberInputs.forEach(input => {
        input.addEventListener('blur', () => {
            if (input.value && !isNaN(input.value)) {
                input.value = parseFloat(input.value).toFixed(1);
            }
        });
    });
});