import { useState, useEffect } from "react";
import axios from "axios";

function Admin() {

  const [project, setProject] = useState({
    title: "",
    category: "",
    location: "",
    description: "",
    imageUrl: ""
  });

  const [projects, setProjects] = useState([]);

  const fetchProjects = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/api/projects"
      );

      setProjects(response.data);

    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const addProject = async () => {

    try {

      await axios.post(
        "http://localhost:8080/api/projects",
        project
      );

      alert("Project Added Successfully");

      setProject({
        title: "",
        category: "",
        location: "",
        description: "",
        imageUrl: ""
      });

      fetchProjects();

    } catch (error) {
      console.error(error);
    }
  };

  const deleteProject = async (id) => {

    try {

      await axios.delete(
        `http://localhost:8080/api/projects/${id}`
      );

      fetchProjects();

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{ padding: "30px" }}>

      <h1>Add Project</h1>

      <input
        placeholder="Title"
        value={project.title}
        onChange={(e) =>
          setProject({
            ...project,
            title: e.target.value
          })
        }
      />

      <input
        placeholder="Category"
        value={project.category}
        onChange={(e) =>
          setProject({
            ...project,
            category: e.target.value
          })
        }
      />

      <input
        placeholder="Location"
        value={project.location}
        onChange={(e) =>
          setProject({
            ...project,
            location: e.target.value
          })
        }
      />

      <textarea
        placeholder="Description"
        value={project.description}
        onChange={(e) =>
          setProject({
            ...project,
            description: e.target.value
          })
        }
      />

      <input
        placeholder="Image URL"
        value={project.imageUrl}
        onChange={(e) =>
          setProject({
            ...project,
            imageUrl: e.target.value
          })
        }
      />

      <br />
      <br />

      <button onClick={addProject}>
        Add Project
      </button>

      <hr />

      <h2>All Projects</h2>

      {projects.map((p) => (
        <div key={p.id}>

          <h3>{p.title}</h3>

          <p>
            <b>Category:</b> {p.category}
          </p>

          <p>
            <b>Location:</b> {p.location}
          </p>

          <p>{p.description}</p>

          <img
            src={`/images/${p.imageUrl}`}
            alt={p.title}
            style={{
              width: "500px",
              border: "5px solid red"
            }}
          />
          <br></br>
          <button
            onClick={() => deleteProject(p.id)}
          >
            Delete
          </button>

          <hr />

        </div>
      ))}

    </div>
  );
}

export default Admin;