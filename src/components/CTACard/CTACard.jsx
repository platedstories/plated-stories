"use client";
import "./CTACard.css";
import Button from "../Button/Button";
import { MdArticle } from "react-icons/md";
import Copy from "../Copy/Copy";

const CTACard = () => {
  return (
    <section className="cta">
      <div className="container">
        <div className="cta-card">
          <div className="cta-card-copy">
            <div className="cta-card-col">
              <Copy animateOnScroll={true}>
                <h3>Why Plated Stories</h3>
              </Copy>
            </div>

            <div className="cta-card-col">
              <Copy animateOnScroll={true}>
                <p>
                  In a world overflowing with content, numbers alone aren&rsquo;t
                  enough. At Plated Stories, we combine premium production with
                  strategic storytelling to create content that resonates with
                  audiences and aligns with business goals.
                </p>

                <p>
                  We don&rsquo;t believe in creating content for the sake of
                  posting, we focus on crafting stories that build communities,
                  strengthen brand identity and drive meaningful engagement.
                </p>

                <p>
                  Every project is approached with creativity, attention to
                  detail and a commitment to delivering work that reflects the
                  unique essence of the brand.
                </p>
              </Copy>

              <Button
                animateOnScroll={true}
                delay={0.25}
                variant="light"
                icon={MdArticle}
                href="/about"
              >
                About the studio
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTACard;
