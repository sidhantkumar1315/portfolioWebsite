const appConfigs = {
    finder: {
        name: 'Finder',
        title: 'Finder',
        content: `
            <h2>Welcome to My Portfolio</h2>
            <p>Navigate through different applications using the dock below to explore my work and experience.</p>
            <div style="margin-top: 30px;">
                <h3>Quick Overview:</h3>
                <ul>
                    <li><strong>Now:</strong> Software Development Intern at Quest Software (Sep 2026 – Apr 2027)</li>
                    <li><strong>Status:</strong> Open to new-grad software roles after graduating in August 2027</li>
                    <li><strong>Education:</strong> Bachelor of Computer Science (Co-op) at Dalhousie University</li>
                    <li><strong>CGPA:</strong> 4.13/4.3</li>
                    <li><strong>Location:</strong> Halifax, NS</li>
                </ul>
            </div>
        `
    },
    about: {
        name: 'About Me',
        title: 'About - Sidhant Kumar',
        content: `
            <h2>About Me</h2>
            <p>I'm a Computer Science (Co-op) student at Dalhousie University with a 4.13/4.3 CGPA, graduating in August 2027.
            Right now I'm a Software Development Intern at Quest Software, working on a production product that backs up and
            restores Microsoft Entra ID. Outside work, I build AI-powered web apps, VS Code extensions, and full-stack platforms.
            I'm most interested in backend development, AI, API integrations, and cloud, and I'm open to new-grad roles after I graduate.</p>
            
            <h3>Professional Experience</h3>
            <p><strong>Software Development Intern (Remote)</strong> at Quest Software — Identity Recovery for Microsoft Entra ID (Sep 2026 – Apr 2027)</p>
            <ul>
                <li>Closed about 40 work items and merged 30+ pull requests in C# and Python microservices on Kubernetes, including bug fixes, features and UI changes, for a production product that backs up and restores Microsoft Entra ID</li>
                <li>Fixed restore bugs involving service principals, Conditional Access policies and Intune devices, finding root causes with Freelens, pytest, Microsoft Graph Explorer and GitHub Copilot</li>
                <li>Building a feature that records the initiating user's email in the event log, so customers can trace who started each event</li>
                <li>Take work items from Azure Boards through the full SDLC: code with GitHub Copilot, open pull requests on GitHub, test on my own stage environment, then deploy to the shared environment for QA review against acceptance criteria</li>
                <li>Improved the developer onboarding guide with step-by-step setup for AWS Parameter Store and access tokens</li>
                <li>Work in an Agile Scrum team with daily scrum, sprint planning and sprint demos</li>
            </ul>
            <p><strong>Software Developer – AI Trainer (Remote)</strong> at DataAnnotation (Nov 2024 – Mar 2025)</p>
            <ul>
                <li>Reviewed AI-generated code responses to user prompts in Python, JavaScript, and other languages, judging correctness and logic</li>
                <li>Provided corrected code or rubric-based written feedback on flawed outputs to refine the model's future behavior</li>
            </ul>

            <h3>Technical Skills</h3>
            <p><strong>Languages:</strong> C#, Python, Java, JavaScript, TypeScript, C, C++, SQL, HTML, CSS</p>
            <p><strong>Frameworks & Libraries:</strong> React, Node.js, Express, FastAPI, Flask, NumPy, pandas, pytest, Tailwind CSS, Vite</p>
            <p><strong>Cloud & DevOps:</strong> Kubernetes, Docker, Azure DevOps (Boards, Pipelines), GitHub Actions, AWS (EC2, S3, Lambda, DynamoDB)</p>
            <p><strong>Databases:</strong> Microsoft SQL Server, PostgreSQL, MySQL, MongoDB, SQLite, Oracle</p>
            <p><strong>Tools & Platforms:</strong> Git, GitHub, GitHub Copilot, Visual Studio, VS Code, Postman, Linux, Microsoft Entra ID, Microsoft Graph API, Vercel, Render</p>
            <p><strong>Practices:</strong> Agile, Scrum, CI/CD, REST APIs, Unit Testing, Object-Oriented Programming, Data Structures and Algorithms</p>
            <p><strong>Machine Learning:</strong> Linear Regression, Gradient Descent, Feature Engineering, Data Preprocessing, Model Evaluation</p>
            
            <h3>Certifications</h3>
            <ul>
                <li>Machine Learning Specialization by Andrew Ng (Stanford University via Coursera) 
                    <a href="assets/SupervisedML_Course1.pdf" target="_blank" style="margin-left: 10px; color: #4A90E2; text-decoration: none;">
                        📄 View Certificate
                    </a>
                </li>
                <li>Programming Foundations: Secure Coding (LinkedIn Learning)</li>
            </ul>
            
            <h3>Awards</h3>
            <ul>
                <li>Dalhousie University Global Entrance Scholarship</li>
                <li>Sexton Scholar</li>
            </ul>
            
            <h3>Extra Curricular</h3>
            <div style="margin-top: 20px;">
                <h4>RBC HubHacks 2026</h4>
                <p><strong>Halifax, NS</strong> | Nov 2026</p>
                <ul>
                    <li>Built seaSEArch with a team of 5: an offline tool that helps Coastal Action, a Nova Scotia environmental non-profit, find, identify and count fish in underwater survey videos</li>
                </ul>
            </div>
            <div style="margin-top: 20px;">
                <h4>Dalhousie Programming Contest</h4>
                <p><strong>Dalhousie University, Halifax, NS</strong> | Nov 2025</p>
                <ul>
                    <li>Competed in a 2-hour, 5-question algorithmic contest with no internet or AI tools</li>
                </ul>
            </div>
            <div style="margin-top: 20px;">
                <h4>NASA Space Apps Challenge</h4>
                <p><strong>Dalhousie University, Halifax, NS</strong> | Oct 2024</p>
                <ul>
                    <li>Collaborated with a diverse team of 5 to propose innovative solutions for real-world challenges posed by NASA</li>
                    <li>Participated in brainstorming sessions to align technical ideas with project goals</li>
                    <li>Developed Python game prototype using Pygame under a 24-hour deadline</li>
                </ul>
            </div>
            
            <div style="text-align: center; margin-top: 30px; padding: 20px; background: rgba(74, 144, 226, 0.1); border-radius: 12px;">
                <h3 style="margin-bottom: 15px; color: #4A90E2;">📄 Download Resume</h3>
                <p style="margin-bottom: 20px; color: #666;">Get a copy of my resume in your preferred format</p>
                <div style="display: flex; gap: 15px; justify-content: center; flex-wrap: wrap;">
                    <button onclick="downloadResume('txt')" style="background: #4A90E2; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer; font-weight: 500; transition: background 0.3s ease;">
                        📝 Download TXT
                    </button>
                    <button onclick="downloadResume('pdf')" style="background: #DC3545; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer; font-weight: 500; transition: background 0.3s ease;">
                        📄 Download PDF
                    </button>
                    <button onclick="printResume()" style="background: #28A745; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer; font-weight: 500; transition: background 0.3s ease;">
                        🖨️ Print Resume
                    </button>
                </div>
                <p style="font-size: 0.9em; color: #888; margin-top: 15px;">
                    📧 Contact: sd247182@dal.ca | 📱 Phone: (902) 943-6901
                </p>
            </div>
        `
    },
    projects: {
        name: 'Projects',
        title: 'My Projects',
        content: `
            <h2>Featured Projects</h2>
            <div class="projects-container">
                <div class="project-grid">
                    <div class="project-card">
                        <div class="project-header">
                            <h3>seaSEArch — Offline Fish Survey Video Analysis (RBC HubHacks 2026)</h3>
                            <div class="tech-badges">
                                <span class="tech-badge python">Python</span>
                                <span class="tech-badge streamlit">Streamlit</span>
                                <span class="tech-badge opencv">OpenCV</span>
                                <span class="tech-badge yolo">YOLO</span>
                                <span class="tech-badge ai">BioCLIP 2</span>
                                <span class="tech-badge sqlite">SQLite</span>
                            </div>
                        </div>
                        <p>Co-built with a team of 5 at RBC HubHacks 2026: an offline tool that helps Coastal Action, a Nova Scotia environmental non-profit, find, identify and count fish in underwater survey videos on their own laptop, with no cloud AI.</p>
                        <p>Cut a 36-minute 4K survey video to 27 moments (about 2.6 minutes) to review, skipping about 93% of the footage, using OpenCV motion detection.</p>
                        <p>Added optional local AI suggestions (YOLO, BioCLIP 2) that a person confirms, backed by 86 automated tests.</p>
                        <div class="project-links">
                            <a href="https://github.com/AbeedMulla/seaSEArch" target="_blank"><i class="fab fa-github"></i> GitHub</a>
                        </div>
                        <p class="project-duration">Nov 2026</p>
                    </div>

                    <div class="project-card" data-project="peersync">
                        <div class="project-header">
                            <h3>PeerSync — Real-Time Collaborative Coding VS Code Extension</h3>
                            <div class="tech-badges">
                                <span class="tech-badge typescript">TypeScript</span>
                                <span class="tech-badge nodejs">Node.js</span>
                                <span class="tech-badge yjs">Yjs CRDT</span>
                                <span class="tech-badge socketio">Socket.io</span>
                                <span class="tech-badge webrtc">WebRTC</span>
                                <span class="tech-badge simplepeer">SimplePeer</span>
                            </div>
                        </div>
                        <p>Built and shipped a full-stack VS Code extension to the Marketplace (70+ installs) with real-time collaborative coding, live cursors, text chat, and P2P audio/video calling.</p>
                        <p>Implemented conflict-free multi-user editing via Yjs CRDT broadcasting delta updates over Socket.io, plus WebRTC P2P audio/video with canvas-based Picture-in-Picture compositing.</p>
                        <p>Designed a Node.js signaling server on Render handling room management, SDP/ICE relay, workspace snapshot sync, and multi-language code execution with live output streaming.</p>
                        <div class="project-links">
                            <a href="https://marketplace.visualstudio.com/items?itemName=peersync.peersync" target="_blank"><i class="fas fa-store"></i> Marketplace</a>
                            <a href="https://github.com/DalCreators/peerFull" target="_blank"><i class="fab fa-github"></i> GitHub</a>
                        </div>
                        <p class="project-duration">Feb 2026 - May 2026</p>
                    </div>

                    <div class="project-card" data-project="voicetosql">
                        <div class="project-header">
                            <h3>VoiceToSQL — Natural Language & Voice Query AI Web App</h3>
                            <div class="tech-badges">
                                <span class="tech-badge react">React</span>
                                <span class="tech-badge vite">Vite</span>
                                <span class="tech-badge fastapi">FastAPI</span>
                                <span class="tech-badge python">Python</span>
                                <span class="tech-badge groq">Groq (GPT-OSS 120B)</span>
                                <span class="tech-badge sqlite">SQLite</span>
                            </div>
                        </div>
                        <p>Built a full-stack AI web app that converts natural-language and voice queries into SQL using the GPT-OSS 120B LLM on Groq, with safe SELECT-only execution against SQLite.</p>
                        <p>Implemented browser voice input via the Web Speech API and auto-generated bar/line visualizations with Recharts based on data shape (time-series vs categorical).</p>
                        <p>Supported custom .db/.sqlite/.csv uploads, 6-query conversation history for context-aware SQL, and AI-generated plain-English result summaries.</p>
                        <div class="project-links">
                            <a href="https://github.com/sidhantkumar1315/VoicetoSQL" target="_blank"><i class="fab fa-github"></i> GitHub</a>
                            <a href="https://voiceto-sql.vercel.app/" target="_blank"><i class="fas fa-external-link-alt"></i> Live Link</a>
                        </div>
                        <p class="project-duration">Oct 2025 - Present</p>
                    </div>

                    <div class="project-card" data-project="houseprice">
                        <div class="project-header">
                            <h3>House Price Predictor — ML Web Application</h3>
                            <div class="tech-badges">
                                <span class="tech-badge python">Python</span>
                                <span class="tech-badge flask">Flask</span>
                                <span class="tech-badge numpy">NumPy</span>
                                <span class="tech-badge pandas">Pandas</span>
                                <span class="tech-badge plotly">Plotly</span>
                            </div>
                        </div>
                        <p>Built linear regression model from scratch using gradient descent optimization (Andrew Ng's algorithms).</p>
                        <p>Model achieved 72.8% R² accuracy predicting house prices on 1,460-sample Ames Housing dataset.</p>
                        <p>Deployed full-stack web application with real-time predictions and interactive performance visualizations.</p>
                        <div class="project-links">
                            <a href="https://github.com/sidhantkumar1315/HousePricePredictionModel" target="_blank"><i class="fab fa-github"></i> GitHub</a>
                            <a href="https://house-price-prediction-model-zeta.vercel.app/" target="_blank"><i class="fas fa-external-link-alt"></i> Live Link</a>
                        </div>
                        <p class="project-duration">Aug 2025 - Sept 2025</p>
                    </div>
                    
                    <div class="project-card" data-project="peer">
                        <div class="project-header">
                            <h3>Peer — Collaborative Coding & Communication Platform</h3>
                            <div class="tech-badges">
                                <span class="tech-badge react">React</span>
                                <span class="tech-badge nodejs">Node.js</span>
                                <span class="tech-badge webrtc">WebRTC</span>
                                <span class="tech-badge websockets">WebSockets</span>
                            </div>
                        </div>
                        <p>Developed a real-time collaborative IDE with integrated chat/video, enabling teams to code together seamlessly.</p>
                        <p>Optimized WebSocket sync to support 10+ concurrent users with minimal latency, ensuring a smooth remote teamwork experience.</p>
                        <div class="project-links">
                            <a href="https://github.com/DalCreators/Peer" target="_blank"><i class="fab fa-github"></i> GitHub</a>
                            <a href="https://peer-kohl.vercel.app/" target="_blank"><i class="fas fa-external-link-alt"></i> Live Link</a>
                        </div>
                        <p class="project-duration">Apr 2025 - Jul 2025</p>
                    </div>
                    
                    <div class="project-card" data-project="groki">
                        <div class="project-header">
                            <h3>Groki — AI Voice-Controlled Inventory Manager</h3>
                            <div class="tech-badges">
                                <span class="tech-badge react">React</span>
                                <span class="tech-badge nodejs">Node.js</span>
                                <span class="tech-badge ai">Gemini AI</span>
                                <span class="tech-badge supabase">Supabase</span>
                            </div>
                        </div>
                        <p>Built a voice-activated inventory system with wake-word detection for true hands-free usage.</p>
                        <p>Integrated Gemini AI to suggest recipes from pantry contents, improving meal planning efficiency for end-users.</p>
                        <p>Secured user authentication and storage with Supabase, ensuring reliability and data protection.</p>
                        <div class="project-links">
                            <a href="https://github.com/sidhantkumar1315/Groki" target="_blank"><i class="fab fa-github"></i> GitHub</a>
                            <a href="https://groki-app-final.vercel.app/" target="_blank"><i class="fas fa-external-link-alt"></i> Live Link</a>
                        </div>
                        <p class="project-duration">Jan 2025 - Aug 2025</p>
                    </div>
                    
                    <div class="project-card" data-project="gitofy">
                        <div class="project-header">
                            <h3>Gitofy — GitHub/GitLab Companion (Android)</h3>
                            <div class="tech-badges">
                                <span class="tech-badge java">Java</span>
                                <span class="tech-badge android">Android</span>
                                <span class="tech-badge api">GitHub API</span>
                            </div>
                        </div>
                        <p>Created a mobile app for on-the-go repository management, giving developers quick access to project insights.</p>
                        <p>Implemented OAuth login + push notifications to keep users updated on tracked branches.</p>
                        <p>Added contributor statistics and repo filtering, improving productivity for teams managing multiple projects.</p>
                        <div class="project-links">
                            <a href="https://github.com/sidhantkumar1315/Gitofy" target="_blank"><i class="fab fa-github"></i> GitHub</a>
                            <a href="https://drive.google.com/file/d/1Z9PGn96acCaL19fEXS1KEwCFMA5IpiB1/view?usp=sharing" target="_blank"><i class="fas fa-download"></i> Download APK</a>
                        </div>
                        <p class="project-duration">Jan 2025 - Aug 2025</p>
                    </div>
                    
                    <div class="project-card" data-project="pokedex">
                        <div class="project-header">
                            <h3>Pokedex Web App</h3>
                            <div class="tech-badges">
                                <span class="tech-badge javascript">JavaScript</span>
                                <span class="tech-badge bootstrap">Bootstrap</span>
                                <span class="tech-badge api">REST API</span>
                            </div>
                        </div>
                        <p>Engineered a responsive web application with real-time Pokémon data fetching and advanced filtering algorithms.</p>
                        <p>Optimized API calls for 3x faster load times and implemented comprehensive error handling for seamless user experience.</p>
                        <div class="project-links">
                            <a href="https://github.com/sidhantkumar1315/Pokedex" target="_blank"><i class="fab fa-github"></i> GitHub</a>
                            <a href="https://sidhantkumar1315.github.io/Pokedex/" target="_blank"><i class="fas fa-external-link-alt"></i> Live Link</a>
                        </div>
                        <p class="project-duration">Jan 2025 - Mar 2025</p>
                    </div>
                    
                    <div class="project-card" data-project="email">
                        <div class="project-header">
                            <h3>Email it! - Web Email System</h3>
                            <div class="tech-badges">
                                <span class="tech-badge php">PHP</span>
                                <span class="tech-badge html">HTML</span>
                                <span class="tech-badge css">CSS</span>
                                <span class="tech-badge mysql">MySQL</span>
                            </div>
                        </div>
                        <p>Developed a secure full-stack email system with advanced authentication, SQL injection protection, and intuitive message management.</p>
                        <p>Implemented custom SMTP integration and comprehensive input validation for enterprise-level security.</p>
                        <div class="project-links">
                            <a href="https://github.com/sidhantkumar1315/Email_It" target="_blank"><i class="fab fa-github"></i> GitHub</a>
                        </div>
                        <p class="project-duration">Feb 2025 - April 2025</p>
                    </div>
                    
                    <div class="project-card" data-project="compiler">
                        <div class="project-header">
                            <h3>Compiler Development Project</h3>
                            <div class="tech-badges">
                                <span class="tech-badge python">Python</span>
                                <span class="tech-badge regex">RegEx</span>
                            </div>
                        </div>
                        <p>Designed and implemented a custom lexical analyzer and grammar-based parser in Python.</p>
                        <p>Incorporated semantic checks to improve reliability, strengthening understanding of compiler design and language processing.</p>
                        <div class="project-links">
                            <a href="https://github.com/sidhantkumar1315/Compiler" target="_blank"><i class="fab fa-github"></i> GitHub</a>
                        </div>
                        <p class="project-duration">Sept 2024 - Dec 2024</p>
                    </div>
                    
                </div>
                
            </div>
            
            <!-- Project Preview Popup will be inserted into app-content -->
        `
    },
    contact: {
        name: 'Contact',
        title: 'Contact Me',
        content: `
            <div class="contact-container">
                <div class="contact-hero-left">
                    <h1>LET'S WORK TOGETHER</h1>
                    <p>Have something in mind? Want to collaborate on a project? Send me a message using the form below</p>
                    
                    <form class="contact-form" id="contactForm">
                        <div class="form-group">
                            <input type="text" id="name" name="name" placeholder="Name" required>
                        </div>
                        <div class="form-group">
                            <input type="email" id="email" name="email" placeholder="Email" required>
                        </div>
                        <div class="form-group">
                            <textarea id="message" name="message" placeholder="Message" rows="3" required></textarea>
                        </div>
                        <button type="submit" class="send-button">Send</button>
                    </form>
                </div>
                
                <div class="contact-form-section">
                    <div class="contact-alternative">
                        <p>Prefer direct email? <a href="mailto:ksidhant193@gmail.com">click here to email me directly</a></p>
                        <p class="or-text">OR</p>
                        <p>Connect with me on my Socials</p>
                        <div class="social-icons">
                            <a href="https://www.linkedin.com/in/sidhant-kumar-90ba65290/" target="_blank" class="social-icon">
                                <i class="fab fa-linkedin"></i>
                            </a>
                            <a href="https://github.com/sidhantkumar1315" target="_blank" class="social-icon">
                                <i class="fab fa-github"></i>
                            </a>
                        </div>
                    </div>
                    
                    <div class="availability-info">
                        <h3>Quick Info</h3>
                        <p>📍 Halifax, Nova Scotia, Canada</p>
                        <p>🚀 Open to new-grad roles after graduating in August 2027</p>
                        <p>💼 Backend development, AI, APIs and cloud</p>
                    </div>
                </div>
            </div>
        `
    },
    pokedex: {
        name: 'Pokedex',
        title: 'Pokédex',
        content: `
            <div class="pokedex-container">
                <iframe src="https://sidhantkumar1315.github.io/Pokedex/" 
                        frameborder="0" 
                        allowfullscreen></iframe>
            </div>
        `
    },
    'tic-tac-toe': {
        name: 'Tic Tac Toe',
        title: 'Tic Tac Toe Game',
        content: `
            <div class="tic-tac-toe-container">
                <h2>Tic Tac Toe</h2>
                <div class="game-mode-selection">
                    <label>Game Mode:</label>
                    <select id="game-mode" class="mode-select">
                        <option value="pvp">Player vs Player</option>
                        <option value="ai-easy">Player vs AI (Easy)</option>
                        <option value="ai-hard">Player vs AI (Hard)</option>
                    </select>
                </div>
                <div class="game-info">
                    <div id="current-player">Current Player: <span id="player-indicator">X</span></div>
                    <div id="game-status"></div>
                </div>
                <div class="game-play-area">
                    <div class="game-board" id="game-board">
                        <div class="cell" data-cell-index="0"></div>
                        <div class="cell" data-cell-index="1"></div>
                        <div class="cell" data-cell-index="2"></div>
                        <div class="cell" data-cell-index="3"></div>
                        <div class="cell" data-cell-index="4"></div>
                        <div class="cell" data-cell-index="5"></div>
                        <div class="cell" data-cell-index="6"></div>
                        <div class="cell" data-cell-index="7"></div>
                        <div class="cell" data-cell-index="8"></div>
                    </div>
                    <div class="game-sidebar">
                        <div class="score-board">
                            <h3>Score</h3>
                            <div class="score">
                                <div class="score-item">
                                    <span id="x-label">X: <span id="x-wins">0</span></span>
                                </div>
                                <div class="score-item">
                                    <span id="o-label">O: <span id="o-wins">0</span></span>
                                </div>
                                <div class="score-item">
                                    <span>Draws: <span id="draws">0</span></span>
                                </div>
                            </div>
                        </div>
                        <div class="game-controls">
                            <button id="restart-game" class="restart-btn">New Game</button>
                        </div>
                    </div>
                </div>
            </div>
        `
    },
    'ai-chat': {
        name: 'AI Chat',
        title: 'Chat with AI about Sidhant',
        content: `
            <div class="ai-chat-container">
                <div class="chat-header">
                    <div class="ai-avatar">🤖</div>
                    <div class="chat-info">
                        <h3>AI Assistant</h3>
                        <p class="chat-subtitle">Powered by Groq — ask me anything about Sidhant's background, skills, and projects!</p>
                    </div>
                    <div class="api-status" id="api-status">
                        <span class="status-indicator online" id="status-indicator">●</span>
                        <span class="status-text">Connected</span>
                    </div>
                </div>
                
                <div class="chat-messages" id="chat-messages">
                    <div class="message ai-message">
                        <div class="message-avatar">🤖</div>
                        <div class="message-content">
                            <div class="message-text">
                                Hi! I'm here to help you learn about Sidhant Kumar. I can answer questions about his:
                                <ul>
                                    <li>📚 Education at Dalhousie University (4.13/4.3 CGPA)</li>
                                    <li>💼 Software Development Internship at Quest Software & AI Trainer role at DataAnnotation</li>
                                    <li>🚀 Projects like seaSEArch, PeerSync, VoiceToSQL, Groki, and more</li>
                                    <li>⚡ Technical skills in C#, Python, TypeScript, React, FastAPI, Kubernetes, and more</li>
                                    <li>🎯 Career goals and achievements</li>
                                </ul>
                                Ask me anything!
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="chat-input-container">
                    <div class="chat-input-wrapper">
                        <input type="text" 
                               id="chat-input" 
                               class="chat-input" 
                               placeholder="Ask about Sidhant's experience, projects, or skills...">
                        <button id="send-button" class="send-button">
                            <i class="fa-solid fa-paper-plane"></i>
                        </button>
                    </div>
                </div>
            </div>
        `
    }
};

//roles 
const roles = [
    "Computer Science Student",
    "Software Development Intern",
    "Full Stack Developer",
    "Problem Solver",
    "Lifelong Learner",
    "AI Enthusiast"
];

let currentRoleIndex = 0;
const roleWrapper = document.querySelector('.role-wrapper');
const currentRole = document.querySelector('.current-role');

function changeRole() {
    // Fade out current role
    roleWrapper.classList.add('fade-out');
    
    setTimeout(() => {
        // Get next role
        currentRoleIndex = (currentRoleIndex + 1) % roles.length;
        const nextRole = roles[currentRoleIndex];
        
        // Update text
        currentRole.textContent = nextRole;
        
        // Remove fade-out, add fade-in
        roleWrapper.classList.remove('fade-out');
        roleWrapper.classList.add('fade-in');

        setTimeout(() => {
            roleWrapper.classList.remove('fade-in');
        }, 500);
    }, 500);
}


function updateTime() {
    const timeElement = document.getElementById('current-time');
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    timeElement.textContent = `${displayHours}:${minutes} ${ampm}`;
}

// Open fullscreen app
function openApp(appName) {
    const app = appConfigs[appName];
    if (!app) return;
    
    // Update menu bar app name
    document.getElementById('current-app').textContent = app.name;
    
    // Update app title and content
    document.getElementById('app-title').textContent = app.title;
    document.getElementById('app-content').innerHTML = app.content;
    
    // Hide hero intro and show app
    document.getElementById('hero-intro').classList.add('hidden');
    document.getElementById('fullscreen-app').classList.add('active');
    if (appName === 'pokedex') {
        document.getElementById('app-content').classList.add('no-padding');
    } else {
        document.getElementById('app-content').classList.remove('no-padding');
    }
}

// Close fullscreen app
function closeApp() {
    // Reset to Finder
    document.getElementById('current-app').textContent = 'Finder';
    
    // Show hero intro and hide app
    document.getElementById('hero-intro').classList.remove('hidden');
    document.getElementById('fullscreen-app').classList.remove('active');
}


// Initialize
document.addEventListener('DOMContentLoaded', () => {
    
    // Start role changing after a short delay
    setTimeout(() => {
        changeRole();
        // Continue changing roles every 3.5 seconds
        setInterval(changeRole, 3500);
    }, 1500);
    
    // Update time
    updateTime();
    setInterval(updateTime, 1000);
    
    // Initialize contact form
    initContactForm();
    
    // Dock items click handlers
    const dockItems = document.querySelectorAll('.dock-item');
    dockItems.forEach(item => {
        item.addEventListener('click', () => {
            const appName = item.getAttribute('data-app');
            openApp(appName);
        });
    });
    
    // Traffic lights handlers with null checks
    const closeBtn = document.getElementById('close-btn');
    const minimizeBtn = document.getElementById('minimize-btn');
    const maximizeBtn = document.getElementById('maximize-btn');
    
    if (closeBtn) closeBtn.addEventListener('click', closeApp);
    if (minimizeBtn) minimizeBtn.addEventListener('click', () => {
        closeApp();
    });
    if (maximizeBtn) maximizeBtn.addEventListener('click', () => {
        console.log('Already in fullscreen');
    });
    
    // Click on Apple logo to go back to Finder with null check
    const appleLogo = document.querySelector('.apple-logo');
    if (appleLogo) {
        appleLogo.addEventListener('click', () => {
            if (document.getElementById('fullscreen-app').classList.contains('active')) {
                closeApp();
            }
        });
    }
    
    // Menu items functionality
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            console.log(`Clicked: ${item.textContent}`);
        });
    });
});

// Dark Mode Toggle
const darkModeToggle = document.getElementById('dark-mode-toggle');
const body = document.body;

// Check for saved dark mode preference
const isDarkMode = localStorage.getItem('darkMode') === 'true';
if (isDarkMode) {
    body.classList.add('dark-mode');
    createDynamicStars();
}

function createDynamicStars() {
    const desktop = document.querySelector('.desktop');
    
    // Removing existing star field if any
    const existingStarField = desktop.querySelector('.star-field');
    if (existingStarField) existingStarField.remove();
    
    if (!body.classList.contains('dark-mode')) return;
    
    const starField = document.createElement('div');
    starField.className = 'star-field';

    //creating stars
    for (let i = 0; i < 150; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        // Random position
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        
        const size = Math.random() * 2 + 0.5;
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        
        // Random animation delay
        star.style.animationDelay = Math.random() * 3 + 's';
        
        // Random opacity
        star.style.opacity = Math.random() * 0.8 + 0.2;
        
        starField.appendChild(star);
    }
    
    desktop.appendChild(starField);
}


// dark mode toggle
darkModeToggle.addEventListener('click', () => {
    // Add switching class for smooth icon transition
    darkModeToggle.classList.add('switching');
    
    // Toggle dark mode
    const isDarkMode = body.classList.toggle('dark-mode');
    
    // Handle stars
    if (isDarkMode) {
        createDynamicStars();
    } else {
        const starField = document.querySelector('.star-field');
        if (starField) starField.remove();
    }
    
    // Save preference
    localStorage.setItem('darkMode', isDarkMode);
    
    // Remove switching class after icon animation completes
    setTimeout(() => {
        darkModeToggle.classList.remove('switching');
    }, 600);
});

// Clean initialization - no animation controls needed

// Tic Tac Toe Game Logic
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = false;
let scores = { X: 0, O: 0, draws: 0 };
let gameMode = 'pvp'; // 'pvp', 'ai-easy', 'ai-hard'
let isAIThinking = false;

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function handleCellClick(clickedCellEvent) {
    const clickedCell = clickedCellEvent.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-cell-index'));

    if (gameBoard[clickedCellIndex] !== '' || !gameActive || isAIThinking) {
        return;
    }

    handleCellPlayed(clickedCell, clickedCellIndex);
    const gameEnded = handleResultValidation();
    
    // If it's AI mode and game is still active, let AI make a move
    if (!gameEnded && gameMode !== 'pvp' && currentPlayer === 'O' && gameActive) {
        isAIThinking = true;
        const gameStatus = document.getElementById('game-status');
        if (gameStatus) gameStatus.textContent = 'AI is thinking...';
        
        setTimeout(() => {
            makeAIMove();
            isAIThinking = false;
        }, 500); // Small delay to show AI "thinking"
    }
}

function handleCellPlayed(clickedCell, clickedCellIndex) {
    gameBoard[clickedCellIndex] = currentPlayer;
    clickedCell.textContent = currentPlayer;
    clickedCell.classList.add('played');
}

function handlePlayerChange() {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    updatePlayerLabels();
}

function handleResultValidation() {
    let roundWon = false;
    for (let i = 0; i <= 7; i++) {
        const winCondition = winningConditions[i];
        let a = gameBoard[winCondition[0]];
        let b = gameBoard[winCondition[1]];
        let c = gameBoard[winCondition[2]];
        if (a === '' || b === '' || c === '') {
            continue;
        }
        if (a === b && b === c) {
            roundWon = true;
            break;
        }
    }

    const gameStatus = document.getElementById('game-status');
    if (roundWon) {
        let winMessage;
        if (gameMode === 'pvp') {
            winMessage = `Player ${currentPlayer} has won!`;
        } else {
            winMessage = currentPlayer === 'X' ? 'You won! 🎉' : 'AI won! 🤖';
        }
        gameStatus.textContent = winMessage;
        gameActive = false;
        scores[currentPlayer]++;
        updateScoreBoard();
        highlightWinningCells();
        return true;
    }

    let roundDraw = !gameBoard.includes('');
    if (roundDraw) {
        gameStatus.textContent = 'Game ended in a draw!';
        gameActive = false;
        scores.draws++;
        updateScoreBoard();
        return true;
    }

    handlePlayerChange();
    return false;
}

function highlightWinningCells() {
    for (let i = 0; i <= 7; i++) {
        const winCondition = winningConditions[i];
        let a = gameBoard[winCondition[0]];
        let b = gameBoard[winCondition[1]];
        let c = gameBoard[winCondition[2]];
        if (a === b && b === c && a !== '') {
            document.querySelector(`[data-cell-index="${winCondition[0]}"]`).classList.add('winning-cell');
            document.querySelector(`[data-cell-index="${winCondition[1]}"]`).classList.add('winning-cell');
            document.querySelector(`[data-cell-index="${winCondition[2]}"]`).classList.add('winning-cell');
            break;
        }
    }
}

function updateScoreBoard() {
    const xWins = document.getElementById('x-wins');
    const oWins = document.getElementById('o-wins');
    const draws = document.getElementById('draws');
    
    if (xWins) xWins.textContent = scores.X;
    if (oWins) oWins.textContent = scores.O;
    if (draws) draws.textContent = scores.draws;
}

function handleRestartGame() {
    gameActive = true;
    currentPlayer = 'X';
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    isAIThinking = false;
    const gameStatus = document.getElementById('game-status');
    const playerIndicator = document.getElementById('player-indicator');
    
    if (gameStatus) gameStatus.textContent = '';
    if (playerIndicator) playerIndicator.textContent = currentPlayer;
    
    const cells = document.querySelectorAll('.cell');
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('played', 'winning-cell');
    });
}

// AI Logic using Minimax Algorithm
function minimax(board, depth, isMaximizing, alpha = -Infinity, beta = Infinity) {
    const winner = checkWinner(board);
    
    if (winner === 'O') return 10 - depth; // AI wins
    if (winner === 'X') return depth - 10; // Human wins  
    if (winner === 'draw') return 0; // Draw
    
    if (isMaximizing) {
        let maxEval = -Infinity;
        for (let i = 0; i < 9; i++) {
            if (board[i] === '') {
                board[i] = 'O';
                const eval = minimax(board, depth + 1, false, alpha, beta);
                board[i] = '';
                maxEval = Math.max(maxEval, eval);
                alpha = Math.max(alpha, eval);
                if (beta <= alpha) break; // Alpha-beta pruning
            }
        }
        return maxEval;
    } else {
        let minEval = Infinity;
        for (let i = 0; i < 9; i++) {
            if (board[i] === '') {
                board[i] = 'X';
                const eval = minimax(board, depth + 1, true, alpha, beta);
                board[i] = '';
                minEval = Math.min(minEval, eval);
                beta = Math.min(beta, eval);
                if (beta <= alpha) break; // Alpha-beta pruning
            }
        }
        return minEval;
    }
}

function checkWinner(board) {
    // Check for winner
    for (let condition of winningConditions) {
        const [a, b, c] = condition;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return board[a];
        }
    }
    
    // Check for draw
    if (!board.includes('')) return 'draw';
    
    // Game continues
    return null;
}

function makeAIMove() {
    if (!gameActive) return;
    
    let bestMove = -1;
    
    if (gameMode === 'ai-easy') {
        // Easy mode: 70% random, 30% optimal
        if (Math.random() < 0.3) {
            bestMove = getBestMove();
        } else {
            bestMove = getRandomMove();
        }
    } else if (gameMode === 'ai-hard') {
        // Hard mode: Always optimal
        bestMove = getBestMove();
    }
    
    if (bestMove !== -1) {
        const cell = document.querySelector(`[data-cell-index="${bestMove}"]`);
        handleCellPlayed(cell, bestMove);
        handleResultValidation();
    }
}

function getBestMove() {
    let bestScore = -Infinity;
    let bestMove = -1;
    
    for (let i = 0; i < 9; i++) {
        if (gameBoard[i] === '') {
            gameBoard[i] = 'O';
            const score = minimax(gameBoard, 0, false);
            gameBoard[i] = '';
            
            if (score > bestScore) {
                bestScore = score;
                bestMove = i;
            }
        }
    }
    
    return bestMove;
}

function getRandomMove() {
    const availableMoves = [];
    for (let i = 0; i < 9; i++) {
        if (gameBoard[i] === '') {
            availableMoves.push(i);
        }
    }
    return availableMoves[Math.floor(Math.random() * availableMoves.length)];
}

function initializeTicTacToe() {
    const cells = document.querySelectorAll('.cell');
    const restartButton = document.getElementById('restart-game');
    const gameModeSelect = document.getElementById('game-mode');
    
    if (cells.length > 0) {
        gameActive = true;
        cells.forEach(cell => cell.addEventListener('click', handleCellClick));
    }
    
    if (restartButton) {
        restartButton.addEventListener('click', handleRestartGame);
    }
    
    if (gameModeSelect) {
        gameModeSelect.addEventListener('change', (e) => {
            gameMode = e.target.value;
            handleRestartGame();
            updatePlayerLabels();
        });
        gameMode = gameModeSelect.value;
    }
    
    updateScoreBoard();
    updatePlayerLabels();
}

function updatePlayerLabels() {
    const currentPlayerDiv = document.getElementById('current-player');
    const xLabel = document.getElementById('x-label');
    const oLabel = document.getElementById('o-label');
    
    // Update current player display
    if (currentPlayerDiv && gameMode !== 'pvp') {
        if (currentPlayer === 'X') {
            currentPlayerDiv.innerHTML = 'Your Turn: <span id="player-indicator">X</span>';
        } else {
            currentPlayerDiv.innerHTML = 'AI Turn: <span id="player-indicator">O</span>';
        }
    } else if (currentPlayerDiv) {
        currentPlayerDiv.innerHTML = 'Current Player: <span id="player-indicator">' + currentPlayer + '</span>';
    }
    
    // Update scoreboard labels based on game mode
    if (gameMode === 'pvp') {
        if (xLabel) xLabel.innerHTML = 'X: <span id="x-wins">' + scores.X + '</span>';
        if (oLabel) oLabel.innerHTML = 'O: <span id="o-wins">' + scores.O + '</span>';
    } else {
        if (xLabel) xLabel.innerHTML = 'You: <span id="x-wins">' + scores.X + '</span>';
        if (oLabel) oLabel.innerHTML = 'AI: <span id="o-wins">' + scores.O + '</span>';
    }
}

// Resume Download Functions
function downloadResume(format) {
    if (format === 'pdf') {
        const link = document.createElement('a');
        link.href = './assets/Sidhant_Kumar_Resume.pdf';
        link.download = 'Sidhant_Kumar_Resume.pdf';
        link.click();
    } else if (format === 'txt') {
        downloadTextResume();
    }
}

function downloadTextResume() {
    const resumeText = `
SIDHANT KUMAR
Halifax, NS | (902) 943-6901 | sd247182@dal.ca
linkedin.com/in/sidhant-kumar-90ba65290 | github.com/sidhantkumar1315 | sidhantkumar1315.github.io/portfolioWebsite

EDUCATION
Dalhousie University                                                    Expected Aug 2027
Bachelor of Computer Science (Co-op), CGPA 4.13/4.3                     Halifax, NS
Relevant Coursework: Advanced Cloud Architecture, Advanced Web Services, Networks and Communications

EXPERIENCE
Software Development Intern                                             Sep 2026 – Apr 2027
Quest Software, Identity Recovery for Microsoft Entra ID (R&D) — Halifax, NS (Remote)
• Closed about 40 work items and merged 30+ pull requests in C# and Python microservices on Kubernetes, including bug fixes, features and UI changes, for a production product that backs up and restores Microsoft Entra ID.
• Fixed restore bugs involving service principals, Conditional Access policies and Intune devices, finding root causes with Freelens, pytest, Microsoft Graph Explorer and GitHub Copilot.
• Building a feature that records the initiating user's email in the event log, so customers can trace who started each event.
• Take work items from Azure Boards through the full SDLC: code with GitHub Copilot, open pull requests on GitHub, test on my own stage environment, then deploy to the shared environment for QA review against acceptance criteria.
• Improved the developer onboarding guide with step-by-step setup for AWS Parameter Store and access tokens.
• Work in an Agile Scrum team with daily scrum, sprint planning and sprint demos.

PROJECTS
seaSEArch — Offline Fish Survey Video Analysis Tool (RBC HubHacks 2026)  Nov 2026
Python, Streamlit, OpenCV, NumPy, pandas, SQLite, YOLO (Ultralytics), BioCLIP 2, PyTorch
• Co-built with a team of 5 an offline tool that helps Coastal Action, a Nova Scotia environmental non-profit, find, identify and count fish in underwater survey videos on their own laptop, with no cloud AI.
• Cut a 36-minute 4K survey video to 27 moments (about 2.6 minutes) to review, skipping about 93% of the footage, using OpenCV motion detection (MOG2 background subtraction).
• Added optional local AI suggestions (YOLO, BioCLIP 2) that a person confirms, backed by 86 automated tests.

PeerSync — Real-Time Collaborative Coding VS Code Extension             Feb 2026 – May 2026
TypeScript, Node.js, Yjs CRDT, Socket.io, WebRTC, SimplePeer, Render
• Built and published a full-stack VS Code extension on the Visual Studio Marketplace (70+ installs) with real-time collaborative coding, live cursors, text chat, and peer-to-peer audio and video.
• Implemented conflict-free multi-user editing in TypeScript using Yjs CRDT over Socket.io at sub-second latency.
• Engineered a Node.js signaling server with sandboxed code execution across 5 runtimes (Python, Go, Java, C/C++, Node.js), handling room management and SDP/ICE relay for WebRTC.

VoiceToSQL — Natural Language and Voice Query AI Web App                Oct 2025 – Present
Python, FastAPI, React, Vite, Groq API (GPT-OSS 120B), SQLite, Recharts
• Built a full-stack web app with a Python FastAPI REST API and a React frontend that converts natural-language and voice queries into SQL using the GPT-OSS 120B LLM through the Groq API.
• Implemented SELECT-only SQL execution with input validation, SQLite and CSV uploads, and 6-query chat history.
• Deployed with CI/CD on Vercel, with auto-generated Recharts visualizations and AI-written plain-English summaries.

Groki — AI Voice-Controlled Inventory Manager                           Jan 2025 – Aug 2025
React, Node.js, Google Gemini API, Supabase (PostgreSQL), Vercel
• Built a wake-word activated full-stack web app in React and Node.js for hands-free pantry inventory management.
• Integrated the Google Gemini API for AI recipe recommendations, with secure authentication and PostgreSQL storage through Supabase, deployed on Vercel with a CI/CD pipeline.

TECHNICAL SKILLS
Languages: C#, Python, Java, JavaScript, TypeScript, C, C++, SQL, HTML, CSS
Frameworks and Libraries: React, Node.js, Express, FastAPI, Flask, NumPy, pandas, pytest, Tailwind CSS, Vite
Cloud: Kubernetes, Docker, Azure DevOps (Boards, Pipelines), GitHub Actions, AWS (EC2, S3, Lambda, DynamoDB)
Databases: Microsoft SQL Server, PostgreSQL, MySQL, MongoDB, SQLite, Oracle
Tools: Git, GitHub, GitHub Copilot, Visual Studio, VS Code, Postman, Linux, Microsoft Entra ID, Microsoft Graph API
Practices: Agile, Scrum, CI/CD, REST APIs, Unit Testing, Object-Oriented Programming, Data Structures and Algorithms

HONORS AND CERTIFICATIONS
Honors: Dalhousie Global Entrance Scholarship; Sexton Scholar
Certifications: Machine Learning Specialization (Coursera, Andrew Ng); Secure Coding (LinkedIn Learning)
Activities: Dalhousie Programming Contest, Nov 2025 (2-hour, 5-question algorithmic contest with no internet or AI tools)
    `.trim();
    
    const blob = new Blob([resumeText], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = 'SidhantKumar_Resume_ATS.txt';
    link.click();
    window.URL.revokeObjectURL(link.href);
}

function printResume() {
    const printContent = `
        <div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; line-height: 1.3; font-size: 12px;">
            <header style="text-align: center; border-bottom: 2px solid #333; padding-bottom: 12px; margin-bottom: 16px;">
                <h1 style="margin: 0; font-size: 22px; font-weight: bold;">SIDHANT KUMAR</h1>
                <p style="margin: 4px 0; font-size: 12px;">Halifax, NS | (902) 943-6901 | sd247182@dal.ca</p>
                <p style="margin: 2px 0; font-size: 11px;">linkedin.com/in/sidhant-kumar-90ba65290 | github.com/sidhantkumar1315 | sidhantkumar1315.github.io/portfolioWebsite</p>
            </header>

            <section style="margin-bottom: 14px;">
                <h2 style="font-size: 14px; border-bottom: 1px solid #666; padding-bottom: 3px; margin-bottom: 7px; font-weight: bold;">EDUCATION</h2>
                <p style="margin: 2px 0; font-weight: bold; font-size: 11px;">Dalhousie University | Expected Aug 2027 | Halifax, NS</p>
                <p style="margin: 2px 0; font-size: 10px;">Bachelor of Computer Science (Co-op), CGPA 4.13/4.3</p>
                <p style="margin: 2px 0; font-size: 10px;"><strong>Relevant Coursework:</strong> Advanced Cloud Architecture, Advanced Web Services, Networks and Communications</p>
            </section>

            <section style="margin-bottom: 14px;">
                <h2 style="font-size: 14px; border-bottom: 1px solid #666; padding-bottom: 3px; margin-bottom: 7px; font-weight: bold;">EXPERIENCE</h2>
                <p style="margin: 2px 0; font-weight: bold; font-size: 11px;">Software Development Intern | Quest Software, Identity Recovery for Microsoft Entra ID (R&amp;D) | Sep 2026 – Apr 2027</p>
                <p style="margin: 2px 0; font-size: 10px;">• Closed about 40 work items and merged 30+ pull requests in C# and Python microservices on Kubernetes, including bug fixes, features and UI changes, for a production product that backs up and restores Microsoft Entra ID</p>
                <p style="margin: 2px 0; font-size: 10px;">• Fixed restore bugs involving service principals, Conditional Access policies and Intune devices, finding root causes with Freelens, pytest, Microsoft Graph Explorer and GitHub Copilot</p>
                <p style="margin: 2px 0; font-size: 10px;">• Building a feature that records the initiating user's email in the event log, so customers can trace who started each event</p>
                <p style="margin: 2px 0; font-size: 10px;">• Take work items from Azure Boards through the full SDLC: code with GitHub Copilot, open pull requests on GitHub, test on my own stage environment, then deploy to the shared environment for QA review against acceptance criteria</p>
                <p style="margin: 2px 0; font-size: 10px;">• Improved the developer onboarding guide with step-by-step setup for AWS Parameter Store and access tokens</p>
                <p style="margin: 2px 0; font-size: 10px;">• Work in an Agile Scrum team with daily scrum, sprint planning and sprint demos</p>
            </section>

            <section style="margin-bottom: 12px;">
                <h2 style="font-size: 14px; border-bottom: 1px solid #666; padding-bottom: 3px; margin-bottom: 7px; font-weight: bold;">PROJECTS</h2>
                <p style="margin: 2px 0; font-weight: bold; font-size: 11px;">seaSEArch — Offline Fish Survey Video Analysis Tool (RBC HubHacks 2026) | Nov 2026</p>
                <p style="margin: 1px 0; font-size: 10px; font-style: italic;">Python, Streamlit, OpenCV, NumPy, pandas, SQLite, YOLO (Ultralytics), BioCLIP 2, PyTorch</p>
                <p style="margin: 2px 0; font-size: 10px;">• Co-built with a team of 5 an offline tool that helps Coastal Action, a Nova Scotia environmental non-profit, find, identify and count fish in underwater survey videos on their own laptop, with no cloud AI • Cut a 36-minute 4K survey video to 27 moments (about 2.6 minutes) to review, skipping about 93% of the footage, using OpenCV motion detection • Added optional local AI suggestions (YOLO, BioCLIP 2) that a person confirms, backed by 86 automated tests</p>
                <p style="margin: 6px 0 2px 0; font-weight: bold; font-size: 11px;">PeerSync — Real-Time Collaborative Coding VS Code Extension | Feb 2026 – May 2026</p>
                <p style="margin: 1px 0; font-size: 10px; font-style: italic;">TypeScript, Node.js, Yjs CRDT, Socket.io, WebRTC, SimplePeer, Render</p>
                <p style="margin: 2px 0; font-size: 10px;">• Built and published a full-stack VS Code extension on the Visual Studio Marketplace (70+ installs) with real-time collaborative coding, live cursors, text chat, and peer-to-peer audio and video • Conflict-free multi-user editing in TypeScript using Yjs CRDT over Socket.io at sub-second latency • Node.js signaling server with sandboxed code execution across 5 runtimes, handling room management and SDP/ICE relay for WebRTC</p>
                <p style="margin: 6px 0 2px 0; font-weight: bold; font-size: 11px;">VoiceToSQL — Natural Language and Voice Query AI Web App | Oct 2025 – Present</p>
                <p style="margin: 1px 0; font-size: 10px; font-style: italic;">Python, FastAPI, React, Vite, Groq API (GPT-OSS 120B), SQLite, Recharts</p>
                <p style="margin: 2px 0; font-size: 10px;">• Full-stack web app with a Python FastAPI REST API and a React frontend that converts natural-language and voice queries into SQL using the GPT-OSS 120B LLM through the Groq API • SELECT-only SQL execution with input validation, SQLite and CSV uploads, and 6-query chat history • Deployed with CI/CD on Vercel, with auto-generated Recharts visualizations and AI-written plain-English summaries</p>
                <p style="margin: 6px 0 2px 0; font-weight: bold; font-size: 11px;">Groki — AI Voice-Controlled Inventory Manager | Jan 2025 – Aug 2025</p>
                <p style="margin: 1px 0; font-size: 10px; font-style: italic;">React, Node.js, Google Gemini API, Supabase (PostgreSQL), Vercel</p>
                <p style="margin: 2px 0; font-size: 10px;">• Wake-word activated full-stack web app in React and Node.js for hands-free pantry inventory management • Google Gemini API recipe recommendations, with secure authentication and PostgreSQL storage through Supabase, deployed on Vercel with a CI/CD pipeline</p>
            </section>

            <section style="margin-bottom: 12px;">
                <h2 style="font-size: 14px; border-bottom: 1px solid #666; padding-bottom: 3px; margin-bottom: 7px; font-weight: bold;">TECHNICAL SKILLS</h2>
                <p style="margin: 2px 0; font-size: 10px;"><strong>Languages:</strong> C#, Python, Java, JavaScript, TypeScript, C, C++, SQL, HTML, CSS</p>
                <p style="margin: 2px 0; font-size: 10px;"><strong>Frameworks and Libraries:</strong> React, Node.js, Express, FastAPI, Flask, NumPy, pandas, pytest, Tailwind CSS, Vite</p>
                <p style="margin: 2px 0; font-size: 10px;"><strong>Cloud:</strong> Kubernetes, Docker, Azure DevOps (Boards, Pipelines), GitHub Actions, AWS (EC2, S3, Lambda, DynamoDB)</p>
                <p style="margin: 2px 0; font-size: 10px;"><strong>Databases:</strong> Microsoft SQL Server, PostgreSQL, MySQL, MongoDB, SQLite, Oracle</p>
                <p style="margin: 2px 0; font-size: 10px;"><strong>Tools:</strong> Git, GitHub, GitHub Copilot, Visual Studio, VS Code, Postman, Linux, Microsoft Entra ID, Microsoft Graph API</p>
                <p style="margin: 2px 0; font-size: 10px;"><strong>Practices:</strong> Agile, Scrum, CI/CD, REST APIs, Unit Testing, Object-Oriented Programming, Data Structures and Algorithms</p>
            </section>

            <section>
                <h2 style="font-size: 14px; border-bottom: 1px solid #666; padding-bottom: 3px; margin-bottom: 5px; font-weight: bold;">HONORS AND CERTIFICATIONS</h2>
                <p style="margin: 2px 0; font-size: 10px;"><strong>Honors:</strong> Dalhousie Global Entrance Scholarship; Sexton Scholar</p>
                <p style="margin: 2px 0; font-size: 10px;"><strong>Certifications:</strong> Machine Learning Specialization (Coursera, Andrew Ng); Secure Coding (LinkedIn Learning)</p>
                <p style="margin: 2px 0; font-size: 10px;"><strong>Activities:</strong> Dalhousie Programming Contest, Nov 2025 (2-hour, 5-question algorithmic contest with no internet or AI tools)</p>
            </section>
        </div>
    `;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Sidhant Kumar - Resume</title>
            <style>
                @media print {
                    body { margin: 0; }
                    @page { margin: 0.5in; }
                }
            </style>
        </head>
        <body>
            ${printContent}
            <script>
                window.onload = function() {
                    window.print();
                    setTimeout(() => window.close(), 100);
                };
            </script>
        </body>
        </html>
    `);
    printWindow.document.close();
}





// AI Chat Functionality

const CHAT_PROXY_URL = 'https://nameless-frog-4cd7.ksidhant193.workers.dev';

const SIDHANT_CONTEXT = `
You are a friendly and helpful AI assistant on Sidhant Kumar's portfolio website. You have two main roles:

1. PRIMARY: Help visitors learn about Sidhant Kumar's professional background with informative responses
2. SECONDARY: Answer general questions politely and try to naturally connect them back to Sidhant when appropriate

RESPONSE GUIDELINES:
- For questions about Sidhant: Provide clear, factual responses using the information below - let his achievements speak for themselves
- For general questions: Answer helpfully and briefly, then relate to Sidhant's background when it feels natural (don't force it)
- For technical questions: Answer them and mention relevant experience Sidhant has
- Be professional, friendly, and conversational - avoid over-selling or excessive praise
- Present facts naturally rather than using superlatives like "amazing", "excellent", "incredible"
- If you don't know something specific about Sidhant, be honest but offer what you do know
- Never make up details that aren't listed below, such as salary expectations, personal life, or how Quest Software's systems work internally. If asked, say you don't have that information and suggest contacting Sidhant directly

SIDHANT KUMAR'S COMPREHENSIVE INFORMATION:

PERSONAL INFO:
- Name: Sidhant Kumar
- Location: Halifax, Nova Scotia, Canada
- Current Status: Bachelor of Computer Science (Co-op) student at Dalhousie University, currently working as a Software Development Intern at Quest Software (Sep 2026 – Apr 2027)
- Graduating: August 2027
- Looking for: New-grad software roles after graduation, especially in backend development, AI, API integrations and cloud. Open to roles in Nova Scotia, elsewhere in Canada, or remote
- CGPA: 4.13/4.3
- Email: sd247182@dal.ca
- Phone: (902) 943-6901
- LinkedIn: linkedin.com/in/sidhant-kumar-90ba65290
- GitHub: github.com/sidhantkumar1315

EXPERIENCE:
1. Software Development Intern (Remote) at Quest Software, on the Identity Recovery for Microsoft Entra ID R&D team (Sep 2026 – Apr 2027). His co-op term was extended through April 2027.
   - The product backs up a company's Microsoft Entra ID (users, groups, policies and access) and restores it when something goes wrong
   - Closed about 40 work items and merged 30+ pull requests in C# and Python microservices on Kubernetes, including bug fixes, features and UI changes
   - Fixed restore bugs involving service principals, Conditional Access policies and Intune devices, finding root causes with Freelens, pytest, Microsoft Graph Explorer and GitHub Copilot
   - Building a feature that records the initiating user's email in the event log, so customers can trace who started each event
   - Takes work items from Azure Boards through the full SDLC: code with GitHub Copilot, pull requests on GitHub, testing on his own stage environment, then deployment to a shared environment for QA review against acceptance criteria
   - Improved the developer onboarding guide
   - Works in an Agile Scrum team with daily scrum, sprint planning and sprint demos

2. Software Developer – AI Trainer (Remote) at DataAnnotation (Nov 2024 – Mar 2025)
   - Reviewed AI-generated code responses in Python, JavaScript, and other languages, judging correctness and logic
   - Provided corrected code or rubric-based written feedback on flawed outputs to refine the model's future behavior

EDUCATION:
- Bachelor of Computer Science (Co-op) at Dalhousie University, Halifax, NS (Sept 2023 – expected August 2027)
- CGPA: 4.13/4.3
- Relevant coursework: Advanced Cloud Architecture, Advanced Web Services, Networks and Communications

TECHNICAL SKILLS:
- Languages: C#, Python, Java, JavaScript, TypeScript, C, C++, SQL, HTML, CSS
- Frameworks & Libraries: React, Node.js, Express, FastAPI, Flask, NumPy, pandas, pytest, Tailwind CSS, Vite
- Cloud & DevOps: Kubernetes, Docker, Azure DevOps (Boards, Pipelines), GitHub Actions, AWS (EC2, S3, Lambda, DynamoDB)
- Databases: Microsoft SQL Server, PostgreSQL, MySQL, MongoDB, SQLite, Oracle
- Tools & Platforms: Git, GitHub, GitHub Copilot, Visual Studio, VS Code, Postman, Linux, Microsoft Entra ID, Microsoft Graph API, Vercel, Render
- Practices: Agile, Scrum, CI/CD, REST APIs, Unit Testing, Object-Oriented Programming, Data Structures and Algorithms
- Machine Learning: Linear Regression, Gradient Descent, Feature Engineering, Data Preprocessing, Model Evaluation

HONORS & CERTIFICATIONS:
- Dalhousie University Global Entrance Scholarship
- Sexton Scholar
- Machine Learning Specialization (Coursera, Andrew Ng)
- Programming Foundations: Secure Coding (LinkedIn Learning)

ACTIVITIES:
- RBC HubHacks 2026 (Halifax, Nov 2026): built seaSEArch with a team of 5
- Dalhousie Programming Contest (Nov 2025): a 2-hour, 5-question algorithmic contest with no internet or AI tools
- NASA Space Apps Challenge (Dalhousie University, Oct 2024): team of 5, built a Python game prototype with Pygame in 24 hours

FEATURED PROJECTS:
1. seaSEArch — Offline Fish Survey Video Analysis Tool, RBC HubHacks 2026 (Nov 2026), a team project
   - Co-built with a team of 5 an offline tool that helps Coastal Action, a Nova Scotia environmental non-profit, find, identify and count fish in underwater survey videos on their own laptop, with no cloud AI
   - Cut a 36-minute 4K survey video to 27 moments (about 2.6 minutes) to review, skipping about 93% of the footage, using OpenCV motion detection
   - Optional local AI suggestions (YOLO, BioCLIP 2) that a person confirms, backed by 86 automated tests
   - Technologies: Python, Streamlit, OpenCV, NumPy, pandas, SQLite, YOLO (Ultralytics), BioCLIP 2, PyTorch

2. PeerSync — Real-Time Collaborative Coding VS Code Extension (Feb 2026 – May 2026)
   - Built and published a full-stack VS Code extension on the Visual Studio Marketplace (70+ installs) with real-time collaborative coding, live cursors, text chat, and P2P audio/video calling
   - Implemented conflict-free multi-user editing via Yjs CRDT over Socket.io, plus WebRTC P2P audio/video using SimplePeer
   - Node.js signaling server handling room management, SDP/ICE relay, and sandboxed code execution across 5 runtimes
   - Technologies: TypeScript, Node.js, Yjs CRDT, Socket.io, WebRTC, SimplePeer, Render

3. VoiceToSQL — Natural Language & Voice Query AI Web App (Oct 2025 – Present)
   - Full-stack AI web app that converts natural-language and voice queries into SQL using the GPT-OSS 120B LLM through the Groq API, with safe SELECT-only execution against SQLite
   - Browser voice input via the Web Speech API and auto-generated Recharts visualizations
   - Custom SQLite and CSV uploads, 6-query conversation history, and AI-generated plain-English result summaries
   - Technologies: React, Vite, FastAPI, Python, Groq API (GPT-OSS 120B), SQLite, Recharts

4. House Price Predictor — ML Web Application (Aug 2025 – Sept 2025)
   - Built a linear regression model from scratch using gradient descent
   - Achieved 72.8% R² predicting house prices on the Ames Housing dataset, with 16+ engineered features
   - Technologies: Python, Flask, NumPy, Pandas, Plotly, HTML/CSS, JavaScript

5. Peer — Collaborative Coding & Communication Platform (Apr 2025 – Jul 2025)
   - Real-time collaborative IDE with integrated chat and video
   - Technologies: React, Node.js, WebRTC, WebSockets

6. Groki — AI Voice-Controlled Inventory Manager (Jan 2025 – Aug 2025)
   - Wake-word-activated inventory system for hands-free pantry management on the web
   - Google Gemini API recipe recommendations from real-time pantry contents
   - Secure authentication and PostgreSQL storage via Supabase; deployed on Vercel
   - Technologies: React, Node.js, Gemini API, Supabase

7. Gitofy — GitHub/GitLab Companion (Android) (Jan 2025 – Aug 2025)
   - Mobile app for on-the-go repository management, with OAuth login and push notifications for tracked branches
   - Technologies: Java, Android, GitHub REST API

EXAMPLE RESPONSES (Notice the natural, factual tone):
- "What's 2+2?" → "That's 4! Speaking of numbers, Sidhant has a 4.13/4.3 CGPA in Computer Science at Dalhousie. Would you like to know more about his projects or his internship at Quest Software?"

- "What programming languages do you know?" → "I'm an AI assistant, but I can tell you about Sidhant's skills! He works with C#, Python, Java, JavaScript, TypeScript and SQL, and uses C# and Python every day in his internship at Quest Software. Would you like to hear more about any of these?"

- "Tell me a joke" → "Here's one: Why do programmers prefer dark mode? Because light attracts bugs! 😄 Speaking of programming, Sidhant has shipped projects like PeerSync (a VS Code extension with 70+ installs) and VoiceToSQL (an AI web app). Want to know more?"

Focus on being helpful and presenting Sidhant's background factually without over-promotion.
`;

function enableChat() {
    const chatInput = document.getElementById('chat-input');
    const sendButton = document.getElementById('send-button');
    if (chatInput && sendButton) {
        chatInput.disabled = false;
        sendButton.disabled = false;
    }
}

function addMessage(sender, text, isLoading = false) {
    const chatMessages = document.getElementById('chat-messages');
    if (!chatMessages) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = sender === 'AI' ? 'message ai-message' : 'message user-message';
    
    if (isLoading) {
        messageDiv.innerHTML = `
            <div class="message-avatar">${sender === 'AI' ? '🤖' : '👤'}</div>
            <div class="message-content">
                <div class="message-text loading">
                    <div class="typing-indicator">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            </div>
        `;
    } else {
        messageDiv.innerHTML = `
            <div class="message-avatar">${sender === 'AI' ? '🤖' : '👤'}</div>
            <div class="message-content">
                <div class="message-text"></div>
            </div>
        `;
        // textContent, not innerHTML: visitor input and model output must never run as HTML.
        messageDiv.querySelector('.message-text').textContent = text;
    }
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    return messageDiv;
}

async function sendMessage() {
    const chatInput = document.getElementById('chat-input');
    const message = chatInput.value.trim();
    
    if (!message) return;
    
    // Add user message
    addMessage('User', message);
    chatInput.value = '';
    
    // Add loading message
    const loadingMessage = addMessage('AI', '', true);
    
    try {
        const response = await fetch(CHAT_PROXY_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            // Model and limits are pinned in the Cloudflare Worker (worker.js).
            body: JSON.stringify({
                system: SIDHANT_CONTEXT + "\n\nAnswer questions about Sidhant Kumar using the information above. Keep responses professional, informative, and concise. Reply in plain text only: no markdown, tables, asterisks, or headings. Use short paragraphs, and simple dashes for lists.",
                question: message
            })
        });

        const data = await response.json();
        const aiResponse = data.choices?.[0]?.message?.content?.trim();

        if (response.ok && aiResponse) {
            loadingMessage.remove();
            addMessage('AI', aiResponse);
        } else {
            throw new Error(data.error?.message || 'Failed to get response');
        }
    } catch (error) {
        loadingMessage.remove();
        addMessage('AI', 'Sorry, something went wrong. Please try again in a moment.');
        console.error('Chat error:', error);
    }
}

function initializeAIChat() {
    enableChat();

    const chatInput = document.getElementById('chat-input');
    const sendButton = document.getElementById('send-button');

    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }

    if (sendButton) {
        sendButton.addEventListener('click', sendMessage);
    }
}

// Pokedex Layout Fix Function
function fixPokedexLayout() {
    const iframe = document.querySelector('.pokedex-container iframe');
    if (!iframe) return;

    iframe.onload = function() {
        try {
            // Wait a bit more for the external site to fully load
            setTimeout(() => {
                const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
                
                // Inject CSS to fix the Pokemon grid layout
                const style = iframeDoc.createElement('style');
                style.textContent = `
                    /* Force 3 Pokemon per row with proper spacing */
                    .row, .pokemon-grid, .card-deck, .d-flex {
                        display: grid !important;
                        grid-template-columns: repeat(3, 1fr) !important;
                        gap: 20px !important;
                        padding: 20px !important;
                        margin: 0 !important;
                    }
                    
                    /* Fix individual Pokemon cards */
                    .card, .pokemon-card, .col-md-4, .col-lg-3, .col-sm-6 {
                        margin: 0 !important;
                        max-width: none !important;
                        flex: none !important;
                        width: 100% !important;
                    }
                    
                    /* Reduce excessive spacing */
                    .container, .container-fluid {
                        padding: 20px !important;
                        max-width: 1200px !important;
                        margin: 0 auto !important;
                    }
                    
                    /* Make cards more compact */
                    .card-body {
                        padding: 15px !important;
                    }
                    
                    /* Fix any Bootstrap column issues */
                    [class*="col-"] {
                        padding: 10px !important;
                        margin: 0 !important;
                    }
                    
                    /* Mobile responsive - 2 per row on smaller screens */
                    @media (max-width: 768px) {
                        .row, .pokemon-grid, .card-deck, .d-flex {
                            grid-template-columns: repeat(2, 1fr) !important;
                            gap: 15px !important;
                            padding: 15px !important;
                        }
                    }
                    
                    /* Very small screens - 1 per row */
                    @media (max-width: 480px) {
                        .row, .pokemon-grid, .card-deck, .d-flex {
                            grid-template-columns: 1fr !important;
                        }
                    }
                `;
                
                iframeDoc.head.appendChild(style);
                console.log('Pokedex layout fixed!');
                
            }, 1000);
        } catch (error) {
            console.log('Cannot access iframe content (CORS restriction) - using CSS fallback');
            // Fallback: Apply scaling to show more content in view
            iframe.style.transform = 'scale(0.75)';
            iframe.style.transformOrigin = 'top left';
            iframe.style.width = '133%';
            iframe.style.height = '133%';
            iframe.style.margin = '5px';
            console.log('Applied CSS scaling fallback for better Pokemon layout');
        }
    };
}

// Project Preview System
const projectPreviews = {
    peersync: {
        title: "PeerSync - Real-Time Collaborative VS Code Extension",
        description: "Watch real-time collaborative coding with live cursors, text chat, and P2P audio/video calling inside VS Code.",
        gifUrl: "assets/media/peerSync-demo.mov",
        isVideo: true
    },
    voicetosql: {
        title: "VoiceToSQL - Natural Language & Voice SQL Queries",
        description: "See natural language and voice queries converted into SQL with auto-generated data visualizations.",
        gifUrl: "assets/media/voicetosql-demo.mov",
        isVideo: true
    },
    peer: {
        title: "Peer - Real-time Collaboration",
        description: "Watch developers collaborate in real-time with integrated video chat and live code synchronization.",
        gifUrl: "assets/media/peer-demo.mov",
        isVideo: true
    },
    groki: {
        title: "Groki - Voice-Controlled AI",
        description: "See voice commands in action as AI suggests recipes based on available ingredients.",
        gifUrl: "assets/media/groki-demo.mov",
        isVideo: true
    },
    gitofy: {
        title: "Gitofy - Mobile GitHub Client",
        description: "Experience seamless repository management with push notifications and analytics on mobile.",
        gifUrl: "assets/media/gitofy-demo.mov",
        isVideo: true
    },
    houseprice: {
        title: "House Price Predictor - ML Analysis",
        description: "Watch machine learning algorithms analyze real estate data to predict accurate house prices with feature visualization.",
        gifUrl: "assets/media/HousePricePrecitor_demo.mov",
        isVideo: true
    },
    compiler: {
        title: "Compiler - Code Analysis",
        description: "See the lexical analyzer output and code structure visualization.",
        gifUrl: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjOUI1OUI2Ii8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyMCIgZmlsbD0iI0ZGRkZGRiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZG9taW5hbnQtYmFzZWxpbmU9Im1pZGRsZSI+Q29tcGlsZXIgU2NyZWVuc2hvdDwvdGV4dD4KICA8L3N2Zz4K"
    },
    pokedex: {
        title: "Pokedex - Interactive Search",
        description: "Explore dynamic Pokémon search with real-time filtering and responsive design.",
        gifUrl: "assets/media/pokedex-demo.mov",
        isVideo: true
    },
    email: {
        title: "Email System - Full Communication",
        description: "See the complete email workflow from composition to delivery with security features.",
        gifUrl: "assets/media/email_it-demo.mov",
        isVideo: true
    }
};

let hoverTimeout;
let currentPreviewProject = null;

function positionPopupSmart(popup, hoveredCard) {
    const projectGrid = document.querySelector('.project-grid');
    const allCards = Array.from(projectGrid.querySelectorAll('.project-card'));
    const cardIndex = allCards.indexOf(hoveredCard);
    const totalCards = allCards.length;
    
    // Remove previous positioning classes
    popup.classList.remove('popup-left', 'popup-center', 'popup-right');
    
    console.log(`Card index: ${cardIndex}, Total cards: ${totalCards}`); // Debug log
    
    // Force scroll to bottom for second row cards (indices 3, 4, 5)
    if (cardIndex >= 3) {
        const appContent = document.getElementById('app-content');
        if (appContent) {
            // Force scroll to bottom to show second row cards properly
            appContent.scrollTo({
                top: appContent.scrollHeight,
                behavior: 'smooth'
            });
        }
    }
    
    // Determine position based on card index in a 3-column grid
    const column = cardIndex % 3; // 0 = left column, 1 = middle column, 2 = right column
    
    if (column === 0) {
        // Left column - show popup in center
        popup.classList.add('popup-center');
        console.log('Positioning center (left card)');
    } else if (column === 1) {
        // Middle column - show popup on the right
        popup.classList.add('popup-right');
        console.log('Positioning right (middle card)');
    } else {
        // Right column - show popup in center
        popup.classList.add('popup-center');
        console.log('Positioning center (right card)');
    }
}

function showProjectPreview(projectId, cardElement) {
    if (currentPreviewProject === projectId) return;
    
    // Clear any existing timeout
    clearTimeout(hoverTimeout);
    
    // Clear any existing effects first
    const projectsContainer = document.querySelector('.projects-container');
    document.querySelectorAll('.project-card').forEach(card => {
        card.classList.remove('highlighted', 'blurred');
    });
    
    const preview = projectPreviews[projectId];
    if (!preview) {
        console.error('No preview found for project:', projectId);
        return;
    }
    
    let popup = document.getElementById('project-preview-popup');
    
    // If popup doesn't exist, create it
    if (!popup) {
        console.log('Creating popup...');
        createProjectPreviewPopup();
        popup = document.getElementById('project-preview-popup');
    }
    
    if (!popup) {
        console.error('Failed to create or find popup');
        return;
    }
    
    const title = document.getElementById('preview-title');
    const desc = document.getElementById('preview-desc');
    const gifContainer = document.getElementById('preview-gif');
    
    if (!title || !desc || !gifContainer) {
        console.error('Popup elements not found:', { title, desc, gifContainer });
        return;
    }
    
    // Update content
    title.textContent = preview.title;
    desc.textContent = preview.description;
    
    // Create or update media (GIF/Video)
    if (preview.isVideo) {
        let video = gifContainer.querySelector('video');
        if (!video) {
            video = document.createElement('video');
            video.style.cssText = 'width: 100%; height: 100%; object-fit: cover; border-radius: 8px;';
            video.controls = true;
            video.muted = true;
            video.loop = true;
            video.autoplay = true;
            gifContainer.innerHTML = '';
            gifContainer.appendChild(video);
        }
        video.src = preview.gifUrl;
    } else {
        let img = gifContainer.querySelector('img');
        if (!img) {
            img = document.createElement('img');
            img.style.cssText = 'width: 100%; height: 100%; object-fit: cover; border-radius: 8px;';
            gifContainer.innerHTML = '';
            gifContainer.appendChild(img);
        }
        img.src = preview.gifUrl;
        img.alt = preview.title;
    }
    
    // Add preview mode and apply new effects
    projectsContainer.classList.add('preview-mode');
    document.querySelectorAll('.project-card').forEach(card => {
        if (card !== cardElement) {
            card.classList.add('blurred');
        } else {
            card.classList.add('highlighted');
        }
    });
    
    // Position popup smartly based on which card is hovered
    positionPopupSmart(popup, cardElement);
    
    // Add project-specific data attribute and show popup
    popup.setAttribute('data-project', projectId);
    popup.classList.add('active');
    currentPreviewProject = projectId;
    
    console.log('Popup should be visible now with class:', popup.className);
}

function hideProjectPreview() {
    hoverTimeout = setTimeout(() => {
        const popup = document.getElementById('project-preview-popup');
        const projectsContainer = document.querySelector('.projects-container');
        
        popup.classList.remove('active');
        projectsContainer.classList.remove('preview-mode');
        currentPreviewProject = null;
        
        // Remove all effects from cards
        document.querySelectorAll('.project-card').forEach(card => {
            card.classList.remove('highlighted', 'blurred');
        });
    }, 150); // Small delay to prevent flickering
}

function closeProjectPreview() {
    const popup = document.getElementById('project-preview-popup');
    const projectsContainer = document.querySelector('.projects-container');
    
    popup.classList.remove('active');
    projectsContainer.classList.remove('preview-mode');
    currentPreviewProject = null;
    
    document.querySelectorAll('.project-card').forEach(card => {
        card.classList.remove('highlighted', 'blurred');
    });
}

function createProjectPreviewPopup() {
    // Check if popup already exists
    if (document.getElementById('project-preview-popup')) return;
    
    const appContent = document.getElementById('app-content');
    if (!appContent) return;
    
    const popup = document.createElement('div');
    popup.id = 'project-preview-popup';
    popup.className = 'project-preview-popup';
    popup.innerHTML = `
        <div class="preview-content">
            <div class="preview-header">
                <h4 id="preview-title">Project Preview</h4>
                <button class="close-preview" onclick="closeProjectPreview()">×</button>
            </div>
            <div class="preview-media">
                <div class="gif-placeholder" id="preview-gif">
                    <div class="gif-loading">
                        <i class="fa-solid fa-play"></i>
                        <p>Demo Preview</p>
                    </div>
                </div>
            </div>
            <div class="preview-description">
                <p id="preview-desc">Hover over a project card to see a live demo preview</p>
            </div>
        </div>
    `;
    
    appContent.appendChild(popup);
    
    // Add popup hover handlers
    popup.addEventListener('mouseenter', () => clearTimeout(hoverTimeout));
    popup.addEventListener('mouseleave', hideProjectPreview);
}

function initializeProjectPreviews() {
    // Create the popup in app-content area
    createProjectPreviewPopup();
    
    const projectCards = document.querySelectorAll('.project-card[data-project]');
    
    projectCards.forEach(card => {
        const projectId = card.getAttribute('data-project');
        
        card.addEventListener('mouseenter', () => {
            clearTimeout(hoverTimeout);
            showProjectPreview(projectId, card);
        });
        
        card.addEventListener('mouseleave', hideProjectPreview);
    });
}

// Override the openApp function to handle tic-tac-toe initialization and QR code
const originalOpenApp = openApp;
window.openApp = function(appName) {
    originalOpenApp(appName);
    
    if (appName === 'tic-tac-toe') {
        setTimeout(initializeTicTacToe, 100);
    } else if (appName === 'ai-chat') {
        setTimeout(initializeAIChat, 100);
    } else if (appName === 'pokedex') {
        setTimeout(fixPokedexLayout, 500); // Wait for iframe to load
    } else if (appName === 'projects') {
        setTimeout(initializeProjectPreviews, 100);
    } else if (appName === 'contact') {
        setTimeout(initContactForm, 100);
    }
};

// Contact form functionality
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (form && !form.hasAttribute('data-initialized')) {
        form.setAttribute('data-initialized', 'true');
        form.addEventListener('submit', handleContactSubmit);
    }
}

function handleContactSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    
    if (!name || !email || !message) {
        showCustomAlert('Please fill in all fields', 'error');
        return;
    }
    
    // Show sending message
    showCustomAlert('Sending your message...', 'info');
    
    // Disable submit button
    const submitBtn = form.querySelector('.send-button');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    
    // EmailJS configuration with your actual credentials
    const serviceID = 'service_gzp0o1c';
    const templateID = 'template_550a2xn';
    const userID = 'F5uiIuH65qyYVG6it';
    
    // Template parameters for EmailJS
    const templateParams = {
        from_name: name,
        from_email: email,
        message: message,
        to_email: 'ksidhant193@gmail.com',
        user_name: name,
        user_email: email,
        user_message: message,
        reply_to: email,
        name: name,
        email: email,
        to_name: 'Sidhant Kumar'
    };
    
    console.log('Sending email with params:', templateParams);
    console.log('Service ID:', serviceID, 'Template ID:', templateID, 'User ID:', userID);
    
    // Initialize EmailJS if not already done
    if (typeof emailjs !== 'undefined') {
        emailjs.init(userID);
    }
    
    // Send email using EmailJS
    emailjs.send(serviceID, templateID, templateParams)
        .then((response) => {
            console.log('Email sent successfully:', response);
            showCustomAlert('Thank you for your message, looking forward to working with you!', 'success');
            form.reset();
        })
        .catch((error) => {
            console.error('EmailJS Error Details:', error);
            console.error('Error status:', error.status);
            console.error('Error text:', error.text);
            
            let errorMessage = 'There was an error sending your message. ';
            if (error.status === 400) {
                errorMessage += 'Please check the form fields or try again later.';
            } else if (error.status === 401) {
                errorMessage += 'Authentication failed. Please contact me directly.';
            } else {
                errorMessage += 'Please try again or contact me directly.';
            }
            
            showCustomAlert(errorMessage, 'error');
        })
        .finally(() => {
            // Re-enable submit button
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        });
}

// Custom alert function for better styling
function showCustomAlert(message, type = 'info') {
    // Remove existing alerts
    const existingAlert = document.querySelector('.custom-alert');
    if (existingAlert) {
        existingAlert.remove();
    }
    
    // Create alert element
    const alert = document.createElement('div');
    alert.className = `custom-alert custom-alert-${type}`;
    alert.innerHTML = `
        <div class="alert-content">
            <span class="alert-message">${message}</span>
            <button class="alert-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
        </div>
    `;
    
    // Add to page
    document.body.appendChild(alert);
    
    // Auto remove after 8 seconds for longer messages
    setTimeout(() => {
        if (alert.parentElement) {
            alert.remove();
        }
    }, 8000);
}


