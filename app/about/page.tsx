import Image from "next/image";

export default function About() {
  const skills = [
    "JavaScript",
    "TypeScript",
    "Python",
    "Java",
    "PHP",
    "C#",
    "React",
    "Next.js",
    "Angular",
    "React Native",
    "Django",
    "PostgreSQL",
    "MySQL",
    "Git & GitHub",
  ];

  return (
    <main className="bg-page text-slate-900 flex-1">
      <div className="max-w-5xl mx-auto px-8 py-16">
        <h1 className="text-4xl font-bold mb-8">About Me</h1>

        {/* Introduction */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-blue-600 mb-4">
            Who I Am
          </h2>

          <p className="text-lg text-slate-600 leading-relaxed">
            I am a Computer Science student at North Dakota State University
            with an interest in software engineering, web development, and
            mobile application development. I enjoy working on projects that
            challenge me to learn new technologies and improve my
            problem-solving skills.
          </p>
        </section>

        {/* Mission Statement */}
        <section className="bg-white border-l-4 border-blue-600 p-8 rounded-lg shadow-sm mb-12">
          <h2 className="text-2xl font-semibold mb-4">My Mission</h2>

          <p className="text-lg text-slate-600 leading-relaxed">
            As a Computer Science student at North Dakota State University, my
            goal is to become a software engineer who develops applications that
            solve real-world problems. I enjoy learning new technologies and
            challenging myself to understand how different software systems
            work. Through my coursework and personal projects, I have developed
            an interest in web development, mobile applications, and database
            management. I value teamwork, creativity, problem-solving, and
            continuous learning. My mission is to continue improving my
            technical skills and use the knowledge I gain to develop reliable,
            accessible, and user-friendly software that makes everyday tasks
            easier for individuals and businesses.
          </p>
        </section>

        {/* Education */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-blue-600 mb-4">
            Education
          </h2>

          <div className="bg-white p-6 rounded-lg shadow-sm flex flex-col sm:flex-row sm:items-center gap-6">
            <Image
              src="/NDSUlogo.jpeg"
              alt="North Dakota State University logo"
              width={236}
              height={147}
              className="h-auto w-30 shrink-0"
            />
            <div>
            <h3 className="text-xl font-bold">North Dakota State University</h3>

            <p className="text-slate-600 mt-2">
              Bachelor of Science in Computer Science
            </p>

            <p className="text-slate-500 mt-2">
              Expected Graduation: December 2027
            </p>

            <p className="text-slate-500">Fargo, North Dakota</p>
            </div>
          </div>
        </section>

        {/* Technical Skills */}
        <section>
          <h2 className="text-2xl font-semibold text-blue-600 mb-6">
            Technical Skills
          </h2>

          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="bg-blue-100 text-blue-800 px-4 py-2 rounded-lg"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
