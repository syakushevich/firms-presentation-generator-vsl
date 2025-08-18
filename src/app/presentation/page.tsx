"use client"
import React, { useEffect } from "react"
import cs from '../presentation.module.css'

export default function Presentation() {
  useEffect(() => {
    // This useEffect will run on the client side
    // and remove the "dark" class from the <html> element.
    document.documentElement.classList.remove("dark")
  }, [])

  return (
    <>
      <div className={cs.root}>
        <div className={cs.videoContainer}>
          <video className={cs.video} controls>
            <source src="/assets/xxx.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        <div className={cs.buttonContainer}>
          <a
            href="https://calendly.com/sergeyayya/30min"
            target="_blank"
            rel="noopener noreferrer"
            className={cs.calendlyButton}
          >
            Schedule a Meeting
          </a>
        </div>

        <h2 className={cs.tldrHeading}>tldr;</h2>
        <p className={cs.tldrSummary}>
          I propose to build, <strong className={cs.boldText}>for free</strong>,
          AI-automated, client-specific project presentations.
        </p>
        <p className={cs.tldrHypothesis}>
          The hypothesis is that this should significantly increase your
          lead-to-client conversion rate.
        </p>

        <h3 className={cs.presentationIncludesHeading}>
          The presentation could include (we can discuss what you want, it&apos;s
          just a draft):
        </h3>
        <ul className={cs.presentationDetailsList}>
          <li>Detailed costs for each employee and their individual details.</li>
          <li>A clear, proposed timeline for the project.</li>
          <li>
            The full tech stack, with clear reasoning for the selection of each
            technology and the role of each employee.
          </li>
        </ul>
      </div>
    </>
  )
}