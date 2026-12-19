"use client";

import "./studio.css";
import Spotlight from "@/components/Spotlight/Spotlight";
import CTACard from "@/components/CTACard/CTACard";
import Footer from "@/components/Footer/Footer";
import React from "react";
import { optimizeImageUrl } from "@/lib/media-delivery";
import Copy from "@/components/Copy/Copy";
import { teamMembers } from "@/components/TeamCards/teamMembers.js";

const BRAND_FACTS = [
  { label: "Tagline", value: "We craft stories that people can taste." },
  {
    label: "Services",
    value: "Monthly / Project-Based Content Curation | Creative Direction | Shooting | Editing",
  },
  { label: "Personality", value: "Creative, Premium and Purposeful" },
  {
    label: "Audience",
    value: "Anyone and everyone wanting to enhance their presence on Instagram through content.",
  },
];

const Page = () => {
  return (
    <div className="studio-page">
      <section className="studio-header">
        <div className="container">
          <div className="studio-header-row">
            <Copy delay={0.8}>
              <h1>
                We are <span className="studio-brand-text">Plated Stories</span>
              </h1>
            </Copy>
          </div>

          <div className="studio-header-row">
            <Copy delay={0.95}>
              <h1>a creative content agency</h1>
            </Copy>
          </div>
        </div>
      </section>

      <section className="studio-copy">
        <div className="container">
          <div className="studio-copy-img">
            <img src={optimizeImageUrl("/studio/studio-header.jpg", 1920)} alt="Plated Stories studio visual" decoding="async" fetchPriority="high" />
          </div>

          <div className="studio-facts">
            {BRAND_FACTS.map((fact) => (
              <div className="studio-fact" key={fact.label}>
                <Copy animateOnScroll={true}>
                  <p className="sm studio-fact-label">{fact.label}</p>
                </Copy>
                <Copy animateOnScroll={true}>
                  <p className="studio-fact-value">{fact.value}</p>
                </Copy>
              </div>
            ))}
          </div>

          {/* One Copy per paragraph, so each reveals as it scrolls in. A single
              trigger for the whole block staggered ~120 lines on phones, leaving
              the lower paragraphs blank for ~12s after the section arrived. */}
          <div className="studio-copy-body">
            <Copy animateOnScroll={true}>
              <p className="sm">About Us</p>
            </Copy>
            <Copy animateOnScroll={true}>
              <p className="lg">
                Plated Stories is a creative content agency specializing in
                visual storytelling for F&amp;B and lifestyle brands. From
                concept development and shoot planning to production, editing
                and content delivery, we manage the entire creative process
                end-to-end. Our work combines strategy, creativity and
                high-quality execution to create content that not only looks
                beautiful but also communicates a brand&rsquo;s identity,
                engages its audience and supports business growth. Whether
                it&rsquo;s a cafe, restaurant, home baker, jewellery brand or
                interior design studio, we help brands tell stories that people
                remember.
              </p>
            </Copy>
            <Copy animateOnScroll={true}>
              <p className="sm">Philosophy</p>
            </Copy>
            <Copy animateOnScroll={true}>
              <p className="lg">
                At Plated Stories, quality comes before everything else. In a
                fast-moving digital space where numbers often take priority, we
                believe that meaningful, high-quality content is what truly helps
                brands stand out and stay memorable. Every piece of content we
                create is designed with intention, creativity and attention to
                detail, ensuring that your brand feels authentic, visually
                compelling and unique.
              </p>
            </Copy>
            <Copy animateOnScroll={true}>
              <p className="lg">
                We value collaboration just as much as creativity. From
                understanding your vision to refining the final output, we work
                closely with every client to create content that not only looks
                exceptional but also connects with the right audience and leaves a
                lasting impact.
              </p>
            </Copy>
            <Copy animateOnScroll={true}>
              <p className="sm">Process</p>
            </Copy>
            <Copy animateOnScroll={true}>
              <p className="lg">
                Our process is simple, strategic and seamless. We begin by
                understanding your brand&rsquo;s identity, aesthetics, goals and
                requirements following which we create a customized content deck
                with concepts, references and planned deliverables. Once approved,
                we schedule a dedicated shoot day to efficiently capture all the
                content required for the month.
              </p>
            </Copy>
            <Copy animateOnScroll={true}>
              <p className="lg">
                After production, our team handles the complete editing and
                post-production process, delivering finalized content within 5&ndash;7
                business days. For brands looking for end-to-end support, we also
                assist with content planning, scheduling and social media
                management.
              </p>
            </Copy>
            <Copy animateOnScroll={true}>
              <p className="sm">Expertise</p>
            </Copy>
            <Copy animateOnScroll={true}>
              <p className="lg">
                What sets Plated Stories apart is our ability to combine
                aesthetics, storytelling, strategy and brand growth. We stay
                updated with evolving trends, consumer behavior and
                platform-specific content formats, allowing us to create content
                that feels fresh, relevant and tailored to each brand&rsquo;s
                identity rather than simply following trends for the sake of it.
              </p>
            </Copy>
            <Copy animateOnScroll={true}>
              <p className="lg">
                Beyond creating visually appealing content, we focus on helping
                brands build a stronger digital presence, deeper audience
                connection and long-term growth. Every piece of content is created
                with purpose - balancing creativity, strategy and impact to
                ensure that it contributes meaningfully to the brand&rsquo;s
                overall image and growth.
              </p>
            </Copy>
            <Copy animateOnScroll={true}>
              <p className="sm">Industries</p>
            </Copy>
            <Copy animateOnScroll={true}>
              <p className="lg">
                We have worked with brands across a wide range of industries,
                creating content tailored to their unique identity and audience.
                Our experience includes food &amp; beverage, restaurants &amp;
                hospitality, fashion, jewellery, watches &amp; accessories,
                interior design, lifestyle and consumer brands.
              </p>
            </Copy>
          </div>
        </div>
      </section>

      <section className="studio-team" aria-labelledby="studio-team-title">
        <div className="container">
          <div className="studio-team-head">
            <Copy animateOnScroll={true}>
              <p className="sm studio-team-eyebrow">The People</p>
            </Copy>
            <Copy animateOnScroll={true}>
              <h2 id="studio-team-title">Behind the Stories</h2>
            </Copy>
          </div>

          <div className="studio-team-list">
            {teamMembers.map((member, index) => (
              <article className="studio-team-item" key={member.id}>
                <div className="studio-team-meta">
                  <Copy animateOnScroll={true}>
                    <p className="sm studio-team-index">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                  </Copy>
                  <Copy animateOnScroll={true}>
                    <h3 className="studio-team-name">{member.name}</h3>
                  </Copy>
                  {member.role ? (
                    <Copy animateOnScroll={true}>
                      <p className="sm studio-team-role">{member.role}</p>
                    </Copy>
                  ) : null}
                </div>

                <div className="studio-team-bio">
                  {(member.paragraphs ?? [member.description]).map(
                    (paragraph, pIndex) => (
                      <Copy animateOnScroll={true} key={pIndex}>
                        <p className="lg">{paragraph}</p>
                      </Copy>
                    )
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Spotlight />

      <CTACard />

      <Footer />
    </div>
  );
};

export default Page;
