// ============================================
// PURE JAVASCRIPT WEBSITE
// Author: Ridwan Mohamud Warsame
// ID: C5240064
// All CSS injected via JavaScript - No external CSS
// ============================================

// ============================================
// STYLE INJECTION
// ============================================
function injectStyles() {
    const style = document.createElement('style');
    style.textContent = `
        /* Reset and Base Styles */
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            background-color: #000000;
            color: #ffffff;
            min-height: 100vh;
            overflow-x: hidden;
        }

        #app {
            display: flex;
            min-height: 100vh;
        }

        /* Sidebar Navigation */
        .sidebar {
            width: 280px;
            min-height: 100vh;
            background: linear-gradient(180deg, #0a0a0a 0%, #1a1a1a 100%);
            border-right: 3px solid #ED1C24;
            padding: 30px 20px;
            position: fixed;
            left: 0;
            top: 0;
            z-index: 1000;
            transition: transform 0.3s ease;
        }

        .sidebar-logo {
            font-size: 28px;
            font-weight: 800;
            color: #ED1C24;
            margin-bottom: 10px;
            letter-spacing: -1px;
        }

        .sidebar-tagline {
            font-size: 12px;
            color: #888;
            margin-bottom: 50px;
            text-transform: uppercase;
            letter-spacing: 2px;
        }

        .nav-menu {
            display: flex;
            flex-direction: column;
            gap: 10px;
        }

        .nav-btn {
            background: transparent;
            border: 2px solid transparent;
            color: #cccccc;
            padding: 16px 24px;
            font-size: 16px;
            font-weight: 600;
            text-align: left;
            cursor: pointer;
            border-radius: 12px;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            gap: 12px;
        }

        .nav-btn:hover {
            background: rgba(237, 28, 36, 0.1);
            border-color: #ED1C24;
            color: #ffffff;
            transform: translateX(5px);
        }

        .nav-btn.active {
            background: #ED1C24;
            border-color: #ED1C24;
            color: #ffffff;
            box-shadow: 0 4px 20px rgba(237, 28, 36, 0.4);
        }

        .nav-icon {
            font-size: 20px;
        }

        /* Mobile Menu Toggle */
        .menu-toggle {
            display: none;
            position: fixed;
            top: 20px;
            left: 20px;
            z-index: 1100;
            background: #ED1C24;
            border: none;
            color: #ffffff;
            padding: 12px 16px;
            border-radius: 10px;
            cursor: pointer;
            font-size: 24px;
            box-shadow: 0 4px 15px rgba(237, 28, 36, 0.5);
        }

        /* Main Content */
        .main-content {
            flex: 1;
            margin-left: 280px;
            padding: 40px;
            min-height: 100vh;
        }

        /* Page Transition Animations */
        .page-enter {
            animation: pageEnter 0.5s ease-out forwards;
        }

        .page-exit {
            animation: pageExit 0.3s ease-in forwards;
        }

        @keyframes pageEnter {
            0% {
                opacity: 0;
                transform: translateY(30px) scale(0.98);
            }
            100% {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }

        @keyframes pageExit {
            0% {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
            100% {
                opacity: 0;
                transform: translateY(-20px) scale(0.98);
            }
        }

        /* Staggered content animations */
        .animate-stagger > * {
            opacity: 0;
            animation: staggerIn 0.5s ease-out forwards;
        }

        .animate-stagger > *:nth-child(1) { animation-delay: 0.1s; }
        .animate-stagger > *:nth-child(2) { animation-delay: 0.2s; }
        .animate-stagger > *:nth-child(3) { animation-delay: 0.3s; }
        .animate-stagger > *:nth-child(4) { animation-delay: 0.4s; }
        .animate-stagger > *:nth-child(5) { animation-delay: 0.5s; }

        @keyframes staggerIn {
            0% {
                opacity: 0;
                transform: translateY(20px);
            }
            100% {
                opacity: 1;
                transform: translateY(0);
            }
        }

        /* Header slide-in animation */
        .page-header {
            animation: slideInFromLeft 0.6s ease-out;
        }

        @keyframes slideInFromLeft {
            0% {
                opacity: 0;
                transform: translateX(-30px);
            }
            100% {
                opacity: 1;
                transform: translateX(0);
            }
        }

        /* Card hover enhancement with smoother transitions */
        .chapter-card {
            background: linear-gradient(145deg, #1a1a1a 0%, #0d0d0d 100%);
            border: 2px solid #2a2a2a;
            border-radius: 20px;
            padding: 35px;
            cursor: pointer;
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            position: relative;
            overflow: hidden;
        }

        /* Page Header */
        .page-header {
            margin-bottom: 50px;
        }

        .page-title {
            font-size: 48px;
            font-weight: 800;
            color: #ffffff;
            margin-bottom: 10px;
            letter-spacing: -2px;
        }

        .page-title span {
            color: #ED1C24;
        }

        .page-subtitle {
            font-size: 18px;
            color: #888;
            max-width: 600px;
            line-height: 1.6;
        }

        /* Chapter Cards Grid */
        .cards-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
            gap: 30px;
            margin-top: 40px;
        }

        .chapter-card {
            background: linear-gradient(145deg, #1a1a1a 0%, #0d0d0d 100%);
            border: 2px solid #2a2a2a;
            border-radius: 20px;
            padding: 35px;
            cursor: pointer;
            transition: all 0.4s ease;
            position: relative;
            overflow: hidden;
        }

        .chapter-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 4px;
            background: linear-gradient(90deg, #ED1C24, #ff4d4d);
            transform: scaleX(0);
            transition: transform 0.3s ease;
        }

        .chapter-card:hover::before {
            transform: scaleX(1);
        }

        .chapter-card:hover {
            border-color: #ED1C24;
            transform: translateY(-8px);
            box-shadow: 0 20px 50px rgba(237, 28, 36, 0.2);
        }

        .card-number {
            font-size: 60px;
            font-weight: 800;
            color: #ED1C24;
            opacity: 0.3;
            position: absolute;
            top: 15px;
            right: 25px;
        }

        .card-title {
            font-size: 24px;
            font-weight: 700;
            color: #ffffff;
            margin-bottom: 12px;
        }

        .card-description {
            font-size: 15px;
            color: #888;
            line-height: 1.6;
        }

        .card-arrow {
            margin-top: 25px;
            color: #ED1C24;
            font-size: 24px;
            transition: transform 0.3s ease;
        }

        .chapter-card:hover .card-arrow {
            transform: translateX(10px);
        }

        /* Chapter List for Services */
        .chapter-list {
            display: flex;
            flex-direction: column;
            gap: 20px;
            margin-top: 40px;
        }

        .chapter-item {
            background: linear-gradient(135deg, #1a1a1a 0%, #0d0d0d 100%);
            border: 2px solid #2a2a2a;
            border-left: 5px solid #ED1C24;
            border-radius: 15px;
            padding: 25px 30px;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .chapter-item:hover {
            background: linear-gradient(135deg, #252525 0%, #1a1a1a 100%);
            border-color: #ED1C24;
            transform: translateX(10px);
        }

        .chapter-item-title {
            font-size: 20px;
            font-weight: 600;
            color: #ffffff;
        }

        .chapter-item-arrow {
            color: #ED1C24;
            font-size: 20px;
        }

        /* External Links */
        .external-links {
            margin-top: 60px;
            padding-top: 40px;
            border-top: 2px solid #2a2a2a;
        }

        .links-title {
            font-size: 20px;
            font-weight: 700;
            color: #888;
            margin-bottom: 25px;
            text-transform: uppercase;
            letter-spacing: 2px;
        }

        .link-btn {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            background: transparent;
            border: 2px solid #ED1C24;
            color: #ffffff;
            padding: 15px 30px;
            font-size: 16px;
            font-weight: 600;
            border-radius: 50px;
            cursor: pointer;
            margin-right: 15px;
            margin-bottom: 15px;
            transition: all 0.3s ease;
            text-decoration: none;
        }

        .link-btn:hover {
            background: #ED1C24;
            transform: scale(1.05);
            box-shadow: 0 10px 30px rgba(237, 28, 36, 0.4);
        }

        /* About Page */
        .about-container {
            display: flex;
            gap: 60px;
            align-items: flex-start;
            flex-wrap: wrap;
            margin-top: 40px;
        }

        .about-photo-container {
            position: relative;
        }

        .about-photo {
            width: 300px;
            height: 350px;
            object-fit: cover;
            border-radius: 20px;
            border: 4px solid #ED1C24;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
        }

        .about-photo-decoration {
            position: absolute;
            width: 100%;
            height: 100%;
            border: 3px solid #ED1C24;
            border-radius: 20px;
            top: 15px;
            left: 15px;
            z-index: -1;
        }

        .about-info {
            flex: 1;
            min-width: 300px;
        }

        .about-name {
            font-size: 40px;
            font-weight: 800;
            color: #ffffff;
            margin-bottom: 10px;
        }

        .about-id {
            font-size: 16px;
            color: #ED1C24;
            font-weight: 600;
            margin-bottom: 30px;
            text-transform: uppercase;
            letter-spacing: 3px;
        }

        .about-roles {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
            margin-top: 25px;
        }

        .role-tag {
            background: linear-gradient(135deg, #ED1C24 0%, #ff4d4d 100%);
            color: #ffffff;
            padding: 12px 25px;
            border-radius: 50px;
            font-size: 14px;
            font-weight: 600;
            box-shadow: 0 5px 20px rgba(237, 28, 36, 0.3);
        }

        .about-description {
            font-size: 18px;
            color: #888;
            line-height: 1.8;
            margin-top: 30px;
            border-left: 3px solid #ED1C24;
            padding-left: 25px;
        }

        /* Examples Container */
        .examples-container {
            margin-top: 40px;
            animation: fadeIn 0.5s ease;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .examples-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 2px solid #2a2a2a;
        }

        .examples-title {
            font-size: 28px;
            font-weight: 700;
            color: #ED1C24;
        }

        .back-btn {
            background: transparent;
            border: 2px solid #ED1C24;
            color: #ffffff;
            padding: 12px 25px;
            font-size: 14px;
            font-weight: 600;
            border-radius: 50px;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .back-btn:hover {
            background: #ED1C24;
        }

        .example-block {
            background: linear-gradient(135deg, #1a1a1a 0%, #0d0d0d 100%);
            border: 1px solid #2a2a2a;
            border-radius: 15px;
            padding: 25px;
            margin-bottom: 25px;
        }

        .example-title {
            font-size: 18px;
            font-weight: 700;
            color: #ffffff;
            margin-bottom: 15px;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .example-title::before {
            content: '▸';
            color: #ED1C24;
        }

        .code-block {
            background: #0a0a0a;
            border: 1px solid #333;
            border-radius: 10px;
            padding: 20px;
            overflow-x: auto;
            font-family: 'Monaco', 'Consolas', monospace;
            font-size: 14px;
            line-height: 1.7;
            color: #e0e0e0;
        }

        .code-keyword { color: #ED1C24; }
        .code-string { color: #98c379; }
        .code-comment { color: #5c6370; font-style: italic; }
        .code-function { color: #61afef; }

        .output-block {
            background: #0a0a0a;
            border: 1px solid #ED1C24;
            border-radius: 10px;
            padding: 15px 20px;
            margin-top: 15px;
            font-family: monospace;
            color: #98c379;
        }

        .output-label {
            color: #ED1C24;
            font-weight: 600;
            margin-bottom: 8px;
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: 1px;
        }

        /* Demo Button */
        .demo-btn {
            background: linear-gradient(135deg, #ED1C24 0%, #ff4d4d 100%);
            border: none;
            color: #ffffff;
            padding: 12px 25px;
            font-size: 14px;
            font-weight: 600;
            border-radius: 8px;
            cursor: pointer;
            margin-top: 15px;
            transition: all 0.3s ease;
        }

        .demo-btn:hover {
            transform: scale(1.05);
            box-shadow: 0 5px 20px rgba(237, 28, 36, 0.4);
        }

        .demo-output {
            background: #0a0a0a;
            border: 1px solid #ED1C24;
            border-radius: 8px;
            padding: 15px;
            margin-top: 15px;
            min-height: 50px;
            font-family: monospace;
        }

        /* Responsive Design */
        @media (max-width: 900px) {
            .menu-toggle {
                display: block;
            }

            .sidebar {
                transform: translateX(-100%);
            }

            .sidebar.active {
                transform: translateX(0);
            }

            .main-content {
                margin-left: 0;
                padding: 80px 20px 40px;
            }

            .page-title {
                font-size: 32px;
            }

            .cards-grid {
                grid-template-columns: 1fr;
            }

            .about-container {
                flex-direction: column;
                align-items: center;
                text-align: center;
            }

            .about-photo {
                width: 250px;
                height: 300px;
            }

            .about-description {
                border-left: none;
                padding-left: 0;
                border-top: 3px solid #ED1C24;
                padding-top: 25px;
            }

            .about-roles {
                justify-content: center;
            }
        }

        @media (max-width: 500px) {
            .page-title {
                font-size: 26px;
            }

            .chapter-card {
                padding: 25px;
            }

            .card-number {
                font-size: 40px;
            }

            .link-btn {
                width: 100%;
                justify-content: center;
            }
        }
    `;
    document.head.appendChild(style);
}

// ============================================
// CHAPTER EXAMPLES DATA
// ============================================
const chapterExamples = {
    7: {
        title: 'Chapter 7 – JavaScript Objects',
        examples: [
            {
                title: 'Creating an Object Literal',
                code: `<span class="code-comment">// Object literal syntax</span>
<span class="code-keyword">const</span> person = {
    name: <span class="code-string">"Ridwan"</span>,
    age: <span class="code-string">22</span>,
    city: <span class="code-string">"Mogadishu"</span>
};

<span class="code-function">console.log</span>(person.name);`,
                output: 'Ridwan',
                demo: function(container) {
                    const person = { name: "Ridwan", age: 22, city: "Mogadishu" };
                    container.innerHTML = `Name: ${person.name}<br>Age: ${person.age}<br>City: ${person.city}`;
                }
            },
            {
                title: 'Object Methods',
                code: `<span class="code-keyword">const</span> calculator = {
    <span class="code-function">add</span>: <span class="code-keyword">function</span>(a, b) {
        <span class="code-keyword">return</span> a + b;
    },
    <span class="code-function">subtract</span>(a, b) {
        <span class="code-keyword">return</span> a - b;
    }
};

<span class="code-function">console.log</span>(calculator.<span class="code-function">add</span>(5, 3));`,
                output: '8',
                demo: function(container) {
                    const calculator = {
                        add: function(a, b) { return a + b; },
                        subtract: function(a, b) { return a - b; }
                    };
                    container.innerHTML = `add(5, 3) = ${calculator.add(5, 3)}<br>subtract(10, 4) = ${calculator.subtract(10, 4)}`;
                }
            },
            {
                title: 'Object Constructor',
                code: `<span class="code-keyword">function</span> <span class="code-function">Student</span>(name, id) {
    <span class="code-keyword">this</span>.name = name;
    <span class="code-keyword">this</span>.id = id;
    <span class="code-keyword">this</span>.<span class="code-function">display</span> = <span class="code-keyword">function</span>() {
        <span class="code-keyword">return</span> <span class="code-string">\`\${this.name} - \${this.id}\`</span>;
    };
}

<span class="code-keyword">const</span> student1 = <span class="code-keyword">new</span> <span class="code-function">Student</span>(<span class="code-string">"Ridwan"</span>, <span class="code-string">"C5240064"</span>);`,
                output: 'Ridwan - C5240064',
                demo: function(container) {
                    function Student(name, id) {
                        this.name = name;
                        this.id = id;
                        this.display = function() { return `${this.name} - ${this.id}`; };
                    }
                    const student1 = new Student("Ridwan", "C5240064");
                    container.innerHTML = student1.display();
                }
            },
            {
                title: 'Object.keys() and Object.values()',
                code: `<span class="code-keyword">const</span> car = {
    brand: <span class="code-string">"Tesla"</span>,
    model: <span class="code-string">"Model S"</span>,
    year: <span class="code-string">2024</span>
};

<span class="code-function">console.log</span>(<span class="code-function">Object.keys</span>(car));
<span class="code-function">console.log</span>(<span class="code-function">Object.values</span>(car));`,
                output: '["brand", "model", "year"]\n["Tesla", "Model S", 2024]',
                demo: function(container) {
                    const car = { brand: "Tesla", model: "Model S", year: 2024 };
                    container.innerHTML = `Keys: ${JSON.stringify(Object.keys(car))}<br>Values: ${JSON.stringify(Object.values(car))}`;
                }
            }
        ]
    },
    8: {
        title: 'Chapter 8 – Document Object Model (DOM)',
        examples: [
            {
                title: 'Selecting Elements by ID',
                code: `<span class="code-comment">// Get element by ID</span>
<span class="code-keyword">const</span> heading = <span class="code-function">document.getElementById</span>(<span class="code-string">"main-title"</span>);
heading.textContent = <span class="code-string">"Hello World!"</span>;`,
                output: 'Element text changed to: Hello World!',
                demo: function(container) {
                    container.innerHTML = '<h3 id="demo-heading" style="color: #ED1C24;">Original Text</h3>';
                    setTimeout(() => {
                        const heading = container.querySelector('#demo-heading');
                        heading.textContent = 'Hello World!';
                    }, 500);
                }
            },
            {
                title: 'Query Selector',
                code: `<span class="code-comment">// Select using CSS selectors</span>
<span class="code-keyword">const</span> buttons = <span class="code-function">document.querySelectorAll</span>(<span class="code-string">".btn"</span>);
buttons.<span class="code-function">forEach</span>(btn => {
    btn.style.backgroundColor = <span class="code-string">"#ED1C24"</span>;
});`,
                output: 'All .btn elements styled',
                demo: function(container) {
                    container.innerHTML = `
                        <button class="demo-btn-item" style="margin: 5px; padding: 10px 20px; background: #333; border: none; color: white; border-radius: 5px;">Button 1</button>
                        <button class="demo-btn-item" style="margin: 5px; padding: 10px 20px; background: #333; border: none; color: white; border-radius: 5px;">Button 2</button>
                        <button class="demo-btn-item" style="margin: 5px; padding: 10px 20px; background: #333; border: none; color: white; border-radius: 5px;">Button 3</button>
                    `;
                    setTimeout(() => {
                        container.querySelectorAll('.demo-btn-item').forEach(btn => {
                            btn.style.backgroundColor = '#ED1C24';
                        });
                    }, 500);
                }
            },
            {
                title: 'Creating and Appending Elements',
                code: `<span class="code-comment">// Create new element</span>
<span class="code-keyword">const</span> newDiv = <span class="code-function">document.createElement</span>(<span class="code-string">"div"</span>);
newDiv.textContent = <span class="code-string">"I'm a new element!"</span>;
newDiv.className = <span class="code-string">"new-box"</span>;
<span class="code-function">document.body.appendChild</span>(newDiv);`,
                output: 'New div element created and added',
                demo: function(container) {
                    container.innerHTML = '<div id="parent-box" style="padding: 15px; background: #1a1a1a; border-radius: 8px;">Parent Container</div>';
                    setTimeout(() => {
                        const newDiv = document.createElement('div');
                        newDiv.textContent = "I'm a new element!";
                        newDiv.style.cssText = 'margin-top: 10px; padding: 15px; background: #ED1C24; border-radius: 8px; color: white;';
                        container.querySelector('#parent-box').appendChild(newDiv);
                    }, 500);
                }
            },
            {
                title: 'Modifying Styles',
                code: `<span class="code-keyword">const</span> box = <span class="code-function">document.getElementById</span>(<span class="code-string">"myBox"</span>);
box.style.backgroundColor = <span class="code-string">"#ED1C24"</span>;
box.style.padding = <span class="code-string">"20px"</span>;
box.style.borderRadius = <span class="code-string">"10px"</span>;`,
                output: 'Element styled dynamically',
                demo: function(container) {
                    container.innerHTML = '<div id="style-demo" style="padding: 20px; background: #333; color: white; border-radius: 8px;">Click Run Demo to style me!</div>';
                    setTimeout(() => {
                        const box = container.querySelector('#style-demo');
                        box.style.backgroundColor = '#ED1C24';
                        box.style.padding = '25px';
                        box.style.borderRadius = '15px';
                        box.style.boxShadow = '0 10px 30px rgba(237, 28, 36, 0.4)';
                        box.textContent = 'Styled with JavaScript!';
                    }, 500);
                }
            }
        ]
    },
    9: {
        title: 'Chapter 9 – JavaScript Events',
        examples: [
            {
                title: 'Click Event',
                code: `<span class="code-keyword">const</span> button = <span class="code-function">document.getElementById</span>(<span class="code-string">"myBtn"</span>);

button.<span class="code-function">addEventListener</span>(<span class="code-string">"click"</span>, <span class="code-keyword">function</span>() {
    <span class="code-function">alert</span>(<span class="code-string">"Button clicked!"</span>);
});`,
                output: 'Alert shown on click',
                demo: function(container) {
                    container.innerHTML = '<button style="padding: 15px 30px; background: #ED1C24; border: none; color: white; border-radius: 8px; cursor: pointer; font-weight: 600;">Click Me!</button>';
                    container.querySelector('button').addEventListener('click', function() {
                        this.textContent = 'Clicked! ✓';
                        this.style.background = '#22c55e';
                    });
                }
            },
            {
                title: 'Mouse Events',
                code: `<span class="code-keyword">const</span> box = <span class="code-function">document.getElementById</span>(<span class="code-string">"hoverBox"</span>);

box.<span class="code-function">addEventListener</span>(<span class="code-string">"mouseenter"</span>, () => {
    box.style.background = <span class="code-string">"#ED1C24"</span>;
});

box.<span class="code-function">addEventListener</span>(<span class="code-string">"mouseleave"</span>, () => {
    box.style.background = <span class="code-string">"#333"</span>;
});`,
                output: 'Color changes on hover',
                demo: function(container) {
                    container.innerHTML = '<div style="padding: 30px; background: #333; color: white; border-radius: 10px; text-align: center; cursor: pointer; transition: all 0.3s;">Hover over me!</div>';
                    const box = container.querySelector('div');
                    box.addEventListener('mouseenter', () => { 
                        box.style.background = '#ED1C24';
                        box.style.transform = 'scale(1.05)';
                    });
                    box.addEventListener('mouseleave', () => { 
                        box.style.background = '#333';
                        box.style.transform = 'scale(1)';
                    });
                }
            },
            {
                title: 'Input Event',
                code: `<span class="code-keyword">const</span> input = <span class="code-function">document.getElementById</span>(<span class="code-string">"myInput"</span>);
<span class="code-keyword">const</span> output = <span class="code-function">document.getElementById</span>(<span class="code-string">"output"</span>);

input.<span class="code-function">addEventListener</span>(<span class="code-string">"input"</span>, <span class="code-keyword">function</span>() {
    output.textContent = <span class="code-string">\`You typed: \${this.value}\`</span>;
});`,
                output: 'Real-time text display',
                demo: function(container) {
                    container.innerHTML = `
                        <input type="text" placeholder="Type something..." style="width: 100%; padding: 15px; background: #1a1a1a; border: 2px solid #ED1C24; border-radius: 8px; color: white; font-size: 16px; outline: none;">
                        <div style="margin-top: 15px; padding: 15px; background: #0a0a0a; border-radius: 8px; color: #98c379;">You typed: </div>
                    `;
                    const input = container.querySelector('input');
                    const output = container.querySelector('div');
                    input.addEventListener('input', function() {
                        output.textContent = `You typed: ${this.value}`;
                    });
                }
            },
            {
                title: 'Form Submit Event',
                code: `<span class="code-keyword">const</span> form = <span class="code-function">document.getElementById</span>(<span class="code-string">"myForm"</span>);

form.<span class="code-function">addEventListener</span>(<span class="code-string">"submit"</span>, <span class="code-keyword">function</span>(e) {
    e.<span class="code-function">preventDefault</span>();
    <span class="code-comment">// Handle form data</span>
    <span class="code-function">console.log</span>(<span class="code-string">"Form submitted!"</span>);
});`,
                output: 'Form submission prevented, handled with JS',
                demo: function(container) {
                    container.innerHTML = `
                        <form style="display: flex; gap: 10px;">
                            <input type="text" placeholder="Enter name" required style="flex: 1; padding: 12px; background: #1a1a1a; border: 2px solid #333; border-radius: 8px; color: white; outline: none;">
                            <button type="submit" style="padding: 12px 25px; background: #ED1C24; border: none; color: white; border-radius: 8px; cursor: pointer; font-weight: 600;">Submit</button>
                        </form>
                        <div style="margin-top: 15px; padding: 15px; background: #0a0a0a; border-radius: 8px; display: none;"></div>
                    `;
                    const form = container.querySelector('form');
                    const result = container.querySelectorAll('div')[0];
                    form.addEventListener('submit', function(e) {
                        e.preventDefault();
                        const input = this.querySelector('input');
                        result.style.display = 'block';
                        result.innerHTML = `<span style="color: #22c55e;">✓ Form submitted!</span> Name: ${input.value}`;
                        input.value = '';
                    });
                }
            }
        ]
    }
};

// ============================================
// NAVIGATION STATE
// ============================================
let currentPage = 'home';
let currentChapter = null;
let sidebarOpen = false;

// ============================================
// RENDER FUNCTIONS
// ============================================

function renderApp() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <button class="menu-toggle" onclick="toggleSidebar()">☰</button>
        <nav class="sidebar" id="sidebar">
            <div class="sidebar-logo">JS Learning</div>
            <div class="sidebar-tagline">Interactive Platform</div>
            <div class="nav-menu">
                <button class="nav-btn ${currentPage === 'home' ? 'active' : ''}" onclick="navigateTo('home')">
                    <span class="nav-icon">🏠</span> Home
                </button>
                <button class="nav-btn ${currentPage === 'services' ? 'active' : ''}" onclick="navigateTo('services')">
                    <span class="nav-icon">📚</span> Services
                </button>
                <button class="nav-btn ${currentPage === 'about' ? 'active' : ''}" onclick="navigateTo('about')">
                    <span class="nav-icon">👤</span> About
                </button>
            </div>
        </nav>
        <main class="main-content page-enter" id="main-content">
            ${renderPage()}
        </main>
    `;
}

function renderPage() {
    if (currentChapter) {
        return renderChapterExamples(currentChapter);
    }
    
    switch (currentPage) {
        case 'home': return renderHomePage();
        case 'services': return renderServicesPage();
        case 'about': return renderAboutPage();
        default: return renderHomePage();
    }
}

function renderHomePage() {
    return `
        <header class="page-header">
            <h1 class="page-title">Welcome to <span>JavaScript</span></h1>
            <p class="page-subtitle">Master JavaScript with interactive examples covering Objects, DOM manipulation, and Events.</p>
        </header>
        
        <section class="cards-grid animate-stagger">
            <article class="chapter-card" onclick="showChapter(7)">
                <span class="card-number">07</span>
                <h2 class="card-title">JavaScript Objects</h2>
                <p class="card-description">Learn how to create and manipulate objects, use constructors, and work with object methods.</p>
                <div class="card-arrow">→</div>
            </article>
            
            <article class="chapter-card" onclick="showChapter(8)">
                <span class="card-number">08</span>
                <h2 class="card-title">Document Object Model</h2>
                <p class="card-description">Master DOM manipulation, element selection, and dynamic content creation.</p>
                <div class="card-arrow">→</div>
            </article>
            
            <article class="chapter-card" onclick="showChapter(9)">
                <span class="card-number">09</span>
                <h2 class="card-title">JavaScript Events</h2>
                <p class="card-description">Handle user interactions with click, hover, input, and form events.</p>
                <div class="card-arrow">→</div>
            </article>
        </section>
    `;
}

function renderServicesPage() {
    return `
        <header class="page-header">
            <h1 class="page-title">Our <span>Services</span></h1>
            <p class="page-subtitle">Explore comprehensive JavaScript tutorials with practical, runnable examples.</p>
        </header>
        
        <section class="chapter-list animate-stagger">
            <article class="chapter-item" onclick="showChapter(7)">
                <h2 class="chapter-item-title">Chapter 7 – JavaScript Objects</h2>
                <span class="chapter-item-arrow">→</span>
            </article>
            
            <article class="chapter-item" onclick="showChapter(8)">
                <h2 class="chapter-item-title">Chapter 8 – Document Object Model (DOM)</h2>
                <span class="chapter-item-arrow">→</span>
            </article>
            
            <article class="chapter-item" onclick="showChapter(9)">
                <h2 class="chapter-item-title">Chapter 9 – JavaScript Events</h2>
                <span class="chapter-item-arrow">→</span>
            </article>
        </section>
        
        <aside class="external-links">
            <h3 class="links-title">Useful Resources</h3>
            <a href="https://slack.com" target="_blank" rel="noopener noreferrer" class="link-btn">
                🌐 Slack
            </a>
            <a href="https://www.figma.com" target="_blank" rel="noopener noreferrer" class="link-btn">
                🌐 Figma
            </a>
        </aside>
    `;
}

function renderAboutPage() {
    return `
        <header class="page-header">
            <h1 class="page-title">About <span>Me</span></h1>
            <p class="page-subtitle">Get to know the creator behind this JavaScript learning platform.</p>
        </header>
        
        <section class="about-container">
            <div class="about-photo-container">
                <img src="/images/profile-photo.jpeg" 
                     alt="Ridwan Mohamud Warsame - Designer, Editor, Photographer, and Storyteller" 
                     class="about-photo">
                <div class="about-photo-decoration"></div>
            </div>
            
            <div class="about-info">
                <h2 class="about-name">Ridwan Mohamud Warsame</h2>
                <p class="about-id">ID: C5240064</p>
                
                <div class="about-roles animate-stagger">
                    <span class="role-tag">Designer</span>
                    <span class="role-tag">Editor</span>
                    <span class="role-tag">Photographer</span>
                    <span class="role-tag">Storyteller</span>
                </div>
                
                <p class="about-description">
                    I am a passionate creator who blends design, technology, and storytelling to craft meaningful digital experiences. 
                    This platform showcases my journey in learning JavaScript while sharing knowledge with others.
                </p>
            </div>
        </section>
    `;
}

function renderChapterExamples(chapterNum) {
    const chapter = chapterExamples[chapterNum];
    
    let examplesHTML = '';
    chapter.examples.forEach((example, index) => {
        examplesHTML += `
            <article class="example-block">
                <h3 class="example-title">${example.title}</h3>
                <div class="code-block">${example.code}</div>
                <div class="output-block">
                    <div class="output-label">Output:</div>
                    ${example.output}
                </div>
                <button class="demo-btn" onclick="runDemo(${chapterNum}, ${index})">▶ Run Demo</button>
                <div class="demo-output" id="demo-output-${chapterNum}-${index}"></div>
            </article>
        `;
    });
    
    return `
        <section class="examples-container">
            <header class="examples-header">
                <h2 class="examples-title">${chapter.title}</h2>
                <button class="back-btn" onclick="goBack()">← Back</button>
            </header>
            ${examplesHTML}
        </section>
    `;
}

// ============================================
// NAVIGATION FUNCTIONS
// ============================================

function animatePageTransition(callback) {
    const mainContent = document.getElementById('main-content');
    if (mainContent) {
        mainContent.classList.remove('page-enter');
        mainContent.classList.add('page-exit');
        
        setTimeout(() => {
            callback();
            const newMainContent = document.getElementById('main-content');
            if (newMainContent) {
                newMainContent.classList.remove('page-exit');
                newMainContent.classList.add('page-enter');
            }
        }, 250);
    } else {
        callback();
    }
}

function navigateTo(page) {
    if (currentPage === page && !currentChapter) return;
    
    animatePageTransition(() => {
        currentPage = page;
        currentChapter = null;
        renderApp();
    });
    closeSidebar();
}

function showChapter(chapterNum) {
    animatePageTransition(() => {
        currentChapter = chapterNum;
        renderApp();
    });
    closeSidebar();
}

function goBack() {
    animatePageTransition(() => {
        currentChapter = null;
        renderApp();
    });
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebarOpen = !sidebarOpen;
    sidebar.classList.toggle('active', sidebarOpen);
}

function closeSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
        sidebar.classList.remove('active');
        sidebarOpen = false;
    }
}

function runDemo(chapterNum, exampleIndex) {
    const container = document.getElementById(`demo-output-${chapterNum}-${exampleIndex}`);
    container.innerHTML = '';
    chapterExamples[chapterNum].examples[exampleIndex].demo(container);
}

// ============================================
// INITIALIZE APPLICATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    injectStyles();
    renderApp();
});

// Make functions globally available
window.navigateTo = navigateTo;
window.showChapter = showChapter;
window.goBack = goBack;
window.toggleSidebar = toggleSidebar;
window.runDemo = runDemo;
