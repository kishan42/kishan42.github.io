import React from 'react';

function About() {
  return (
    <section id="about" className="about-author section-padding">
      <div className="container with-pad">
        <div className="row lg-marg">
          <div className="col-lg-5 valign">
            <div className="profile-img">
              <div className="img">
                <img
                  src="/assets/imgs/header/kishan.jpg"
                  alt="Kishan Kachhadiya"
                  className="w-100 h-100"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <span className="icon">
                <img src="/assets/imgs/resume/icon1.png" alt="" />
              </span>
              <span className="icon">
                <img src="/assets/imgs/resume/icon2.png" alt="" />
              </span>
              <span className="icon">
                <img src="/assets/imgs/resume/icon3.png" alt="" />
              </span>
              <span className="icon">
                <img src="/assets/imgs/resume/icon4.png" alt="" />
              </span>
            </div>
          </div>
          <div className="col-lg-7 valign">
            <div className="cont">
              <h6 className="sub-title main-color mb-30">About Me</h6>
              <div className="text">
                <h4 className="mb-30">
                  I&apos;m an{' '}
                  <span className="fw-200">
                    AI/ML engineer and NLP researcher
                  </span>{' '}
                  from Gujarat, India.
                </h4>
                <p>
                  I work on speech, translation and search. At GreenAI Services I build
                  offline speech translation and legal AI, and at the IRLP Lab, DAIICT, I research machine
                  translation and cross-lingual retrieval. I also served on the Organizing Committee of FIRE 2026.
                </p>

                <div className="numbers mt-50">
                  <div className="row lg-marg">
                    <div className="col-md-6">
                      <div className="item bord-thin-top pt-30 d-flex align-items-end mt-20">
                        <div>
                          <h3 className="fw-300 mb-10">4</h3>
                          <h6 className="p-color sub-title">
                            Papers, as first author
                          </h6>
                        </div>
                        <div className="ml-auto">
                          <div className="icon-img-40">
                            <img src="/assets/imgs/arw0.png" alt="" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="item bord-thin-top pt-30 d-flex align-items-end mt-20">
                        <div>
                          <h3 className="fw-300 mb-10">3</h3>
                          <h6 className="p-color sub-title">
                            1st places in AI competitions
                          </h6>
                        </div>
                        <div className="ml-auto">
                          <div className="icon-img-40">
                            <img src="/assets/imgs/arw0.png" alt="" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
