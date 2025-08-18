"use client"
import React, { useEffect } from "react"

export default function Dashboard() {
  useEffect(() => {
    // This part tries to remove "dark" class from <html>
    // In Next.js, it's often better to manage themes using context or a theme provider.
    // If this is related to a specific Inertia.js setup, keep it.
    document.documentElement.classList.remove("dark")
  }, [])

  return (
    <>
      {/*
        <Head> from @inertiajs/react is primarily for Inertia.js apps.
        In Next.js App Router, you typically manage <head> content
        directly within layout.tsx or page.tsx using the built-in
        <title> or other meta tags, or by using the `metadata` export.
        If @inertiajs/react is providing a specific functionality here,
        ensure it's compatible with Next.js App Router.
      */}
      <div className="mx-auto w-[80%] px-4 pt-12 md:max-w-screen-lg">
        <h1 className="mb-12 text-center text-3xl font-bold">
          Project Overview
        </h1>

        {/* ---------- Summary block based on client brief ---------- */}
        <div className="mb-12 space-y-8 text-lg leading-relaxed">
          <div>
            <h2 className="mb-3 text-2xl font-bold">
              EBNLab Platform Evolution
            </h2>
            <p className="mb-4">
              We will execute a multi-faceted upgrade of the core EBNLab
              platform. The work is broken into three main packages, starting
              with immediate enhancements for existing users and followed by the
              phased rollout of advanced new features.
            </p>
            <ul className="list-inside list-disc space-y-3">
              <li>
                <strong className="font-semibold">Platform Enhancements:</strong>{" "}
                Address direct user feedback by improving the UX/UI, refining
                scoring algorithms with dynamic weighting, and adding new data
                visualizations for urgency and opportunity.
              </li>
              <li>
                <strong className="font-semibold">AI-Powered Features:</strong>{" "}
                Introduce a suite of tools to accelerate user workflows,
                including an AI assistant for generating and improving Need
                Statements, an Evidence Builder for importing and evaluating
                sources, and tools for clustering and sorting data.
              </li>
              <li>
                <strong className="font-semibold">
                  Reporting & Customization:
                </strong>{" "}
                Enhance the management dashboard for better tracking, improve
                data export capabilities for interoperability, and build a
                customization tool to manage features for different clients.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-2xl font-bold">
              EBNLite: A New Front-End for Needs Gathering
            </h2>
            <p className="mb-4">
              We will build EBNLite, a new, streamlined web application that
              serves as the primary intake funnel for the EBNLab ecosystem. It is
              designed for rapid, on-the-go needs gathering and will integrate
              seamlessly with the main platform.
            </p>
            <ul className="list-inside list-disc space-y-2">
              <li>
                <strong className="font-semibold">Simplified Intake:</strong>{" "}
                A clean interface for capturing raw needs (Problem, Population,
                Outcome) with options to add supporting images and links.
              </li>
              <li>
                <strong className="font-semibold">Triage & Promotion:</strong> A
                management interface with a stage-gate tool for clients to
                review, prioritize, and promote the best submissions into the
                main EBNLab workspace.
              </li>
              <li>
                <strong className="font-semibold">Shared Ecosystem:</strong>{" "}
                Utilizes the same user account system as EBNLab for a unified
                user experience and simplified management.
              </li>
            </ul>
          </div>
        </div>

        {/* Updated Tech Stack Section */}
        <div className="mb-12 mt-8 text-lg leading-relaxed">
          <h2 className="mb-4 text-2xl font-bold">Proposed Tech Stack</h2>
          <div className="space-y-6">
            <div>
              <h3 className="mb-3 text-xl font-semibold">EBNLab</h3>
              <ul className="list-inside list-disc space-y-2 pl-4">
                <li>
                  <strong className="font-semibold">
                    Backend & Database:
                  </strong>{" "}
                  Ruby on Rails with PostgreSQL. We will build upon your
                  existing, stable foundation, which allows for rapid
                  development of new features.
                </li>
                <li>
                  <strong className="font-semibold">Frontend:</strong> React.
                  It's the best choice for building the complex, interactive
                  dashboards and data visualizations this platform needs.
                </li>
                <li>
                  <strong className="font-semibold">AI & Machine Learning:</strong>{" "}
                  Python. It provides access to the best libraries for the AI
                  tasks you require, including evidence summarization and
                  pattern recognition.
                </li>
              </ul>
            </div>
            <div>
              <h3 className="mb-3 text-xl font-semibold">EBNLite</h3>
              <ul className="list-inside list-disc space-y-2 pl-4">
                <li>
                  <strong className="font-semibold">
                    Backend & Database:
                  </strong>{" "}
                  Ruby on Rails with PostgreSQL. It will share the same backend
                  as EBNLab. This is the most efficient approach, ensuring
                  seamless user accounts and data flow between the two apps.
                </li>
                <li>
                  <strong className="font-semibold">Frontend:</strong> Next.js
                  (React). This framework is perfect for building a fast, modern
                  web app that feels great to use on any device, from phones to
                  desktops.
                </li>
                <li>
                  <strong className="font-semibold">AI & Machine Learning:</strong>{" "}
                  Connects to the same Python-based AI services as EBNLab,
                  ensuring a consistent, intelligent ecosystem.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* New Time Estimates Section */}
        <div className="mb-12 mt-8 text-lg leading-relaxed">
          <h2 className="mb-4 text-2xl font-bold">Effort & Timeline Estimates</h2>
          <p className="mb-4">
            These estimates are measured in weeks and reflect the total effort required to
            deliver high-quality, production-ready features.
          </p>
          <ul className="space-y-4">
            <li>
              <strong className="font-semibold">
                Foundation & Discovery (4-7 weeks):
              </strong>{" "}
              This crucial first step involves our team deeply integrating with
              your existing codebase, setting up development environments, and
              getting to know the system. This phase allows us to implement a
              few small fixes immediately and, most importantly, architect a
              scalable system design and boilerplate for all subsequent
              features, ensuring future development is both fast and robust.
            </li>
            <li>
              <strong className="font-semibold">
                EBNLab - Platform Enhancements (2-3 weeks):
              </strong>{" "}
              This work package remains a top priority for a quick win. The
              estimate covers implementing the specified UX/UI fixes, scoring
              logic changes, and new visualizations, including thorough testing
              to ensure a seamless update for current users.
            </li>
            <li>
              <strong className="font-semibold">
                EBNLab - AI Feature Suite (16-20 weeks):
              </strong>{" "}
              This is the most significant investment and is broken down into
              several complex parts. Our estimate accounts for the full lifecycle
              of each AI feature: R&D, model fine-tuning, building secure APIs,
              and creating polished user interfaces. For example, building a
              production-grade RAG pipeline for the Evidence Builder alone is a
              multi-week task that requires rigorous testing for accuracy and
              performance.
            </li>
            <li>
              <strong className="font-semibold">
                EBNLab - Reporting & Customization (5-7 weeks):
              </strong>{" "}
              This estimate is expanded to reflect the complexity of the
              "Custom Builder." Creating a flexible, system-wide feature-flagging
              system that allows clients to toggle functionality requires careful
              backend architecture to prevent conflicts and ensure platform
              stability as new features are added.
            </li>
            <li>
              <strong className="font-semibold">
                EBNLite - New Application Build (7-8 weeks):
              </strong>{" "}
              This estimate reflects the effort to build a complete, standalone
              product from concept to launch. This includes front-end
              development, backend APIs for the stage-gate and management tools,
              and comprehensive testing across mobile and desktop devices to
              ensure a polished user experience, even though the wireframes are
              advanced.
            </li>
          </ul>
        </div>

        {/* New Team Section */}
        <div className="mb-12 mt-8 text-lg leading-relaxed">
          <h2 className="mb-4 text-2xl font-bold">The Right Team for the Job</h2>
          <p className="mb-4">
            To deliver this project successfully, we have assembled a lean,
            expert team of one Machine Learning Engineer and two Full-Stack
            Developers. This isn't just a random assignment; we specifically
            matched their skills to your project's needs.
          </p>
          <p>
            Our developers have direct experience working with the exact tech
            stack we've proposed—Ruby on Rails, React, and Python for AI. More
            importantly, they have a proven track record of building and scaling
            products for startups like yours. They understand the need to move
            quickly, build robustly, and focus on what matters most to users.
            This team has the precise blend of skills needed to enhance your
            core platform, build sophisticated AI features, and launch a new
            product efficiently.
          </p>
        </div>
      </div>
    </>
  )
}