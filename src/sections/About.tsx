import { useScrollReveal } from '../hooks/useScrollReveal';

export default function About() {
  const sectionRef = useScrollReveal<HTMLElement>({
    y: 40,
    duration: 1,
    clipPath: true,
    start: 'top 80%',
    children: '.reveal-heading',
  });

  const imageRef = useScrollReveal<HTMLDivElement>({
    y: 0,
    x: -40,
    duration: 1,
    scale: 0.95,
    start: 'top 80%',
  });

  const textRef = useScrollReveal<HTMLDivElement>({
    y: 30,
    duration: 0.8,
    stagger: 0.15,
    start: 'top 80%',
    children: '.reveal-para',
  });

  const factsRef = useScrollReveal<HTMLDivElement>({
    y: 20,
    duration: 0.6,
    stagger: 0.1,
    start: 'top 80%',
    children: '.reveal-fact',
  });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative"
      style={{ padding: 'var(--section-padding)' }}
    >
      <div
        className="mx-auto"
        style={{
          maxWidth: 'var(--container-max)',
          padding: '0 var(--container-padding)',
        }}
      >
        <p
          className="font-medium uppercase mb-4"
          style={{
            fontSize: '12px',
            color: 'var(--text-tertiary)',
            letterSpacing: '0.08em',
          }}
        >
          ABOUT ME
        </p>

        <h2
          className="reveal-heading font-semibold mb-8 md:mb-12"
          style={{
            fontSize: 'clamp(28px, 4vw, 48px)',
            lineHeight: 1.2,
            color: 'var(--text-primary)',
            maxWidth: '600px',
          }}
        >
          Driven by curiosity. Focused on craft.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-[0.4fr_0.6fr] gap-10 md:gap-16">
          {/* Portrait */}
          <div ref={imageRef} className="md:sticky md:top-[120px] self-start">
            <div
              className="overflow-hidden"
              style={{
                borderRadius: 'var(--card-radius)',
                border: '1px solid var(--border)',
                boxShadow: '0 4px 24px var(--shadow-color)',
              }}
            >
              <img
                src="/images/portrait.jpg"
                alt="Anjeela Maharjan portrait"
                className="w-full object-cover"
                style={{ aspectRatio: '3/4', maxHeight: '480px' }}
                loading="lazy"
              />
            </div>
          </div>

          {/* Bio Text */}
          <div ref={textRef} className="flex flex-col gap-5">
            <p
              className="reveal-para"
              style={{
                fontSize: '16px',
                lineHeight: 1.7,
                color: 'var(--text-secondary)',
              }}
            >
              I'm Anjeela Maharjan, a BCA student at Tribhuvan University in Nepal with a deep passion for mobile application development. My journey into tech started with a Pre-Diploma in Computer Engineering from CTEVT, and I've been building on that foundation ever since.
            </p>
            <p
              className="reveal-para"
              style={{
                fontSize: '16px',
                lineHeight: 1.7,
                color: 'var(--text-secondary)',
              }}
            >
              Currently, I'm channeling my energy into React Native — learning to build performant, beautiful mobile apps that people actually enjoy using. My background in React, TypeScript, and Laravel gives me a solid full-stack perspective on every project I touch.
            </p>
            <p
              className="reveal-para"
              style={{
                fontSize: '16px',
                lineHeight: 1.7,
                color: 'var(--text-secondary)',
              }}
            >
              Beyond the code, I'm a quick learner, a creative problem solver, and someone who genuinely believes that great software is born at the intersection of technical skill and human-centered design. I'm seeking a React Native internship where I can contribute, learn from experienced mentors, and grow into the mobile developer I aspire to become.
            </p>

            {/* Quick Facts */}
            <div
              ref={factsRef}
              className="flex flex-wrap gap-8 mt-4"
            >
              {[
                { label: 'Location', value: 'Lalitpur, Nepal' },
                { label: 'Education', value: 'BCA, Tribhuvan University' },
                { label: 'Status', value: 'Open to Internship' },
                { label: 'Focus', value: 'React Native' },
              ].map((fact) => (
                <div key={fact.label} className="reveal-fact">
                  <p
                    className="font-medium uppercase"
                    style={{
                      fontSize: '12px',
                      color: 'var(--text-tertiary)',
                      letterSpacing: '0.08em',
                    }}
                  >
                    {fact.label}
                  </p>
                  <p
                    className="font-semibold mt-1"
                    style={{
                      fontSize: '18px',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
