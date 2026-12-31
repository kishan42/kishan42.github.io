import React from 'react';

const skills = [
  ['Core', 'Python, SQL, MongoDB, machine learning, deep learning, MLOps, ETL, web scraping'],
  ['NLP and LLMs', 'RAG, LoRA and QLoRA, bi-encoders, ColBERT, BM25, vector databases, NER, prompt engineering'],
  ['Frameworks', 'PyTorch, Hugging Face Transformers, LangChain, FastAPI, Flask, Docker, Redis, MLflow, DVC, Git'],
];

function Skills() {
  return (
    <section id="skills" className="my-skills section-padding">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-10">
            <div className="sec-head text-center mb-80">
              <h3>Skills and tools</h3>
            </div>
          </div>
        </div>
        <div className="row md-marg">
          <div className="col-lg-2 col-md-4 col-6">
            <div className="item mb-30">
              <div className="box-bord">
                <div className="img">
                  <img src="/assets/imgs/resume/s1.png" alt="" />
                </div>
              </div>
              <h6 className="fz-18">Python Development</h6>
            </div>
          </div>
          <div className="col-lg-2 col-md-4 col-6">
            <div className="item mb-30">
              <div className="box-bord">
                <div className="img">
                  <img src="/assets/imgs/resume/s2.png" alt="" />
                </div>
              </div>
              <h6 className="fz-18">Machine Learning</h6>
            </div>
          </div>
          <div className="col-lg-2 col-md-4 col-6">
            <div className="item mb-30">
              <div className="box-bord">
                <div className="img">
                  <img src="/assets/imgs/resume/s3.png" alt="" />
                </div>
              </div>
              <h6 className="fz-18">Deep Learning</h6>
            </div>
          </div>
          <div className="col-lg-2 col-md-4 col-6">
            <div className="item mb-30">
              <div className="box-bord">
                <div className="img">
                  <img src="/assets/imgs/resume/s5.png" alt="" />
                </div>
              </div>
              <h6 className="fz-18">NLP</h6>
            </div>
          </div>
          <div className="col-lg-2 col-md-4 col-6">
            <div className="item mb-30">
              <div className="box-bord">
                <div className="img">
                  <img src="/assets/imgs/resume/s4.png" alt="" />
                </div>
              </div>
              <h6 className="fz-18">MLOps & Deployment</h6>
            </div>
          </div>
          <div className="col-lg-2 col-md-4 col-6">
            <div className="item mb-30">
              <div className="box-bord">
                <div className="img">
                  <img src="/assets/imgs/resume/s6.png" alt="" />
                </div>
              </div>
              <h6 className="fz-18">Generative AI</h6>
            </div>
          </div>
        </div>
        <dl className="kk-skills">
          {skills.map(([group, items]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default Skills;
