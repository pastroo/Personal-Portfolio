document.addEventListener('DOMContentLoaded', () => {
    const yearSelect = document.getElementById('year-select');
    const breadcrumb = document.getElementById('unito-breadcrumb');
    const subjectsGrid = document.getElementById('subjects-grid');
    const exercisesGrid = document.getElementById('exercises-grid');

    const overlay = document.getElementById('terminal-overlay');
    const terminalFilename = document.getElementById('terminal-filename');
    const terminalCode = document.getElementById('terminal-code');
    const terminalClose = document.getElementById('terminal-close');

    if (!yearSelect) return; // We're on a page other than unito.html

    let currentYear = null;
    let currentSubject = null;

    // 1. Fill the dropdown with the years found in UNITO_DATA
    Object.keys(UNITO_DATA).forEach(year => {
        const opt = document.createElement('option');
        opt.value = year;
        opt.textContent = year;
        yearSelect.appendChild(opt);
    });

    yearSelect.addEventListener('change', () => {
        currentYear = yearSelect.value || null;
        currentSubject = null;
        exercisesGrid.hidden = true;
        exercisesGrid.innerHTML = '';

        if (!currentYear) {
            subjectsGrid.hidden = true;
            subjectsGrid.innerHTML = '';
            updateBreadcrumb();
            return;
        }

        renderSubjects();
    });

    function updateBreadcrumb() {
        breadcrumb.innerHTML = '';

        if (!currentYear) {
            breadcrumb.hidden = true;
            return;
        }

        breadcrumb.hidden = false;

        const yearCrumb = document.createElement('button');
        yearCrumb.type = 'button';
        yearCrumb.className = 'crumb';
        yearCrumb.textContent = currentYear;
        yearCrumb.addEventListener('click', () => {
            currentSubject = null;
            exercisesGrid.hidden = true;
            exercisesGrid.innerHTML = '';
            renderSubjects();
        });
        breadcrumb.appendChild(yearCrumb);

        if (currentSubject) {
            const sep = document.createElement('span');
            sep.className = 'crumb-sep';
            sep.textContent = '›';
            breadcrumb.appendChild(sep);

            const subjectCrumb = document.createElement('span');
            subjectCrumb.className = 'crumb crumb-current';
            subjectCrumb.textContent = currentSubject.name;
            breadcrumb.appendChild(subjectCrumb);
        }
    }

    function renderSubjects() {
        const subjects = UNITO_DATA[currentYear] || [];

        subjectsGrid.innerHTML = '';
        subjects.forEach(subject => {
            const card = document.createElement('div');
            card.className = 'card subject-card reveal active';
            card.tabIndex = 0;
            card.setAttribute('role', 'button');

            const count = subject.exercises.length;
            card.innerHTML = `
                <h3>${escapeHtml(subject.name)}</h3>
                <p class="subject-count">${count} exercise${count === 1 ? '' : 's'} loaded</p>
            `;

            const open = () => {
                currentSubject = subject;
                renderExercises();
            };
            card.addEventListener('click', open);
            card.addEventListener('keydown', e => {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
            });

            subjectsGrid.appendChild(card);
        });

        subjectsGrid.hidden = false;
        exercisesGrid.hidden = true;
        updateBreadcrumb();
    }

    function renderExercises() {
        exercisesGrid.innerHTML = '';

        if (!currentSubject.exercises.length) {
            const empty = document.createElement('div');
            empty.className = 'card empty-state reveal active';
            empty.innerHTML = `
                <h3>No exercises yet</h3>
                <p>There are no exercises loaded for this subject yet. Add them in <code>unito-data.js</code>.</p>
            `;
            exercisesGrid.appendChild(empty);
        } else {
            currentSubject.exercises.forEach(exercise => {
                const card = document.createElement('div');
                card.className = 'card exercise-card reveal active';
                card.tabIndex = 0;
                card.setAttribute('role', 'button');
                card.innerHTML = `
                    <div class="exercise-icon">💻</div>
                    <h3>${escapeHtml(exercise.title)}</h3>
                    <p class="subject-count">${escapeHtml(exercise.filename)}</p>
                `;

                const open = () => openTerminal(exercise);
                card.addEventListener('click', open);
                card.addEventListener('keydown', e => {
                    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
                });

                exercisesGrid.appendChild(card);
            });
        }

        exercisesGrid.hidden = false;
        subjectsGrid.hidden = true;
        updateBreadcrumb();
    }

    // 2. Interactive terminal
    function openTerminal(exercise) {
        terminalFilename.textContent = exercise.filename || 'exercise.txt';
        terminalCode.innerHTML = '';

        const lines = exercise.code.split('\n');
        const maxAnimated = 80; // beyond this length the code appears instantly, no animation

        lines.forEach((line, i) => {
            const lineEl = document.createElement('span');
            lineEl.className = 'terminal-line';
            lineEl.textContent = line.length ? line : ' ';

            if (lines.length <= maxAnimated) {
                lineEl.style.animationDelay = `${i * 25}ms`;
            } else {
                lineEl.style.animation = 'none';
                lineEl.style.opacity = '1';
            }

            terminalCode.appendChild(lineEl);
            terminalCode.appendChild(document.createTextNode('\n'));
        });

        overlay.hidden = false;
        requestAnimationFrame(() => overlay.classList.add('active'));
        document.body.style.overflow = 'hidden';
        terminalClose.focus();
    }

    function closeTerminal() {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(() => { overlay.hidden = true; }, 250);
    }

    terminalClose.addEventListener('click', closeTerminal);
    overlay.addEventListener('click', e => {
        if (e.target === overlay) closeTerminal();
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && !overlay.hidden) closeTerminal();
    });

    function escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }
});
