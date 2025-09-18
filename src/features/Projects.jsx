import ProjectRow from "./ProjectRow";
import Table from "./Table";

function Projects() {
  const projects = [
    {
      title: "first project",
      category: { title: "front-end" },
      budget: 3500,
      tags: ["ux", "web developing"],
      _id: 1,
    },
  ];
  return (
    <Table>
      <Table.Header>
        <th>#</th>
        <th>عنوان پروژه</th>
        <th>دسته بندی</th>
        <th>بودجه</th>
        <th>تگ ها</th>
      </Table.Header>
      <Table.Body>
        {projects.map((project, index) => (
          <ProjectRow key={project._id} project={project} index={index} />
        ))}
      </Table.Body>
    </Table>
  );
}

export default Projects;
