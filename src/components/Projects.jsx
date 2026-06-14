import { useEffect, useState } from "react";
import axios from "axios";

function Projects() {

  const [projects, setProjects] = useState([]);
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/projects")
      .then((response) => {
        setProjects(response.data);
      });
  }, []);

  return (
    <section id="projects" className="projects">

      <div className="projects-header">

        <span>OUR PROJECTS</span>

        <h2>
          Crafting Exceptional Spaces
        </h2>

        <p>
          Premium residential, commercial and
          interior developments built with
          quality, trust and modern design.
        </p>

      </div>

      {/* Featured Projects */}

      <div className="featured-projects">

        {projects.slice(0, 3).map((p) => (

          <div
            key={p.id}
            className="featured-card"
          >

            <img
              src={`/images/${p.imageUrl}`}
              alt={p.title}
            />

            <div className="featured-overlay">

              <span>{p.location}</span>

              <h3>{p.title}</h3>

            </div>

          </div>

        ))}

      </div>

      {/* All Projects */}

      <div className="project-grid">

        {projects
          .slice(0, visibleCount)
          .map((p) => (

            <div
              key={p.id}
              className="project-card"
            >

              <img
                src={`/images/${p.imageUrl}`}
                alt={p.title}
              />

              <div className="project-content">

                <span>{p.location}</span>

                <h3>{p.title}</h3>

                <p>{p.description}</p>

              </div>

            </div>

          ))}

      </div>

      {visibleCount < projects.length && (

        <div className="load-more">

          <button
            onClick={() =>
              setVisibleCount(
                visibleCount + 6
              )
            }
          >
            VIEW MORE PROJECTS
          </button>

        </div>

      )}

    </section>
  );
}

export default Projects;