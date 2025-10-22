import Layout from "../components/Layout";
import Link from "next/link";

export default function Home() {
  return (
    <Layout>
      <section className="text-center">
        <h1 className="text-4xl font-bold mb-4">Hi, I'm Mujahid Siyam 👋</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          A software engineer and AI/ML specialist with expertise in DevSecOps
          practices, architecting secure, scalable machine learning solutions
          that drive innovation. I specialize in building intelligent systems
          with integrated security throughout the development lifecycle,
          combining cutting-edge AI technologies with robust DevSecOps
          frameworks. As a musician, I bring creative problem-solving and
          artistic perspective to technical challenges. Passionate about
          advancing the intersection of artificial intelligence, security, and
          software engineering to create impactful, resilient systems.
        </p>
        <div className="mt-6">
          <Link
            href="/blog"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Visit My Blog
          </Link>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold mb-4">Selected Projects</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 border rounded bg-white dark:bg-gray-800">
            <h3 className="font-semibold">Project A</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Description of project A.
            </p>
          </div>
          <div className="p-4 border rounded bg-white dark:bg-gray-800">
            <h3 className="font-semibold">Project B</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Description of project B.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
