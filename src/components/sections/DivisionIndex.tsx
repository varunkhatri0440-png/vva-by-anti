import { TransitionLink } from "@/motion/transitions/TransitionLink";
import { LineIcon } from "@/components/primitives/LineIcon";
import { Section } from "@/components/primitives/Section";
import {
  getDivisionSubpages,
  SERVICE_HUBS,
  type ServiceDivisionId,
} from "@/lib/data/services";

export function DivisionIndex({ id }: { id: ServiceDivisionId }) {
  const hub = SERVICE_HUBS[id];
  const pages = getDivisionSubpages(id);
  return (
    <Section
      surface={id === "architecture" ? "beige" : "white"}
      id={id === "interior-design" ? "interior-services" : id + "-services"}
      className="service-index"
    >
      <div className="paired">
        <div className="index-heading">
          <p className="kicker">{hub.title}</p>
          <h2>
            Explore <em>Services</em>
          </h2>
          <a
            className="quiet-link mt-6"
            href={`#${id === "interior-design" ? "interior" : id}-faq`}
          >
            FAQs &darr;
          </a>
        </div>
        <nav aria-label={hub.title + " services"}>
          {pages.map((page, i) => (
            <TransitionLink href={`/${id}/${page.slug}`} key={page.slug}>
              <small aria-hidden="true">{String(i + 1).padStart(2, "0")}</small>
              {page.title}
              <LineIcon name="arrow-up-right" className="size-6" />
            </TransitionLink>
          ))}
        </nav>
      </div>
    </Section>
  );
}
