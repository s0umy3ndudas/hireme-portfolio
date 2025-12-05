import { useState } from "react";
import { MessageCircle, Mail, Github, Globe } from "lucide-react";

  function App() {
  const [section, setSection] = useState("experience");

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-6 py-12 sm:px-8 sm:py-16">
        
        {/* Header Section (Same as original with image) */}
        <header className="mb-12 border-b border-gray-200 pb-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-6">
            <div className="flex gap-6 items-start">
              <img
                src="/profile.jpg"
                alt="Soumyendu Das"
                className="w-32 h-32 rounded-full object-cover border-2 border-gray-200"
              />
              <div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
                  Soumyendu Das
                </h1>
                <p className="text-xl text-gray-600 font-medium mt-2">
                  Software Developer
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-600">
            <a
              href="mailto:s0umy3ndudas@gmail.com"
              className="flex items-center gap-2 hover:text-gray-900 transition-colors"
            >
              <Mail size={16} />
              <span>s0umy3ndudas@gmail.com</span>
            </a>

            <a
              href="https://wa.me/918240127549"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-gray-900 transition-colors"
            >
              <MessageCircle size={16} />
              <span>WhatsApp</span>
            </a>

            <a
              href="https://www.linkedin.com/in/soumyendudas/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-gray-900 transition-colors"
            >
              <Globe size={16} />
              <span>LinkedIn</span>
            </a>

            <a
              href="https://github.com/s0umy3ndudas"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-gray-900 transition-colors"
            >
              <Github size={16} />
              <span>GitHub</span>
            </a>
          </div>

          <div className="mt-6">
            <a
              href="http://dub.sh/soumyendu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors"
            >
              <Globe size={18} />
              Download Resume
            </a>
          </div>
        </header>

        {/* Dropdown Menu */}
        <div className="flex justify-center">
          <select
            value={section}
            onChange={(e) => setSection(e.target.value)}
            className="border border-gray-300 px-4 py-2 rounded-md"
          >
             <option value="experience">Experience</option>
            <option value="projects">Projects</option>
            <option value="skills">Skills</option>
            <option value="achievements">Achievements</option>
          </select>
        </div>

        {/* Conditional Sections */}
        <main className="mt-10 space-y-10 text-gray-800">
          {section === "experience" && (
            <section>
              <h2 className="text-2xl font-bold mb-3">Experience</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Software Developer Intern</strong>, Ballerslife.co</li>
                <li>React App handling 1000+ daily active users</li>
                <li>Backend optimization improved performance by 25%</li>
              </ul>
            </section>
          )}

          {section === "projects" && (
            <section>
              <h2 className="text-2xl font-bold mb-3">Projects</h2>
              <ul className="space-y-2">
                <li>
                  <strong>ITR Sathi</strong> — Workflow Automation
                  <a className="underline ml-2" href="https://www.itrsathi.in" target="_blank">Live</a>
                  <a className="underline ml-2" href="https://github.com/s0umy3ndudas/naman-k-d" target="_blank">GitHub</a>
                </li>

                <li>
                  <strong>Cameo</strong> — WebRTC Video Calls
                  <a className="underline ml-2" href="https://cameo-b6jsx9onz-soumyendu-das-projects.vercel.app" target="_blank">Live</a>
                  <a className="underline ml-2" href="https://github.com/s0umy3ndudas/cameo" target="_blank">GitHub</a>
                </li>
              </ul>
            </section>
          )}

          {section === "skills" && (
            <section>
              <h2 className="text-2xl font-bold mb-3">Technical Skills</h2>
              <p><strong>Languages:</strong> C++, TypeScript, JavaScript, Go</p>
              <p><strong>Frontend:</strong> React, WebRTC, GraphQL, WebSockets</p>
              <p><strong>Backend:</strong> Node.js, Express, PostgreSQL, MongoDB</p>
              <p><strong>Cloud & DevOps:</strong> AWS, Docker, CI/CD</p>
            </section>
          )}

          {section === "achievements" && (
            <section>
              <h2 className="text-2xl font-bold mb-3">Achievements</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Research published — Autism Detection using CNN-LSTM</li>
                <li>Completed 7+ professional client projects on Upwork</li>
              </ul>
            </section>
          )}
        </main>

        <footer className="text-center text-gray-500 text-sm mt-16">
          © 2025 Soumyendu Das. All rights reserved.
        </footer>

      </div>
    </div>
  );
}



export default App;
