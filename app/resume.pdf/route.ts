import { education, experience, projects, resumeHeadline, resumeSummary, skills } from "@/lib/resume-content";

function escapePdfText(value: string) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function buildResumePdf() {
  const navy = "0.086 0.125 0.200 rg";
  const blue = "0.141 0.369 0.710 rg";
  const gray = "0.310 0.369 0.451 rg";
  const black = navy;
  const commands: string[] = [];

  function text(
    x: number,
    y: number,
    size: number,
    value: string,
    font = "F1",
    color = black,
  ) {
    commands.push(
      `${color}\nBT /${font} ${size} Tf 1 0 0 1 ${x} ${y} Tm (${escapePdfText(value)}) Tj ET`,
    );
  }

  function line(
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    width = 0.6,
    color = "0.72 0.78 0.84 RG",
  ) {
    commands.push(`${color}\n${width} w\n${x1} ${y1} m ${x2} ${y2} l S`);
  }

  function paragraph(
    y: number,
    lines: string[],
    size = 8.8,
    x = 50,
    lineHeight = 10.2,
    font = "F1",
    color = black,
  ) {
    lines.forEach((value, index) =>
      text(x, y - index * lineHeight, size, value, font, color),
    );
    return y - lines.length * lineHeight;
  }

  function wrap(value: string, limit = 104) {
    const lines: string[] = [];
    for (const word of value.split(" ")) {
      const last = lines.length - 1;
      if (last < 0 || lines[last].length + word.length + 1 > limit) lines.push(word);
      else lines[last] += " " + word;
    }
    return lines;
  }

  function section(y: number, value: string) {
    text(45, y, 10.5, value.toUpperCase(), "F2", blue);
    line(45, y - 4, 567, y - 4);
    return y - 18;
  }

  text(45, 750, 21, "Rebecca Aaland", "F2");
  text(45, 732, 11.5, resumeHeadline, "F2", blue);
  text(45, 715, 9.5, "Rochester, Minnesota   |   rebecca@rebeccaiaaland.com   |   rebeccaiaaland.com/portfolio", "F1", gray);
  text(45, 702, 9.5, "github.com/reaaland   |   linkedin.com/in/rebecca-aaland-494169411   |   Open to remote work", "F1", gray);
  let y = paragraph(680, wrap(resumeSummary), 9.6, 45, 12);
  y = section(y - 9, "Professional experience");
  for (const job of experience) {
    text(45, y, 10, job.organization + "  /  " + job.title, "F2");
    text(473, y, 9, job.dates, "F1", gray);
    y = paragraph(y - 13, wrap(job.detail), 9.5, 45, 11.6) - 7;
  }
  y = section(y - 2, "Selected applications");
  for (const project of projects) {
    text(45, y, 10, project.title, "F2");
    text(165, y, 9, "rebeccaiaaland.com" + project.path, "F1", gray);
    y = paragraph(y - 13, wrap(project.detail), 9.5, 45, 11.6) - 7;
  }
  y = section(y - 2, "Skills");
  y = paragraph(y, skills, 9.5, 45, 12);
  y = section(y - 8, "Education and training");
  paragraph(y, education, 9.5, 45, 12);

  const stream = `${commands.join("\n")}\n`.replace(/[^\x20-\x7e\n]/g, "?");
  const objects: string[] = [];
  objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  objects[2] = "<< /Type /Pages /Kids [3 0 R] /Count 1 >>";
  objects[3] =
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>";
  objects[4] = `<< /Length ${stream.length} >>\nstream\n${stream}endstream`;
  objects[5] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";
  objects[6] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>";

  let pdf = "%PDF-1.4\n";
  const offsets = [0];

  for (let index = 1; index < objects.length; index += 1) {
    offsets[index] = pdf.length;
    pdf += `${index} 0 obj\n${objects[index]}\nendobj\n`;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length}\n0000000000 65535 f \n`;
  for (let index = 1; index < objects.length; index += 1) {
    pdf += `${String(offsets[index]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return new TextEncoder().encode(pdf);
}

export function GET() {
  return new Response(buildResumePdf(), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition":
        'inline; filename="Rebecca_Aaland_Resume.pdf"',
      "Cache-Control": "public, max-age=0, must-revalidate",
      "X-Robots-Tag": "noindex, noarchive",
    },
  });
}
