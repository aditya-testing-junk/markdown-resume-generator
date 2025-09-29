function generateMarkdown() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const linkedin = document.getElementById("linkedin").value;
  const github = document.getElementById("github").value;
  const skills = document.getElementById("skills").value.split(",").map(s => s.trim()).filter(Boolean);
  const projects = document.getElementById("projects").value.split("\n").filter(Boolean);
  const experience = document.getElementById("experience").value.split("\n").filter(Boolean);
  const education = document.getElementById("education").value.split("\n").filter(Boolean);

  let md = `# ${name}\n\n`;
  md += `**Email:** ${email}\n\n`;
  if (linkedin) md += `**LinkedIn:** ${linkedin}\n\n`;
  if (github) md += `**GitHub:** ${github}\n\n`;

  if (skills.length) {
    md += `## Skills\n- ${skills.join("\n- ")}\n\n`;
  }

  if (projects.length) {
    md += `## Projects\n`;
    projects.forEach(p => md += `- ${p}\n`);
    md += `\n`;
  }

  if (experience.length) {
    md += `## Experience\n`;
    experience.forEach(e => md += `- ${e}\n`);
    md += `\n`;
  }

  if (education.length) {
    md += `## Education\n`;
    education.forEach(ed => md += `- ${ed}\n`);
    md += `\n`;
  }

  document.getElementById("output").value = md;
}

function copyMarkdown() {
  const output = document.getElementById("output");
  output.select();
  output.setSelectionRange(0, 99999); // for mobile
  navigator.clipboard.writeText(output.value);
  alert("Markdown copied to clipboard!");
}
