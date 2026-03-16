import React from "react";
import "./App.css";

const App = () => {
  return (
    <div className="resume">

      <header className="header">
        <h1>Mahima Bhat</h1>
        <p className="role">Computer Science Undergrad</p>

        <div className="buttons">
          <button>Download Resume</button>
          <button>Contact Me</button>
        </div>
      </header>

      <section>
        <h2>Summary</h2>
        <p>
          Engineering student in second year with expertise in cloud computing,
          AI fundamentals and problem solving.
          AWS Cloud Foundations certified with strong communication,
          teamwork and public speaking skills.
        </p>
      </section>

      <section>
        <h2>Skills</h2>

        <div className="skills">
          <ul>
            <li>Data Structures (Basics)</li>
            <li>Object Oriented Programming</li>
            <li>Cloud Computing</li>
            <li>Problem Solving</li>
          </ul>

          <ul>
            <li>AI Development</li>
            <li>Public Speaking</li>
            <li>Communication Skills</li>
            <li>Leadership & Stage Confidence</li>
          </ul>
        </div>
      </section>

      <section>
        <h2>Experience</h2>

        <h3>AWS Cloud Foundations Trainee – AWS Academy</h3>
        <ul>
          <li>Worked with AWS services like EC2, S3 and IAM</li>
          <li>Learned cloud deployment models and security basics</li>
        </ul>

        <h3>AI Health Chatbot Developer – Smart India Hackathon</h3>
        <ul>
          <li>Developed AI chatbot for disease awareness</li>
          <li>Provided symptom guidance and health information</li>
        </ul>

        <h3>Artificial Intelligence Foundations – Infosys Springboard</h3>
        <ul>
          <li>Learned machine learning basics and AI applications</li>
        </ul>

        <h3>English Communication Skills – Pearson MePro</h3>
        <ul>
          <li>Improved professional communication and speaking skills</li>
        </ul>

      </section>

      <section>
        <h2>Education</h2>

        <p>Bachelor of Technology – CSE (AI & ML)</p>
        <p>KIET Group of Institutions, Ghaziabad</p>
        <p>Current CGPA: 7.5</p>

      </section>

      <section>
        <h2>Certifications</h2>

        <ul>
          <li>AWS Machine Learning Foundations – AWS Academy (2025)</li>
          <li>Artificial Intelligence Primer – Infosys Springboard (2025)</li>
          <li>ER Modeling – Infosys Springboard (2025)</li>
          <li>Programming Using Java – Infosys Springboard (2025)</li>
        </ul>

      </section>

      <section>
        <h2>Languages</h2>

        <ul>
          <li>English – Upper Intermediate (B2)</li>
          <li>Hindi – Native</li>
          <li>German – Beginner (A1)</li>
        </ul>

      </section>

      <section>
        <h2>Activities</h2>

        <ul>
          <li>National Physics Day Quiz Competition – KIET (2025)</li>
          <li>International Education Awareness Week – KIET (2025)</li>
        </ul>

      </section>

    </div>
  );
};

export default App;