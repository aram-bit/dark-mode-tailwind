import Table from "./Table";

function ProjectRow({ project, index }) {
  return (
    <Table.Row key={project._id}>
      <td>{index + 1}</td>
      <td>{project.title}</td>
      <td>{project.category.title}</td>
      <td>{project.budget}</td>
      <td>
        <div className="flex flex-wrap items-center gap-2 max-w-[200px]">
          {project.tags.map((tag) => (
            <span className="badge badge--secondary" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </td>
    </Table.Row>
  );
}

export default ProjectRow;
