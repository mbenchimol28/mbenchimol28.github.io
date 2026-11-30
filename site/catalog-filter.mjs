const normalize = value => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();

export function matches(project, category, query) {
  return (!category || project.category === category) &&
    (!query || normalize([project.id, project.name, project.description, ...project.stack].join(' ')).includes(normalize(query)));
}
