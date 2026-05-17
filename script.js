// Pascal's Triangle Visualizer - Main JavaScript File

class PascalTriangleVisualizer {
    constructor() {
        this.currentTriangle = [];
        this.currentN = 0;
        this.zoomLevel = 1;
        this.calculationHistory = [];
        this.settings = {
            bgColor: '#ffffff',
            textColor: '#000000',
            triangleColor: '#007bff',
            fontFamily: 'Arial',
            fontSize: 14
        };
        
        this.initializeEventListeners();
        this.loadSettings();
        this.loadHistory();
        this.updateStatistics();
    }

    initializeEventListeners() {
        // Triangle generation
        document.getElementById('generateTriangle').addEventListener('click', () => this.generateTriangle());
        
        // Binomial calculation
        document.getElementById('calculateBinomial').addEventListener('click', () => this.calculateBinomial());
        
        // Binomial theorem expansion
        document.getElementById('expandExpression').addEventListener('click', () => this.expandBinomialExpression());
        
        // Customization
        document.getElementById('applyCustomization').addEventListener('click', () => this.applyCustomization());
        document.getElementById('resetSettings').addEventListener('click', () => this.resetSettings());
        
        // Zoom controls
        document.getElementById('zoomIn').addEventListener('click', () => this.zoomIn());
        document.getElementById('zoomOut').addEventListener('click', () => this.zoomOut());
        document.getElementById('resetZoom').addEventListener('click', () => this.resetZoom());
        
        // History
        document.getElementById('viewHistory').addEventListener('click', () => this.toggleHistory());
        document.getElementById('clearHistory').addEventListener('click', () => this.clearHistory());
        
        // Help
        document.getElementById('showHelp').addEventListener('click', () => this.showHelp());
        
        // Font size slider
        document.getElementById('fontSize').addEventListener('input', (e) => {
            document.getElementById('fontSizeValue').textContent = e.target.value;
        });
        
        // Input validation
        document.getElementById('triangleRows').addEventListener('input', (e) => this.validateInput(e, 1, null));
        document.getElementById('binomialN').addEventListener('input', (e) => this.validateInput(e, 0, null));
        document.getElementById('binomialR').addEventListener('input', (e) => this.validateInput(e, 0, null));
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboardShortcuts(e));
    }

    // Pascal Triangle Generation Algorithm
    generateTriangle() {
        const n = parseInt(document.getElementById('triangleRows').value);
        
        if (!this.validateTriangleInput(n)) {
            return;
        }
        
        this.showLoading(true);
        
        // Use setTimeout for large N to prevent UI freezing
        setTimeout(() => {
            try {
                // Use optimized method for very large N (> 1000)
                if (n > 1000) {
                    const lastRow = this.generateLastRowOnly(n);
                    this.currentTriangle = [lastRow];
                    this.currentN = n;
                    this.renderTriangle();
                    this.updateStatistics();
                    this.showSuccess(`Generated row ${n} of Pascal's Triangle (${n + 1} elements) - Optimized for large N`);
                } else {
                    // Use existing method for smaller N
                    this.currentTriangle = this.buildPascalTriangle(n);
                    this.currentN = n;
                    this.renderTriangle();
                    this.updateStatistics();
                    this.showSuccess(`Generated Pascal's Triangle with ${n} rows`);
                }
            } catch (error) {
                this.showError('Error generating triangle: ' + error.message);
            } finally {
                this.showLoading(false);
            }
        }, n > 100 ? 10 : 0);
    }

    buildPascalTriangle(n) {
        const triangle = [];
        
        for (let i = 0; i <= n; i++) {
            const row = [];
            for (let j = 0; j <= i; j++) {
                if (j === 0 || j === i) {
                    row.push(1n);
                } else {
                    // Use BigInt for large numbers
                    const value = triangle[i - 1][j - 1] + triangle[i - 1][j];
                    row.push(value);
                }
            }
            triangle.push(row);
        }
        
        return triangle;
    }

    // Generate Last Row Only - Optimized for very large N (> 1000)
    generateLastRowOnly(n) {
        if (n < 0) return [];
        if (n === 0) return [1n];
        
        const lastRow = new Array(n + 1);
        
        // Set first and last elements to 1
        lastRow[0] = 1n;
        lastRow[n] = 1n;
        
        // Calculate middle elements using the formula: C(n, k) = C(n, k-1) * (n-k+1) / k
        for (let k = 1; k <= Math.floor(n / 2); k++) {
            // Use BigInt for precision
            const numerator = BigInt(n - k + 1);
            const denominator = BigInt(k);
            const previousValue = lastRow[k - 1];
            
            // C(n, k) = C(n, k-1) * (n-k+1) / k
            const currentValue = (previousValue * numerator) / denominator;
            
            lastRow[k] = currentValue;
            
            // Mirror the value for symmetry
            if (k !== n - k) {
                lastRow[n - k] = currentValue;
            }
        }
        
        return lastRow;
    }

    renderTriangle() {
        const container = document.getElementById('triangleDisplay');
        container.innerHTML = '';
        
        if (this.currentTriangle.length === 0) {
            container.innerHTML = `
                <div class="text-center text-muted py-5">
                    <i class="bi bi-triangle display-1"></i>
                    <p>Generate Pascal's Triangle to begin</p>
                </div>
            `;
            return;
        }
        
        const triangleWrapper = document.createElement('div');
        triangleWrapper.className = 'triangle-wrapper';
        
        // Don't set fixed width - let CSS handle natural sizing
        triangleWrapper.style.textAlign = 'center';
        triangleWrapper.style.margin = '0 auto';
        
 // Performance optimization: Display full triangle for rows ≤ 100, only last row for rows > 100
        const rowsToDisplay = this.currentN <= 100 ? this.currentTriangle : [this.currentTriangle[this.currentTriangle.length - 1]];
        
        // If displaying only last row, add appropriate message
        if (this.currentN > 100) {
            const infoMessage = document.createElement('div');
            if (this.currentN > 1000) {
                infoMessage.className = 'alert alert-success mb-3';
                infoMessage.innerHTML = `
                    <i class="bi bi-lightning"></i> 
                    <strong>Ultra Performance Mode:</strong> Generated only row ${this.currentN} (${this.currentN + 1} elements) using optimized algorithm for very large N.
                    <br><small>Memory and computation optimized for N > 1000.</small>
                `;
            } else {
                infoMessage.className = 'alert alert-info mb-3';
                infoMessage.innerHTML = `
                    <i class="bi bi-info-circle"></i> 
                    <strong>Performance Mode:</strong> Showing only row ${this.currentN} for optimal performance. 
                    Full triangle (${this.currentN + 1} rows) calculated internally.
                `;
            }
            triangleWrapper.appendChild(infoMessage);
        }
        
        rowsToDisplay.forEach((row, rowIndex) => {
            const rowElement = document.createElement('div');
            rowElement.className = 'triangle-row';
            
            // For performance mode, use the actual row index for tooltips
            const actualRowIndex = this.currentN <= 100 ? rowIndex : this.currentN;
            
            row.forEach((value, colIndex) => {
                const element = document.createElement('span');
                element.className = 'triangle-element';
                element.textContent = this.formatBigInt(value);
                element.dataset.row = actualRowIndex;
                element.dataset.col = colIndex;
                
                // Add tooltip and click handler
                element.title = `Position: (${actualRowIndex}, ${colIndex})\\nValue: ${value}`;
                element.addEventListener('click', () => this.highlightElement(actualRowIndex, colIndex));
                
                rowElement.appendChild(element);
            });
            
            triangleWrapper.appendChild(rowElement);
        });
        
        container.appendChild(triangleWrapper);
    }

    // Binomial Coefficient Calculator
    calculateBinomial() {
        const n = parseInt(document.getElementById('binomialN').value);
        const r = parseInt(document.getElementById('binomialR').value);
        
        if (!this.validateBinomialInput(n, r)) {
            return;
        }
        
        try {
            const result = this.binomialCoefficient(n, r);
            this.displayBinomialResult(n, r, result);
            this.saveToHistory(n, r, result);
            this.updateStatistics();
        } catch (error) {
            this.showError('Error calculating binomial coefficient: ' + error.message);
        }
    }

    binomialCoefficient(n, r) {
        // Apply symmetry: C(n, r) = C(n, n-r)
        r = Math.min(r, n - r);
        
        if (r < 0) return 0n;
        if (r === 0) return 1n;
        
        // Use optimized formula: C(n,r) = C(n,r-1) * (n - r + 1) / r
        let result = 1n;
        
        for (let i = 0; i < r; i++) {
            result = result * BigInt(n - i) / BigInt(i + 1);
        }
        
        return result;
    }

    displayBinomialResult(n, r, result) {
        const resultDiv = document.getElementById('binomialResult');
        const valueSpan = document.getElementById('binomialValue');
        const placeholderDiv = document.getElementById('binomialPlaceholder');
        
        // Show full value without truncation
        valueSpan.textContent = `C(${n}, ${r}) = ${result.toString()}`;
        resultDiv.classList.remove('d-none');
        
        // Hide placeholder when showing result
        if (placeholderDiv) {
            placeholderDiv.classList.add('d-none');
        }
        
        // Highlight the corresponding element in triangle if it exists
        if (n <= this.currentN) {
            this.highlightElement(n, r);
        }
    }

    // Binomial Theorem Expansion
    expandBinomialExpression() {
        const termA = document.getElementById('expressionA').value.trim();
        const termB = document.getElementById('expressionB').value.trim();
        const operator = document.getElementById('expressionOperator').value;
        const n = parseInt(document.getElementById('expressionN').value);
        
        if (!termA || !termB) {
            this.showError('Please enter both terms (a and b)');
            return;
        }
        
        if (isNaN(n) || n < 0) {
            this.showError('Please enter a valid non-negative integer for power (n)');
            return;
        }
        
        try {
            const expansion = this.generateBinomialExpansion(termA, termB, n, operator);
            this.displayExpansionResult(termA, termB, n, expansion, operator);
            this.saveExpansionToHistory(termA, termB, n, expansion, operator);
            this.showSuccess(`Expanded (${termA} ${operator} ${termB})^${n} successfully`);
        } catch (error) {
            this.showError('Error expanding expression: ' + error.message);
        }
    }

    generateBinomialExpansion(a, b, n, operator = '+') {
        const terms = [];
        
        for (let k = 0; k <= n; k++) {
            // Calculate binomial coefficient C(n, k)
            const coefficient = this.binomialCoefficient(n, k);
            
            // Calculate powers: a^(n-k) * b^k
            const powerA = n - k;
            const powerB = k;
            
            // Build the term
            let term = '';
            
            // Add coefficient if it's not 1
            if (coefficient !== 1n) {
                term += coefficient.toString();
            }
            
            // Add a term with power
            if (powerA > 0) {
                term += a;
                if (powerA > 1) {
                    term += `^${powerA}`;
                }
            }
            
            // Add b term with power
            if (powerB > 0) {
                if (term && coefficient !== 1n) {
                    term += '*';
                }
                term += b;
                if (powerB > 1) {
                    term += `^${powerB}`;
                }
            }
            
            // Special case for term = 1
            if (!term) {
                term = '1';
            }
            
            terms.push(term);
        }
        
        return terms;
    }

    displayExpansionResult(a, b, n, terms, operator) {
        const resultDiv = document.getElementById('expansionResult');
        const valueDiv = document.getElementById('expansionValue');
        
        // Format the expansion with appropriate operators
        let expression = terms[0];
        for (let i = 1; i < terms.length; i++) {
            if (operator === '+') {
                expression += ' + ' + terms[i];
            } else if (operator === '-') {
                // Alternate signs for subtraction
                if (i % 2 === 1) {
                    expression += ' - ' + terms[i];
                } else {
                    expression += ' + ' + terms[i];
                }
            } else if (operator === '*') {
                expression += ' + ' + terms[i]; // Still use + for multiplication expansion
            } else if (operator === '/') {
                expression += ' + ' + terms[i]; // Still use + for division expansion
            }
        }
        
        valueDiv.innerHTML = `
            <div class="alert alert-light">
                <strong><code>(${a} ${operator} ${b})^${n} =</code></strong>
            </div>
            <div class="alert alert-success">
                <code>${expression}</code>
            </div>
            <div class="mt-2">
                <small class="text-muted">
                    <strong>Number of terms:</strong> ${n + 1}<br>
                    <strong>Formula used:</strong> Σ C(n,k) × a^(n-k) × b^k for k=0 to n<br>
                    <strong>Note:</strong> For subtraction, signs alternate. For multiplication/division, binomial coefficients apply to powers.
                </small>
            </div>
        `;
        
        resultDiv.classList.remove('d-none');
    }

    saveExpansionToHistory(a, b, n, terms, operator) {
        const expansion = {
            id: Date.now(),
            type: 'expansion',
            expression: `(${a} ${operator} ${b})^${n}`,
            result: terms.join(' + '),
            terms: terms,
            operator: operator,
            timestamp: new Date().toISOString()
        };
        
        this.calculationHistory.unshift(expansion);
        
        if (this.calculationHistory.length > 100) {
            this.calculationHistory = this.calculationHistory.slice(0, 100);
        }
        
        this.saveHistory();
        this.updateHistoryDisplay();
    }

    // Customization System
    applyCustomization() {
        this.settings.bgColor = document.getElementById('bgColor').value;
        this.settings.textColor = document.getElementById('textColor').value;
        this.settings.triangleColor = document.getElementById('triangleColor').value;
        this.settings.fontFamily = document.getElementById('fontFamily').value;
        this.settings.fontSize = parseInt(document.getElementById('fontSize').value);
        
        this.updateCSSVariables();
        this.saveSettings();
        this.showSuccess('Customization applied successfully');
    }

    updateCSSVariables() {
        const root = document.documentElement;
        root.style.setProperty('--bg-color', this.settings.bgColor);
        root.style.setProperty('--text-color', this.settings.textColor);
        root.style.setProperty('--triangle-color', this.settings.triangleColor);
        root.style.setProperty('--font-family', this.settings.fontFamily);
        root.style.setProperty('--font-size', this.settings.fontSize + 'px');
    }

    resetSettings() {
        this.settings = {
            bgColor: '#ffffff',
            textColor: '#000000',
            triangleColor: '#007bff',
            fontFamily: 'Arial',
            fontSize: 14
        };
        
        // Update form controls
        document.getElementById('bgColor').value = this.settings.bgColor;
        document.getElementById('textColor').value = this.settings.textColor;
        document.getElementById('triangleColor').value = this.settings.triangleColor;
        document.getElementById('fontFamily').value = this.settings.fontFamily;
        document.getElementById('fontSize').value = this.settings.fontSize;
        document.getElementById('fontSizeValue').textContent = this.settings.fontSize;
        
        this.updateCSSVariables();
        this.saveSettings();
        this.showSuccess('Settings reset to default');
    }

    // Zoom Controls
    zoomIn() {
        this.zoomLevel = Math.min(this.zoomLevel * 1.2, 3);
        this.applyZoom();
    }

    zoomOut() {
        this.zoomLevel = Math.max(this.zoomLevel / 1.2, 0.5);
        this.applyZoom();
    }

    resetZoom() {
        this.zoomLevel = 1;
        this.applyZoom();
    }

    applyZoom() {
        const display = document.getElementById('triangleDisplay');
        display.style.transform = `scale(${this.zoomLevel})`;
    }

    // History Management
    saveToHistory(n, r, result) {
        const calculation = {
            id: Date.now(),
            n: n,
            r: r,
            result: result.toString(),
            timestamp: new Date().toISOString()
        };
        
        this.calculationHistory.unshift(calculation);
        
        // Keep only last 100 calculations
        if (this.calculationHistory.length > 100) {
            this.calculationHistory = this.calculationHistory.slice(0, 100);
        }
        
        this.saveHistory();
        this.updateHistoryDisplay();
    }

    updateHistoryDisplay() {
        const historyList = document.getElementById('historyList');
        
        if (this.calculationHistory.length === 0) {
            historyList.innerHTML = '<p class="text-muted">No calculations yet</p>';
            return;
        }
        
        historyList.innerHTML = this.calculationHistory.map(calc => {
            if (calc.type === 'expansion') {
                return `
                    <div class="history-item">
                        <div class="calculation">
                            <strong>Expansion:</strong> ${calc.expression}<br>
                            <small>${calc.result}</small>
                        </div>
                        <div class="timestamp">${new Date(calc.timestamp).toLocaleString()}</div>
                    </div>
                `;
            } else {
                return `
                    <div class="history-item">
                        <div class="calculation">C(${calc.n}, ${calc.r}) = ${this.formatBigInt(BigInt(calc.result))}</div>
                        <div class="timestamp">${new Date(calc.timestamp).toLocaleString()}</div>
                    </div>
                `;
            }
        }).join('');
    }

    toggleHistory() {
        const historyPanel = document.getElementById('historyPanel');
        historyPanel.classList.toggle('d-none');
        
        if (!historyPanel.classList.contains('d-none')) {
            this.updateHistoryDisplay();
        }
    }

    
    // Storage System
    saveSettings() {
        localStorage.setItem('pascalTriangleSettings', JSON.stringify(this.settings));
    }

    loadSettings() {
        const saved = localStorage.getItem('pascalTriangleSettings');
        if (saved) {
            this.settings = JSON.parse(saved);
            
            // Update form controls
            document.getElementById('bgColor').value = this.settings.bgColor;
            document.getElementById('textColor').value = this.settings.textColor;
            document.getElementById('triangleColor').value = this.settings.triangleColor;
            document.getElementById('fontFamily').value = this.settings.fontFamily;
            document.getElementById('fontSize').value = this.settings.fontSize;
            document.getElementById('fontSizeValue').textContent = this.settings.fontSize;
            
            this.updateCSSVariables();
        }
    }

    saveHistory() {
        localStorage.setItem('pascalTriangleHistory', JSON.stringify(this.calculationHistory));
    }

    loadHistory() {
        const saved = localStorage.getItem('pascalTriangleHistory');
        if (saved) {
            this.calculationHistory = JSON.parse(saved);
        }
    }

    // Utility Functions
    formatBigInt(value) {
        if (typeof value === 'bigint') {
            const str = value.toString();
            if (str.length > 20) {
                return str.substring(0, 8) + '...' + str.substring(str.length - 8) + ` (${str.length} digits)`;
            }
            return str;
        }
        return value.toString();
    }

    highlightElement(row, col) {
        // Remove previous highlights
        document.querySelectorAll('.highlight-element').forEach(el => {
            el.classList.remove('highlight-element');
        });
        
        // Add highlight to selected element
        const element = document.querySelector(`[data-row="${row}"][data-col="${col}"]`);
        if (element) {
            element.classList.add('highlight-element');
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    updateStatistics() {
        document.getElementById('currentN').textContent = this.currentN || '-';
        
        const totalElements = this.currentTriangle.reduce((sum, row) => sum + row.length, 0);
        document.getElementById('totalElements').textContent = totalElements || '-';
        
        document.getElementById('calculationCount').textContent = this.calculationHistory.length;
    }

    // Validation Functions
    validateInput(event, min) {
        const value = parseInt(event.target.value);
        if (isNaN(value) || value < min) {
            event.target.classList.add('is-invalid');
        } else {
            event.target.classList.remove('is-invalid');
        }
    }

    validateBinomialInput(n, r) {
        if (isNaN(n) || isNaN(r)) {
            this.showError('Please enter valid numbers for n and r');
            return false;
        }
        
        if (r > n) {
            this.showError('r cannot be greater than n');
            return false;
        }
        
        return true;
    }

    validateTriangleInput(n) {
        if (isNaN(n) || n < 1) {
            this.showError('Please enter a valid number of rows (minimum 1)');
            return false;
        }
        return true;
    }

    showSuccess(message) {
        // Create a temporary success message
        const alert = document.createElement('div');
        alert.className = 'alert alert-success alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3';
        alert.style.zIndex = '9999';
        alert.innerHTML = `
            <i class="bi bi-check-circle"></i> ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        document.body.appendChild(alert);
        
        // Auto-remove after 3 seconds
        setTimeout(() => {
            if (alert.parentNode) {
                alert.remove();
            }
        }, 3000);
    }

    showHelp() {
        const helpModal = new bootstrap.Modal(document.getElementById('helpModal'));
        helpModal.show();
    }

    showLoading(show) {
        const container = document.getElementById('triangleDisplay');
        if (show) {
            container.innerHTML = `
                <div class="loading-spinner">
                    <div class="spinner-border text-primary" role="status">
                        <span class="visually-hidden">Loading...</span>
                    </div>
                    <p class="mt-2">Generating Pascal's Triangle...</p>
                </div>
            `;
        }
    }

    // Keyboard Shortcuts
    handleKeyboardShortcuts(event) {
        // Ctrl/Cmd + G: Generate triangle
        if ((event.ctrlKey || event.metaKey) && event.key === 'g') {
            event.preventDefault();
            this.generateTriangle();
        }
        
        // Ctrl/Cmd + C: Calculate binomial
        if ((event.ctrlKey || event.metaKey) && event.key === 'c' && !event.shiftKey) {
            event.preventDefault();
            this.calculateBinomial();
        }
        
        // Ctrl/Cmd + Plus/Minus: Zoom in/out
        if ((event.ctrlKey || event.metaKey) && event.key === '+') {
            event.preventDefault();
            this.zoomIn();
        }
        if ((event.ctrlKey || event.metaKey) && event.key === '-') {
            event.preventDefault();
            this.zoomOut();
        }
        
        // Ctrl/Cmd + 0: Reset zoom
        if ((event.ctrlKey || event.metaKey) && event.key === '0') {
            event.preventDefault();
            this.resetZoom();
        }
        
        // Escape: Close modals
        if (event.key === 'Escape') {
            const modals = document.querySelectorAll('.modal.show');
            modals.forEach(modal => {
                bootstrap.Modal.getInstance(modal).hide();
            });
        }
    }

    clearHistory() {
        this.calculationHistory = [];
        this.saveHistory();
        this.updateHistoryDisplay();
        this.updateStatistics();
        this.showSuccess('History cleared successfully');
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.pascalApp = new PascalTriangleVisualizer();
    
    // Add some initial demo data
    setTimeout(() => {
        document.getElementById('triangleRows').value = 10;
        window.pascalApp.generateTriangle();
    }, 500);
});

// Export for potential use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PascalTriangleVisualizer;
}
