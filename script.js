document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const previewSection = document.getElementById('resume-preview');
    const templateSelect = document.getElementById('template-select');
    
    // Form Inputs
    const fullNameInput = document.getElementById('fullName');
    const jobTitleInput = document.getElementById('jobTitle');
    const phoneInput = document.getElementById('phone');
    const emailInput = document.getElementById('email');
    const addressInput = document.getElementById('address');
    const summaryInput = document.getElementById('summary');
    const linkedinInput = document.getElementById('linkedin');
    
    // Arrays for dynamic items
    let educationItems = [];
    let experienceItems = [];
    let skills = ['HTML5', 'CSS3', 'JavaScript', 'React'];
    let languages = ['English (Fluent)', 'Spanish (Intermediate)'];
    
    // Current tab index
    let currentTab = 0;
    
    // Initialize
    initializeApp();
    
    function initializeApp() {
        // Show instructions modal on first visit
        const isFirstVisit = !localStorage.getItem('resumeBuilderVisited');
        if (isFirstVisit) {
            showInstructions();
            localStorage.setItem('resumeBuilderVisited', 'true');
        }
        
        // Load saved data from localStorage
        loadSavedData();
        
        // Set up tab navigation
        setupTabNavigation();
        
        // Set up education section
        setupEducationSection();
        
        // Set up experience section
        setupExperienceSection();
        
        // Set up skills section
        setupSkillsSection();
        
        // Set up preview controls
        setupPreviewControls();
        
        // Set up footer buttons
        setupFooterButtons();
        
        // Set up auto-save
        setupAutoSave();
        
        // Initial preview update
        updateResumePreview();
    }
    
    // Tab Navigation Functions
    function setupTabNavigation() {
        tabBtns.forEach((btn, index) => {
            btn.addEventListener('click', () => {
                switchTab(index);
            });
        });
        
        prevBtn.addEventListener('click', () => {
            if (currentTab > 0) {
                switchTab(currentTab - 1);
            }
        });
        
        nextBtn.addEventListener('click', () => {
            if (currentTab < tabBtns.length - 1) {
                switchTab(currentTab + 1);
            }
        });
    }
    
    function switchTab(index) {
        // Update active tab button
        tabBtns.forEach(btn => btn.classList.remove('active'));
        tabBtns[index].classList.add('active');
        
        // Update active tab pane
        tabPanes.forEach(pane => pane.classList.remove('active'));
        tabPanes[index].classList.add('active');
        
        // Update navigation buttons
        prevBtn.style.display = index === 0 ? 'none' : 'inline-flex';
        nextBtn.textContent = index === tabBtns.length - 1 ? 'Finish' : 'Next';
        
        currentTab = index;
        
        // Update preview when on preview tab
        if (index === 4) {
            updateResumePreview();
        }
    }
    
    // Education Management
    function setupEducationSection() {
        document.getElementById('add-education').addEventListener('click', addEducationItem);
        
        // Add initial education item if none exist
        if (document.querySelectorAll('.education-item').length === 0) {
            addEducationItem();
        }
    }
    
    function addEducationItem(data = {}) {
        const container = document.getElementById('education-container');
        
        const educationHTML = `
            <div class="education-item" data-id="${Date.now()}">
                <div class="form-row">
                    <div class="form-group">
                        <label>Degree *</label>
                        <input type="text" class="education-degree" placeholder="Bachelor of Science" value="${data.degree || ''}">
                    </div>
                    <div class="form-group">
                        <label>Major</label>
                        <input type="text" class="education-major" placeholder="Computer Science" value="${data.major || ''}">
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Institution *</label>
                        <input type="text" class="education-institution" placeholder="University Name" value="${data.institution || ''}">
                    </div>
                    <div class="form-group">
                        <label>Graduation Year</label>
                        <input type="number" class="education-year" placeholder="2020" value="${data.year || ''}">
                    </div>
                </div>
                <div class="form-group">
                    <label>Achievements</label>
                    <textarea class="education-achievements" rows="2" placeholder="GPA: 3.8, Honors, etc.">${data.achievements || ''}</textarea>
                </div>
                <button type="button" class="btn-delete remove-education">Remove</button>
            </div>
        `;
        
        container.insertAdjacentHTML('beforeend', educationHTML);
        
        // Add event listener to remove button
        const newItem = container.lastElementChild;
        newItem.querySelector('.remove-education').addEventListener('click', function() {
            this.closest('.education-item').remove();
            updateEducationData();
        });
        
        // Add input listeners
        const inputs = newItem.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', updateEducationData);
        });
        
        updateEducationData();
    }
    
    function updateEducationData() {
        educationItems = [];
        const items = document.querySelectorAll('.education-item');
        
        items.forEach(item => {
            const degree = item.querySelector('.education-degree').value;
            const major = item.querySelector('.education-major').value;
            const institution = item.querySelector('.education-institution').value;
            const year = item.querySelector('.education-year').value;
            const achievements = item.querySelector('.education-achievements').value;
            
            if (degree || institution) {
                educationItems.push({
                    degree,
                    major,
                    institution,
                    year,
                    achievements
                });
            }
        });
        
        saveToLocalStorage();
    }
    
    // Experience Management
    function setupExperienceSection() {
        document.getElementById('add-experience').addEventListener('click', addExperienceItem);
        
        // Add initial experience item if none exist
        if (document.querySelectorAll('.experience-item').length === 0) {
            addExperienceItem();
        }
    }
    
    function addExperienceItem(data = {}) {
        const container = document.getElementById('experience-container');
        
        const experienceHTML = `
            <div class="experience-item" data-id="${Date.now()}">
                <div class="form-row">
                    <div class="form-group">
                        <label>Job Title *</label>
                        <input type="text" class="experience-title" placeholder="Software Engineer" value="${data.title || ''}">
                    </div>
                    <div class="form-group">
                        <label>Company *</label>
                        <input type="text" class="experience-company" placeholder="Tech Company Inc." value="${data.company || ''}">
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Start Date</label>
                        <input type="text" class="experience-start" placeholder="Jan 2020" value="${data.start || ''}">
                    </div>
                    <div class="form-group">
                        <label>End Date</label>
                        <input type="text" class="experience-end" placeholder="Present" value="${data.end || ''}">
                    </div>
                </div>
                <div class="form-group">
                    <label>Responsibilities</label>
                    <textarea class="experience-description" rows="3" placeholder="- Developed web applications...">${data.description || ''}</textarea>
                    <small>Use bullet points (start with - or •)</small>
                </div>
                <button type="button" class="btn-delete remove-experience">Remove</button>
            </div>
        `;
        
        container.insertAdjacentHTML('beforeend', experienceHTML);
        
        // Add event listener to remove button
        const newItem = container.lastElementChild;
        newItem.querySelector('.remove-experience').addEventListener('click', function() {
            this.closest('.experience-item').remove();
            updateExperienceData();
        });
        
        // Add input listeners
        const inputs = newItem.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', updateExperienceData);
        });
        
        updateExperienceData();
    }
    
    function updateExperienceData() {
        experienceItems = [];
        const items = document.querySelectorAll('.experience-item');
        
        items.forEach(item => {
            const title = item.querySelector('.experience-title').value;
            const company = item.querySelector('.experience-company').value;
            const start = item.querySelector('.experience-start').value;
            const end = item.querySelector('.experience-end').value;
            const description = item.querySelector('.experience-description').value;
            
            if (title || company) {
                experienceItems.push({
                    title,
                    company,
                    start,
                    end,
                    description
                });
            }
        });
        
        saveToLocalStorage();
    }
    
    // Skills Management
    function setupSkillsSection() {
        document.getElementById('add-skill').addEventListener('click', addSkill);
        document.getElementById('skill-input').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addSkill();
            }
        });
        
        document.getElementById('add-language').addEventListener('click', addLanguage);
        document.getElementById('language-input').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addLanguage();
            }
        });
        
        // Initialize skills display
        updateSkillsDisplay();
        updateLanguagesDisplay();
    }
    
    function addSkill() {
        const input = document.getElementById('skill-input');
        const skill = input.value.trim();
        
        if (skill && !skills.includes(skill)) {
            skills.push(skill);
            updateSkillsDisplay();
            input.value = '';
            saveToLocalStorage();
        }
    }
    
    function addLanguage() {
        const input = document.getElementById('language-input');
        const language = input.value.trim();
        
        if (language && !languages.includes(language)) {
            languages.push(language);
            updateLanguagesDisplay();
            input.value = '';
            saveToLocalStorage();
        }
    }
    
    function updateSkillsDisplay() {
        const container = document.getElementById('skills-container');
        container.innerHTML = '';
        
        skills.forEach(skill => {
            const skillElement = document.createElement('div');
            skillElement.className = 'skill-tag';
            skillElement.textContent = skill;
            skillElement.addEventListener('click', () => {
                skills = skills.filter(s => s !== skill);
                updateSkillsDisplay();
                saveToLocalStorage();
            });
            container.appendChild(skillElement);
        });
    }
    
    function updateLanguagesDisplay() {
        const container = document.getElementById('languages-container');
        container.innerHTML = '';
        
        languages.forEach(language => {
            const languageElement = document.createElement('div');
            languageElement.className = 'skill-tag';
            languageElement.textContent = language;
            languageElement.addEventListener('click', () => {
                languages = languages.filter(l => l !== language);
                updateLanguagesDisplay();
                saveToLocalStorage();
            });
            container.appendChild(languageElement);
        });
    }
    
    // Preview Functions
    function setupPreviewControls() {
        // Template selector
        templateSelect.addEventListener('change', updateResumePreview);
        
        // Download PDF button
        document.getElementById('download-pdf').addEventListener('click', downloadPDF);
        
        // Print button
        document.getElementById('print-resume').addEventListener('click', printResume);
        
        // Save template button
        document.getElementById('save-template').addEventListener('click', saveTemplate);
    }
    
    function updateResumePreview() {
        const template = templateSelect.value;
        const previewElement = previewSection.querySelector('.resume-template');
        
        // Update template class
        previewElement.className = `resume-template ${template}`;
        
        // Update personal information
        previewElement.querySelector('#preview-name').textContent = fullNameInput.value || 'John Doe';
        previewElement.querySelector('#preview-title').textContent = jobTitleInput.value || 'Software Developer';
        previewElement.querySelector('#preview-phone').textContent = phoneInput.value || '+1 (555) 123-4567';
        previewElement.querySelector('#preview-email').textContent = emailInput.value || 'john.doe@example.com';
        previewElement.querySelector('#preview-address').textContent = addressInput.value || '123 Main St, City, Country';
        previewElement.querySelector('#preview-linkedin').textContent = linkedinInput.value ? linkedinInput.value.replace('https://', '') : 'linkedin.com/in/johndoe';
        previewElement.querySelector('#preview-summary').textContent = summaryInput.value || 'Experienced software developer with 5+ years in web development...';
        
        // Update experience
        const experienceContainer = previewElement.querySelector('#preview-experience');
        experienceContainer.innerHTML = '';
        
        experienceItems.forEach(exp => {
            const expHTML = `
                <div class="experience-item">
                    <h3>${exp.title || 'Software Engineer'}</h3>
                    <h4>${exp.company || 'Tech Company Inc.'} | ${exp.start || 'Jan 2020'} - ${exp.end || 'Present'}</h4>
                    <ul>
                        ${exp.description ? exp.description.split('\n').map(line => line.trim()).filter(line => line).map(line => `<li>${line.replace(/^[-•]\s*/, '')}</li>`).join('') : '<li>Developed web applications using modern technologies</li>'}
                    </ul>
                </div>
            `;
            experienceContainer.insertAdjacentHTML('beforeend', expHTML);
        });
        
        // Update education
        const educationContainer = previewElement.querySelector('#preview-education');
        educationContainer.innerHTML = '';
        
        educationItems.forEach(edu => {
            const eduHTML = `
                <div class="education-item">
                    <h3>${edu.degree || 'Bachelor of Science'}${edu.major ? ` in ${edu.major}` : ''}</h3>
                    <h4>${edu.institution || 'University Name'}${edu.year ? ` | ${edu.year}` : ''}</h4>
                    ${edu.achievements ? `<p>${edu.achievements}</p>` : ''}
                </div>
            `;
            educationContainer.insertAdjacentHTML('beforeend', eduHTML);
        });
        
        // Update skills
        const skillsContainer = previewElement.querySelector('#preview-skills');
        skillsContainer.innerHTML = '';
        
        skills.forEach(skill => {
            const skillHTML = `<span class="skill-tag">${skill}</span>`;
            skillsContainer.insertAdjacentHTML('beforeend', skillHTML);
        });
    }
    
    function downloadPDF() {
        alert('PDF download would require a backend service or library like jsPDF. For now, use Print to PDF.');
        printResume();
    }
    
    function printResume() {
        const printWindow = window.open('', '_blank');
        const resumeContent = document.getElementById('resume-preview').innerHTML;
        
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Resume - ${fullNameInput.value || 'My Resume'}</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 20px; }
                    .resume-template { max-width: 800px; margin: 0 auto; }
                    h1 { color: #333; }
                    h2 { border-bottom: 2px solid #333; padding-bottom: 5px; }
                    .contact-info { margin: 10px 0; }
                    .skill-tag { background: #eee; padding: 5px 10px; margin: 2px; border-radius: 3px; display: inline-block; }
                </style>
            </head>
            <body>
                ${resumeContent}
                <script>
                    window.onload = function() {
                        window.print();
                        setTimeout(function() {
                            window.close();
                        }, 1000);
                    }
                </script>
            </body>
            </html>
        `);
    }
    
    function saveTemplate() {
        const templateData = {
            name: fullNameInput.value,
            date: new Date().toISOString()
        };
        
        localStorage.setItem('resumeTemplate', JSON.stringify(templateData));
        alert('Template saved locally!');
    }
    
    // Footer Functions
    function setupFooterButtons() {
        document.getElementById('reset-all').addEventListener('click', resetAll);
        document.getElementById('export-data').addEventListener('click', exportData);
        document.getElementById('import-data').addEventListener('click', importData);
    }
    
    function resetAll() {
        if (confirm('Are you sure you want to reset all data? This cannot be undone.')) {
            localStorage.removeItem('resumeData');
            location.reload();
        }
    }
    
    function exportData() {
        const resumeData = collectAllData();
        const dataStr = JSON.stringify(resumeData, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        
        const exportFileDefaultName = `resume-data-${new Date().toISOString().split('T')[0]}.json`;
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
    }
    
    function importData() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        
        input.onchange = function(event) {
            const file = event.target.files[0];
            const reader = new FileReader();
            
            reader.onload = function(e) {
                try {
                    const data = JSON.parse(e.target.result);
                    loadData(data);
                    alert('Data imported successfully!');
                } catch (error) {
                    alert('Error importing data. Invalid file format.');
                }
            };
            
            reader.readAsText(file);
        };
        
        input.click();
    }
    
    // Local Storage Functions
    function setupAutoSave() {
        // Add input listeners to personal info fields
        const personalInputs = [fullNameInput, jobTitleInput, phoneInput, emailInput, addressInput, summaryInput, linkedinInput];
        personalInputs.forEach(input => {
            input.addEventListener('input', saveToLocalStorage);
        });
    }
    
    function saveToLocalStorage() {
        const resumeData = collectAllData();
        localStorage.setItem('resumeData', JSON.stringify(resumeData));
    }
    
    function loadSavedData() {
        const savedData = localStorage.getItem('resumeData');
        if (savedData) {
            try {
                const data = JSON.parse(savedData);
                loadData(data);
            } catch (error) {
                console.error('Error loading saved data:', error);
            }
        }
    }
    
    function collectAllData() {
        return {
            personal: {
                fullName: fullNameInput.value,
                jobTitle: jobTitleInput.value,
                phone: phoneInput.value,
                email: emailInput.value,
                address: addressInput.value,
                summary: summaryInput.value,
                linkedin: linkedinInput.value
            },
            education: educationItems,
            experience: experienceItems,
            skills: skills,
            languages: languages
        };
    }
    
    function loadData(data) {
        // Load personal data
        if (data.personal) {
            fullNameInput.value = data.personal.fullName || '';
            jobTitleInput.value = data.personal.jobTitle || '';
            phoneInput.value = data.personal.phone || '';
            emailInput.value = data.personal.email || '';
            addressInput.value = data.personal.address || '';
            summaryInput.value = data.personal.summary || '';
            linkedinInput.value = data.personal.linkedin || '';
        }
        
        // Load education
        if (data.education && Array.isArray(data.education)) {
            const container = document.getElementById('education-container');
            container.innerHTML = '';
            data.education.forEach(edu => addEducationItem(edu));
        }
        
        // Load experience
        if (data.experience && Array.isArray(data.experience)) {
            const container = document.getElementById('experience-container');
            container.innerHTML = '';
            data.experience.forEach(exp => addExperienceItem(exp));
        }
        
        // Load skills
        if (data.skills && Array.isArray(data.skills)) {
            skills = data.skills;
            updateSkillsDisplay();
        }
        
        // Load languages
        if (data.languages && Array.isArray(data.languages)) {
            languages = data.languages;
            updateLanguagesDisplay();
        }
        
        updateResumePreview();
    }
    
    // Modal Functions
    function showInstructions() {
        const modal = document.getElementById('instructions-modal');
        modal.style.display = 'flex';
        
        // Close modal button
        modal.querySelector('.close-modal').addEventListener('click', () => {
            modal.style.display = 'none';
        });
        
        // Start building button
        document.getElementById('start-building').addEventListener('click', () => {
            modal.style.display = 'none';
        });
        
        // Close when clicking outside
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }
});