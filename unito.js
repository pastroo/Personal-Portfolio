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

        const lang = normalizeLanguage(exercise.language, exercise.filename);
        terminalCode.className = 'lang-' + lang;

        const lines = exercise.code.split('\n');
        const maxAnimated = 80; // beyond this length the code appears instantly, no animation

        lines.forEach((line, i) => {
            const lineEl = document.createElement('span');
            lineEl.className = 'terminal-line';
            lineEl.innerHTML = line.length ? highlightLine(line, lang) : ' ';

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

    // 3. Syntax highlighting (VS Code "Dark+" palette, no external library)

    // Maps an exercise's declared "language" (or its filename extension as
    // a fallback) to one of the highlighter profiles below.
    function normalizeLanguage(language, filename) {
        const raw = (language || (filename && filename.split('.').pop()) || '').toLowerCase();
        const aliases = {
            js: 'javascript', jsx: 'javascript', ts: 'javascript', tsx: 'javascript',
            py: 'python', c: 'c', h: 'c', cpp: 'c', cc: 'c', 'c++': 'c', hpp: 'c',
            cs: 'java', csharp: 'java', java: 'java',
            html: 'html', htm: 'html',
            css: 'css'
        };
        return aliases[raw] || (CLIKE_LANGS.has(raw) ? 'c' : raw) || 'plain';
    }

    const CLIKE_LANGS = new Set(['c', 'cpp', 'java', 'javascript', 'go', 'rust', 'swift', 'kotlin', 'php']);

    const CLIKE_KEYWORDS = new Set([
        'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'break', 'continue',
        'return', 'goto', 'try', 'catch', 'finally', 'throw', 'throws', 'new', 'delete',
        'class', 'struct', 'enum', 'union', 'interface', 'extends', 'implements',
        'public', 'private', 'protected', 'static', 'final', 'const', 'this', 'super',
        'import', 'export', 'package', 'from', 'as', 'function', 'var', 'let',
        'async', 'await', 'yield', 'typeof', 'instanceof', 'in', 'of', 'sizeof',
        'volatile', 'register', 'inline', 'namespace', 'using', 'template', 'typename'
    ]);
    const CLIKE_TYPES = new Set([
        'int', 'char', 'float', 'double', 'long', 'short', 'unsigned', 'signed',
        'bool', 'boolean', 'byte', 'void', 'auto', 'String', 'string', 'size_t'
    ]);
    const CLIKE_CONSTANTS = new Set(['true', 'false', 'null', 'nullptr', 'NULL', 'undefined']);

    const PY_KEYWORDS = new Set([
        'def', 'class', 'if', 'elif', 'else', 'for', 'while', 'break', 'continue',
        'return', 'import', 'from', 'as', 'with', 'try', 'except', 'finally', 'raise',
        'pass', 'lambda', 'yield', 'global', 'nonlocal', 'in', 'is', 'not', 'and', 'or',
        'del', 'assert', 'async', 'await'
    ]);
    const PY_TYPES = new Set(['int', 'float', 'str', 'bool', 'list', 'dict', 'tuple', 'set', 'bytes']);
    const PY_CONSTANTS = new Set(['True', 'False', 'None', 'self']);

    const TOKEN_RE = /\/\/.*$|#(?!include|define|ifndef|ifdef|endif|pragma).*$|\/\*.*?\*\/|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`|\b0[xX][0-9a-fA-F]+\b|\b\d+\.?\d*\b|[A-Za-z_$][A-Za-z0-9_$]*/g;

    function highlightLine(line, lang) {
        if (lang === 'html') return highlightHtml(line);
        if (lang === 'css') return highlightCss(line);

        // A line that's entirely a C preprocessor directive gets one color.
        if (lang === 'c' && /^\s*#\s*\w+/.test(line)) {
            return `<span class="tok-preproc">${escapeHtml(line)}</span>`;
        }
        if (lang === 'plain') return escapeHtml(line);

        const keywords = lang === 'python' ? PY_KEYWORDS : CLIKE_KEYWORDS;
        const types = lang === 'python' ? PY_TYPES : CLIKE_TYPES;
        const constants = lang === 'python' ? PY_CONSTANTS : CLIKE_CONSTANTS;
        const lineCommentChar = lang === 'python' ? '#' : '//';

        let out = '';
        let last = 0;
        let match;
        TOKEN_RE.lastIndex = 0;
        while ((match = TOKEN_RE.exec(line)) !== null) {
            const token = match[0];
            out += escapeHtml(line.slice(last, match.index));
            last = match.index + token.length;

            if (token.startsWith(lineCommentChar) || token.startsWith('/*') || (lang !== 'python' && token.startsWith('#'))) {
                out += `<span class="tok-comment">${escapeHtml(token)}</span>`;
            } else if (token[0] === '"' || token[0] === "'" || token[0] === '`') {
                out += `<span class="tok-string">${escapeHtml(token)}</span>`;
            } else if (/^(0[xX])?\d/.test(token)) {
                out += `<span class="tok-number">${escapeHtml(token)}</span>`;
            } else if (keywords.has(token)) {
                out += `<span class="tok-keyword">${escapeHtml(token)}</span>`;
            } else if (types.has(token)) {
                out += `<span class="tok-type">${escapeHtml(token)}</span>`;
            } else if (constants.has(token)) {
                out += `<span class="tok-constant">${escapeHtml(token)}</span>`;
            } else if (line[last] === '(') {
                out += `<span class="tok-function">${escapeHtml(token)}</span>`;
            } else {
                out += escapeHtml(token);
            }
        }
        out += escapeHtml(line.slice(last));
        return out;
    }

    function highlightHtml(line) {
        const re = /<!--.*?-->|<\/?[A-Za-z][A-Za-z0-9-]*|[A-Za-z-]+(?==)|"[^"]*"|'[^']*'|[<>\/]/g;
        let out = '';
        let last = 0;
        let match;
        while ((match = re.exec(line)) !== null) {
            const token = match[0];
            out += escapeHtml(line.slice(last, match.index));
            last = match.index + token.length;

            if (token.startsWith('<!--')) out += `<span class="tok-comment">${escapeHtml(token)}</span>`;
            else if (token.startsWith('</') || token.startsWith('<')) out += `<span class="tok-tag">${escapeHtml(token)}</span>`;
            else if (token[0] === '"' || token[0] === "'") out += `<span class="tok-string">${escapeHtml(token)}</span>`;
            else if (token === '<' || token === '>' || token === '/') out += `<span class="tok-tag">${escapeHtml(token)}</span>`;
            else out += `<span class="tok-attr">${escapeHtml(token)}</span>`;
        }
        out += escapeHtml(line.slice(last));
        return out;
    }

    function highlightCss(line) {
        const re = /\/\*.*?\*\/|"[^"]*"|'[^']*'|[.#]?[A-Za-z-][A-Za-z0-9-]*(?=\s*[:{])|#[0-9a-fA-F]{3,6}\b|\b\d+\.?\d*(px|rem|em|%|vh|vw|s|ms)?\b/g;
        let out = '';
        let last = 0;
        let match;
        while ((match = re.exec(line)) !== null) {
            const token = match[0];
            out += escapeHtml(line.slice(last, match.index));
            last = match.index + token.length;

            if (token.startsWith('/*')) out += `<span class="tok-comment">${escapeHtml(token)}</span>`;
            else if (token[0] === '"' || token[0] === "'") out += `<span class="tok-string">${escapeHtml(token)}</span>`;
            else if (token[0] === '#' && /^#[0-9a-fA-F]{3,6}$/.test(token)) out += `<span class="tok-number">${escapeHtml(token)}</span>`;
            else if (/^\d/.test(token)) out += `<span class="tok-number">${escapeHtml(token)}</span>`;
            else out += `<span class="tok-property">${escapeHtml(token)}</span>`;
        }
        out += escapeHtml(line.slice(last));
        return out;
    }
});
