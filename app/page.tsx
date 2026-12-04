import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import {
  amenities,
  cardImageSizes,
  courseImageSizes,
  courseOptionsByTitle,
  courses,
  formAnchor,
  links,
  resultImageSizes,
  results,
  reviews,
  routine,
  routineImageSizes,
  stats,
  why,
} from "../lib/content";
import { BadgeLink, ContactList, Heading, Photo } from "../components/shared";
import { Rail } from "../components/rail";
import LeadForm from "../components/lead-form";
import HeroVideo from "../components/hero-video";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <HeroVideo />
        <div className="container hero-inner">
          <h1><span>NDA Foundation</span> After Class 8</h1>
          <p>Turn your ambition into achievement with the right guidance and dedicated preparation</p>
          <a className="button inverse" href={formAnchor}>Get Details</a>
        </div>
      </section>
      <section className="stats tinted" aria-label="MKC in numbers">
        <dl className="container">{stats.map(([value, label]) => <div key={label}><dt>{value}</dt><dd>{label}</dd></div>)}</dl>
      </section>
      <section id="courses" className="section">
        <div className="container centred">
          <Heading eyebrow="OUR PROGRAMMES" title="Choose Your" accent="Course" subtitle="Pick the programme that fits your child's class and goals." />
          <div className="course-grid">
            {courses.map(([duration, title, desc, image, recommended]) => (
              <article key={title} className="card course">
                <div className="media"><Photo name={`course-${image}`} sizes={courseImageSizes} /><span className="duration">{duration}</span></div>
                <div className="card-body">
                  <div className="course-title"><h3>{title}</h3>{recommended && <span className="recommended">Recommended</span>}</div>
                  <p>{desc}</p>
                  <Link className="button" href={`/?course=${encodeURIComponent(courseOptionsByTitle[title])}${formAnchor}`}>Get Details</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section tinted why">
        <div className="container centred">
          <Heading eyebrow="THE DIFFERENCE WE MAKE" title="Why Choose" accent="MKC?" subtitle="Your One Stop Destination For Success!" />
          <div className="why-grid">{why.map(([title, desc, image]) => (
            <article className="card" key={title}>
              <div className="media"><Photo name={`why-${image}`} sizes={cardImageSizes} /></div>
              <div className="card-body"><h3>{title}</h3><p>{desc}</p></div>
            </article>
          ))}</div>
        </div>
      </section>
      <section className="section" id="hostel">
        <div className="container">
          <div className="hostel-panel tinted">
            <div>
              <Heading eyebrow="HOSTEL & SAFETY" title="A safe home" accent="away from home" />
              <ul className="amenities">
                {amenities.map(([icon, label, width, height]) => (
                  <li key={icon}>
                    <span className="amenity-icon">
                      <Image src={`/assets/icon-${icon}.svg`} alt="" width={width} height={height} />
                    </span>
                    {label}
                  </li>
                ))}
              </ul>
            </div>
            <div className="hostel-actions"><a className="button" href={links.campus}>Visit the campus</a><a href={links.hostel} target="_blank" rel="noopener noreferrer">Hostel facilities</a></div>
          </div>
        </div>
      </section>
      <section className="section tinted carousel-section" id="routine">
        <div className="container centred">
          <Heading eyebrow="A DAY ON CAMPUS" title="The Daily" accent="Routine" subtitle="A disciplined residential day, from morning PT to lights out, built for Class 9 to 12 aspirants." />
          <Rail label="Daily routine" routine>
            {routine.map(([title, desc, time, image], index) => (
              <article className="routine-card" key={title}>
                <div className="routine-media">
                  <Photo name={`routine-${image}`} sizes={routineImageSizes} />
                </div>
                <div className="routine-copy"><h3>{title}</h3><p>{desc}</p><p className={index >= 2 ? "strong" : undefined}>{time}</p></div>
              </article>
            ))}
          </Rail>
        </div>
      </section>
      <section className="section results carousel-section" id="results">
        <div className="container centred">
          <Heading eyebrow="SSB RECOMMENDED STUDENTS" title="Our" accent="Results" subtitle="Students recommended by the SSB for the National Defence Academy." />
          <Rail label="Results">{results.map(([title, number, image]) => (
            <article className="card result-card" key={title}>
              <div className="media"><Photo name={`result-${image}`} sizes={resultImageSizes} /></div>
              <div className="card-body"><BadgeLink href={links.results} label={<div><h3>{title}</h3><span className="result-meta">SSB recommended · NDA {number}</span></div>} /></div>
            </article>
          ))}</Rail>
        </div>
      </section>
      <section className="section tinted reviews carousel-section" id="testimonials">
        <div className="container centred">
          <Heading eyebrow={<><span className="eyebrow-desktop">OUR REVIEWS</span><span className="eyebrow-mobile">VIDEO REVIEWS</span></>} title="Parents &" accent="students" subtitle="Hear parents and students talk about life and learning at MKC." />
          <Rail label="Reviews">{reviews.map(([title, image]) => (
            <article className="card review-card" key={title}>
              <div className="media"><Photo name={image} sizes={cardImageSizes} /><Image className="play" src="/assets/icon-play.svg" width={64} height={64} alt="" /></div>
              <div className="card-body"><BadgeLink href={links.reviews} label={<h3>{title}</h3>} /></div>
            </article>
          ))}</Rail>
        </div>
      </section>
      <section className="section" id="enquiry">
        <div className="container enquiry">
          <div>
            <Heading eyebrow="GET IN TOUCH" title="Let's talk about your child's" accent="future" subtitle="Reach us directly, or send an enquiry and our team will get back to you." />
            <ContactList />
          </div>
          <Suspense><LeadForm /></Suspense>
        </div>
      </section>
    </main>
  );
}
