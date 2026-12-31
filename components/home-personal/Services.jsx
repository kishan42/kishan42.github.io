import React from 'react';

function Services() {
  return (
    <section id="services" className="services-clas">
      <div className="container section-padding bord-bottom-grd pt-0">
        <div className="sec-head mb-80">
          <div className="d-flex align-items-center">
            <div>
              <h3 className="fw-600 fz-50 text-u d-rotate wow">
                <span className="rotate-text">
                  What <span className="fw-200">I do.</span>
                </span>
              </h3>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-4">
            <div className="item sub-bg md-mb30">
              <div className="icon-img-60 opacity-5 mb-40">
                <img src="/assets/imgs/serv-icons/3.png" alt="" />
              </div>
              <h5>Speech and On-Device AI</h5>
              <div className="text mt-40">
                <div className="mb-10">
                  <span className="tag">Speech</span>
                  <span className="tag">Edge AI</span>
                </div>
                <p>
                  I train and shrink speech recognition, translation and text-to-speech
                  models so they run offline on phones and other small devices.
                </p>
              </div>
              <a href="#contact" className="mt-40">
                <span className="ti-arrow-top-right"></span>
              </a>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="item sub-bg md-mb30">
              <div className="icon-img-60 opacity-5 mb-40">
                <img src="/assets/imgs/serv-icons/4.png" alt="" />
              </div>
              <h5>Multilingual NLP and RAG</h5>
              <div className="text mt-40">
                <div className="mb-10">
                  <span className="tag">NLP</span>
                  <span className="tag">LLMs</span>
                </div>
                <p>
                  I build translation, cross-lingual search and question answering over
                  complex documents, with a focus on Indian languages.
                </p>
              </div>
              <a href="#contact" className="mt-40">
                <span className="ti-arrow-top-right"></span>
              </a>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="item sub-bg">
              <div className="icon-img-60 opacity-5 mb-40">
                <img src="/assets/imgs/serv-icons/5.png" alt="" />
              </div>
              <h5>LLM Platforms and MLOps</h5>
              <div className="text mt-40">
                <div className="mb-10">
                  <span className="tag">FastAPI</span>
                  <span className="tag">Docker</span>
                </div>
                <p>
                  I take models to production behind APIs, with usage quotas, role-based
                  access and support for many users at once.
                </p>
              </div>
              <a href="#contact" className="mt-40">
                <span className="ti-arrow-top-right"></span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
