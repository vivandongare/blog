import { Component } from '@angular/core';

@Component({
  selector: 'app-about-profile',
  standalone: true,
  template: `
    <section class="about about--standalone" id="about">
      <div class="container">
        <div class="section-header">
          <p class="eyebrow">ABOUT</p>
        </div>
        <div class="about-content">
          <figure class="about-portrait">
            <img src="SundarSingh.jfif" alt="Sundar Singh" />
          </figure>
          <div class="about-text">
            <h1>An operator's perspective on mining, technology and real-world value.</h1>
            <p>
              Most mining projects measure success in tonnes. Earlier in my career I measured it
              by something harder to fake: whether the community actually wanted the mine next
              door. In 2005, in Goa, I designed and implemented India's first
              community-participatory mining model. It taught me that the numbers people lead
              with rarely decide whether something survives.
            </p>
            <p>
              That lesson followed me. I scaled an open-pit coal operation from 1 to 8 Mtpa in a
              year. I took a 0.6 Mtpa gold mine and plant from exploration to commissioning. I
              built an iron-making plant from concept to execution and developed siting and
              strategy for integrated steelmaking. Each taught me the same thing: output is set
              by the weakest link, and it is rarely the one on the slide.
            </p>
            <p>
              From 2019 to 2025, I was Chief Technology Officer at VIMSON Group, where I co-built
              Prospect Innovation, a platform for evaluating and integrating emerging mining
              technologies. Today, through Sundar Singh Advisory, I apply the same operator's
              lens to the claims investors and miners are asked to believe: more than 100 mineral
              assets and over 500 deep-tech and mining startups so far.
            </p>
            <p>
              That is where the sharpest questions come from. Is this a technology that resolves
              a constraint, or one that optimises something that was never the bottleneck? A
              valuable insight often starts with a question nobody in the room has asked.
            </p>
            <section class="about-details" aria-labelledby="credentials-heading">
              <h3 id="credentials-heading">Credentials</h3>
              <ul>
                <li>PhD, Mining Engineering, IIT (ISM) Dhanbad; BE (Mining), College of Engineering, Guindy</li>
                <li>First Class Manager's Certificate of Competency (DGMS); QMS Lead Auditor (CII)</li>
                <li>Fellow, Mining Engineers Association of India</li>
                <li>Fellow, Institution of Engineers (India)</li>
                <li>Member, AusIMM</li>
                <li>Collaborating Partner, Just Transition Research Centre, IIT Kanpur</li>
                <li>Contributor to NITI Aayog and industry consultations on India's Critical Minerals Mission</li>
              </ul>
            </section>
            <section class="about-details" aria-labelledby="career-heading">
              <h3 id="career-heading">Career at a glance</h3>
              <div class="about-career-scroll">
                <ol class="about-career">
                  <li>
                    <div class="career-stop-card">
                      <time>2025 – present</time>
                      <span>Sundar Singh Advisory</span>
                      <span class="career-position">Metals Strategist</span>
                    </div>
                  </li>
                  <li>
                    <div class="career-stop-card">
                      <time>2019 – 2025</time>
                      <span>VIMSON Group</span>
                      <span class="career-position">Chief Technology Officer</span>
                    </div>
                  </li>
                  <li>
                    <div class="career-stop-card">
                      <time>2016 – 2019</time>
                      <span>Geomysore Services</span>
                      <span class="career-position">Chief Operating Officer</span>
                    </div>
                  </li>
                  <li>
                    <div class="career-stop-card">
                      <time>2015 – 2016</time>
                      <span>Sarda Mines (JSPL)</span>
                      <span class="career-position">Unit Head &amp; Vice President – Mines</span>
                    </div>
                  </li>
                  <li>
                    <div class="career-stop-card">
                      <time>2014 – 2015</time>
                      <span>Aditya Birla Group</span>
                      <span class="career-position">Assistant Vice President &amp; Head – Operations</span>
                    </div>
                  </li>
                  <li>
                    <div class="career-stop-card">
                      <time>1997 – 2014</time>
                      <span>V.M. Salgaocar &amp; Bro.</span>
                      <span class="career-position">Assistant Manager to Deputy General Manager</span>
                    </div>
                  </li>
                  <li>
                    <div class="career-stop-card">
                      <time>1994 – 1997</time>
                      <span>V.S. Dempo &amp; Co.</span>
                      <span class="career-position">Mining Engineer</span>
                    </div>
                  </li>
                </ol>
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .about--standalone {
        padding: 20px 0 70px;
      }

      .about--standalone .section-header {
        margin-bottom: 42px;
        text-align: left;
      }

      .about--standalone .section-header .eyebrow {
        margin-bottom: 12px;
        color: var(--accent);
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 2px;
      }

      .about--standalone .about-text h1 {
        max-width: 760px;
        margin: 0 auto 24px;
        color: var(--deep-blue);
        font-size: clamp(28px, 4vw, 40px);
        line-height: 1.1;
        text-align: center;
      }

      .about-details {
        margin-top: 38px;
      }

      .about-details h3 {
        margin-bottom: 16px;
      }

      .about-details ul {
        display: grid;
        gap: 12px;
        padding-left: 22px;
      }

      .about-career {
        position: relative;
        display: grid;
        grid-template-columns: 1fr;
        gap: 0;
        max-width: 900px;
        margin: 0;
        padding: 0;
        list-style: none;
      }

      .about-career::before {
        position: absolute;
        top: 8px;
        bottom: 8px;
        left: 50%;
        width: 2px;
        transform: translateX(-50%);
        background: var(--accent);
        content: '';
      }

      .about-career li {
        position: relative;
        display: flex;
        justify-content: flex-end;
        min-width: 0;
        width: 50%;
        padding-bottom: 4px;
      }

      .about-career li:nth-child(even) {
        margin-left: auto;
        justify-content: flex-start;
      }

      .about-career li:last-child {
        padding-bottom: 0;
      }

      .about-career li::before {
        position: absolute;
        top: 14px;
        left: 100%;
        width: 10px;
        height: 10px;
        transform: translateX(-50%);
        border: 2px solid var(--surface);
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 0 1px var(--accent);
        content: '';
      }

      .about-career li::after {
        flex: 0 0 28px;
        align-self: flex-start;
        margin-top: 19px;
        border-top: 1px solid var(--accent);
        content: '';
      }

      .about-career li:nth-child(even)::after {
        order: -1;
      }

      .about-career li:nth-child(even)::before {
        left: 0;
      }

      .career-stop-card {
        display: flex;
        flex-direction: column;
        gap: 2px;
        width: fit-content;
        max-width: calc(100% - 28px);
        padding: 6px 12px 7px;
        border: 1px solid var(--border);
        border-left: 3px solid var(--accent);
        border-radius: 4px;
        background: var(--surface);
        font-size: 13px;
        line-height: 1.4;
        text-align: center;
        transition:
          transform 0.2s ease,
          box-shadow 0.2s ease,
          border-color 0.2s ease;
      }

      .about-career li:nth-child(odd) .career-stop-card {
        width: 274px;
        border-right: 3px solid var(--accent);
        border-left: 1px solid var(--border);
      }

      .about-career li:nth-child(even) .career-stop-card {
        width: 284px;
      }

      .career-stop-card:hover {
        transform: translateY(-2px);
        border-color: var(--accent);
        box-shadow: 0 5px 14px rgba(11, 31, 58, 0.1);
      }

      .career-stop-card time {
        color: var(--accent);
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.5px;
      }

      .career-stop-card span {
        color: var(--deep-blue);
        font-size: 13px;
        font-weight: 600;
      }

      .career-stop-card .career-position {
        color: var(--muted);
        font-size: 12px;
        font-weight: 500;
      }

      @media (max-width: 900px) {
        .about-career-scroll {
          overflow: visible;
        }

        .about-career {
          grid-template-columns: 1fr;
        }
      }

      @media (max-width: 768px) {
        .about--standalone {
          padding-top: 32px;
        }
      }

      @media (max-width: 600px) {
        .about-career {
          max-width: none;
          padding-left: 34px;
        }

        .about-career::before {
          left: 12px;
          transform: none;
        }

        .about-career li::before {
          left: -30px;
          transform: none;
        }

        .about-career li:nth-child(even)::before {
          left: -30px;
        }

        .about-career li::after {
          display: none;
        }

        .career-stop-card,
        .about-career li:nth-child(odd) .career-stop-card,
        .about-career li:nth-child(even) .career-stop-card {
          width: 100%;
          max-width: none;
          margin-left: 0;
        }

        .about-career li:nth-child(odd) .career-stop-card {
          border-right: 1px solid var(--border);
          border-left: 3px solid var(--accent);
        }

        .about-career li,
        .about-career li:nth-child(even) {
          width: 100%;
          margin-left: 0;
          justify-content: flex-start;
        }

        .career-stop-card {
          padding: 8px 10px;
        }
      }
    `,
  ],
})
export class AboutProfileComponent {}
