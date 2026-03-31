"use client";

import { useEffect, useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import SectionWrapper from "@/components/SectionWrapper";
import Image from "next/image";

export default function Home() {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffsetY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const tools = [
    { name: "AWS", icon: "/icons/aws.svg" },
    { name: "Docker", icon: "/icons/docker.svg" },
    { name: "Kubernetes", icon: "/icons/kubernetes.svg" },
    { name: "Terraform", icon: "/icons/terraform.svg" },
    { name: "Linux", icon: "/icons/linux.svg" },
    { name: "Prometheus", icon: "/icons/prometheus.svg" },
    { name: "Grafana", icon: "/icons/grafana.svg" },
    { name: "Git", icon: "/icons/git.svg" },
    { name: "GitHub", icon: "/icons/github.svg" },
    { name: "Go", icon: "/icons/go.svg" },
    { name: "Python", icon: "/icons/python.svg" },
    { name: "PHP", icon: "/icons/php.svg" },
    { name: "Node.js", icon: "/icons/nodejs.svg" },
    { name: "Next.js", icon: "/icons/nextjs.svg" },
    { name: "MySQL", icon: "/icons/mysql.svg" },
    { name: "PostgreSQL", icon: "/icons/postgresql.svg" },
    { name: "Postman", icon: "/icons/postman.svg" },
  ];

  return (
    <>
      {/* HERO */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center overflow-hidden"
      >
        <div
          className="grid md:grid-cols-2 items-center gap-12 w-full transition-transform duration-300"
          style={{
            transform: `scale(${1 + offsetY * 0.0002})`,
          }}
        >

          {/* LEFT TEXT */}
          <div
            className="transition-transform ease-out"
            style={{
              transform: `translateY(${offsetY * -0.05}px)`,
            }}
          >
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              DevSecOps &{" "}
              <span className="gradient-text">
                Cloud Engineer
              </span>
            </h1>

            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-xl">
              I design and build secure, scalable cloud infrastructure,
              automate CI/CD pipelines, and harden systems for
              production-grade reliability.
            </p>

            <div className="mt-8">
              <a
                href="#projects"
                className="glass-btn px-8 py-3 rounded-xl font-semibold inline-block"
              >
                View My Work
              </a>
            </div>
          </div>

          {/* IMAGE */}
          <div className="relative flex justify-center items-center">

            <div className="absolute w-130 h-130 rounded-full border-8 border-transparent border-t-blue-500 border-r-purple-500 animate-spin-slow" />
            <div className="absolute w-117.5 h-117.5 rounded-full border-8 border-transparent border-b-blue-400 border-l-indigo-400 animate-spin-reverse" />
            <div className="absolute w-105 h-105 rounded-full border-4 border-transparent border-t-purple-400 border-r-blue-300 animate-spin-slow" />

            <div
              className="absolute w-95 h-95 rounded-full bg-blue-500/20 blur-3xl transition-all duration-300"
              style={{
                transform: `scale(${1 + offsetY * 0.0005})`,
                opacity: 0.4 + offsetY * 0.0003,
              }}
            />

            <div
              className="relative z-10 w-72 md:w-80 transition-transform ease-out"
              style={{
                transform: `translateY(${offsetY * 0.08}px)`,
              }}
            >
              <Image
                src="/azaz.png"
                alt="Azaz Asfali Yasa"
                width={400}
                height={400}
                priority
                className="object-contain"
              />
            </div>

          </div>
        </div>
      </section>

      {/* ENGINEERING PHILOSOPHY */}
      <section className="py-24">
        <SectionWrapper>

          <div className="p-10 rounded-2xl border bg-linear-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 hover:shadow-xl transition">

            <h2 className="text-3xl font-bold mb-6">
              Engineering Philosophy
            </h2>

            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              My engineering approach focuses on building secure,
              scalable, and automated infrastructure. I specialize
              in DevSecOps practices, cloud-native architecture,
              and infrastructure as code to deliver reliable
              production systems.
            </p>

            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              While my primary expertise lies in DevSecOps and
              cloud engineering, I also build backend services
              and modern frontend interfaces to support
              full-stack system development.
            </p>

          </div>

        </SectionWrapper>
      </section>

      {/* CORE EXPERTISE */}
      <section id="expertise" className="py-24">
        <SectionWrapper>

          <h2 className="text-3xl font-bold mb-12">
            Core Expertise
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            {[
              ["Cloud Architecture","Designing scalable cloud infrastructure"],
              ["Infrastructure as Code","Automated provisioning with Terraform"],
              ["CI/CD Automation","Secure automated pipelines"],
              ["Security Hardening","System and container security"]
            ].map(([title,desc])=>(
              <div key={title} className="p-6 border rounded-xl hover:-translate-y-1 hover:shadow-lg transition">
                <h3 className="text-xl font-semibold mb-3">{title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{desc}</p>
              </div>
            ))}

          </div>
        </SectionWrapper>
      </section>

      {/* TECHNOLOGY STACK */}
      <section className="py-24">
        <SectionWrapper>

          <h2 className="text-3xl font-bold mb-12">
            Technology Stack
          </h2>

          <div className="grid md:grid-cols-4 gap-8">

            {[
              ["Cloud & Infrastructure",["AWS","Terraform","Linux","Nginx"]],
              ["DevOps & Observability",["Docker","Kubernetes","GitHub Actions","Prometheus","Grafana"]],
              ["Security",["Trivy","Fail2Ban","UFW","OpenSSL"]],
              ["Development",["Node.js","Python","Next.js","React","PostgreSQL"]],
            ].map(([title,list])=>(
              <div key={title as string} className="p-6 border rounded-xl hover:-translate-y-1 hover:shadow-lg transition">
                <h3 className="font-semibold mb-4">{title}</h3>
                <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                  {(list as string[]).map(item=>(
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}

          </div>
        </SectionWrapper>
      </section>

      {/* TOOLS */}
      <section id="tools" className="py-24">
        <SectionWrapper>

          <h2 className="text-3xl font-bold mb-12">
            Tools & Technologies
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">

            {tools.map((tool)=>(
              <div key={tool.name}
                className="p-6 border rounded-xl flex flex-col items-center hover:-translate-y-1 hover:shadow-lg transition"
              >

                <Image
                  src={tool.icon}
                  alt={tool.name}
                  width={40}
                  height={40}
                  className="drop-shadow-md"
                />

                <p className="mt-3 text-sm font-medium">
                  {tool.name}
                </p>

              </div>
            ))}

          </div>

        </SectionWrapper>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-24">
        <SectionWrapper>

          <h2 className="text-3xl font-bold mb-12">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            <ProjectCard
              title="Secure CI/CD Pipeline"
              description="Automated pipeline with container scanning and cloud deployment."
              tech={["GitHub Actions","Docker","Trivy","AWS"]}
              github="#"
            />

            <ProjectCard
              title="Cloud Infrastructure Automation"
              description="Provisioned scalable infrastructure using Terraform."
              tech={["Terraform","AWS","Prometheus","Grafana"]}
              github="#"
            />

            <ProjectCard
              title="Hardened Linux Server"
              description="Production-ready Linux security configuration."
              tech={["Linux","UFW","Fail2Ban"]}
              github="#"
            />

            <ProjectCard
              title="Containerized Backend Service"
              description="Node.js backend deployed with Docker and Nginx."
              tech={["Node.js","Docker","PostgreSQL","Nginx"]}
              github="#"
            />

          </div>
        </SectionWrapper>
      </section>

      {/* CONTACT */}
      <div className="border-t my-24" />

      <section id="contact" className="py-24">
        <SectionWrapper>

          <h2 className="text-3xl font-bold mb-8">
            Let’s Work Together
          </h2>

          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mb-8">
            I&apos;m open to DevSecOps, Cloud Engineering,
            and infrastructure-related opportunities.
          </p>

          <div className="flex flex-wrap gap-4">

            <a
              href="mailto:azazworks12@gmail.com"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:opacity-90 transition"
            >
              Email Me
            </a>

            <a
              href="https://github.com/azazasfaliyasa"
              target="_blank"
              className="px-6 py-3 border rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/azazasfaliyasa"
              target="_blank"
              className="px-6 py-3 border rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              LinkedIn
            </a>

          </div>

        </SectionWrapper>
      </section>
    </>
  );
}