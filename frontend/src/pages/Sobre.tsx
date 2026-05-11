import React from 'react';
import './Sobre.css';

const Sobre = () => {
  return (
    <div className="page-layout fade-in">
      <section className="sobre-hero container section">
        <div className="sobre-grid">
          <div className="sobre-image-container">
            <img 
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Juliana Moura no Salão" 
              className="sobre-image"
            />
            <div className="sobre-badge">
              <span className="badge-year">Desde 2015</span>
            </div>
          </div>
          <div className="sobre-content">
            <h1 className="sobre-title">Nossa História</h1>
            <h2 className="sobre-subtitle">Onde técnica encontra sensibilidade.</h2>
            <div className="sobre-text">
              <p>
                O Salão Juliana Moura nasceu de um sonho singular: criar um santuário de beleza onde cada cliente fosse 
                tratado não apenas como um serviço, mas como uma obra de arte em constante evolução.
              </p>
              <p>
                Juliana, com mais de 15 anos de experiência e especializações nos maiores centros de beleza da Europa e 
                Estados Unidos, trouxe para o Brasil uma abordagem única que une visagismo de ponta com um profundo 
                respeito pela natureza de cada indivíduo.
              </p>
              <p>
                "Nós não ditamos tendências, nós as traduzimos para o seu estilo de vida. Nosso objetivo é que, ao se 
                olhar no espelho, você reconheça a sua versão mais autêntica e confiante."
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="ambiente-section">
        <div className="container text-center">
          <h2>Nosso Espaço</h2>
          <p className="ambiente-desc">
            Projetado para ser um refúgio da agitação urbana. Um ambiente onde o luxo minimalista 
            se encontra com o conforto absoluto, proporcionando uma experiência sensorial completa.
          </p>
        </div>
        <div className="gallery-grid">
          <img src="https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Interior do Salão 1" />
          <img src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Interior do Salão 2" />
          <img src="https://images.unsplash.com/photo-1516975080661-460ce40182ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Interior do Salão 3" />
        </div>
      </section>
    </div>
  );
};

export default Sobre;
